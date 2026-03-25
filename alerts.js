/* ============================================
   HisaabAI Smart Danger Alerts
   Push notifications for critical business events
   ============================================ */

const SmartAlerts = (() => {
    const LAST_CHECK_KEY = 'hisaabai_alerts_last_check';

    // ─── Permission ───
    function requestPermission() {
        if (!('Notification' in window)) return;
        if (Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }

    function canNotify() {
        return 'Notification' in window && Notification.permission === 'granted';
    }

    // ─── Send Notification ───
    function sendNotification(title, body) {
        if (!canNotify()) return;
        try {
            if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
                navigator.serviceWorker.controller.postMessage({
                    type: 'SHOW_NOTIFICATION',
                    title: title,
                    body: body
                });
            } else {
                new Notification(title, {
                    body: body,
                    icon: '/icons/icon-192.png',
                    badge: '/icons/icon-192.png'
                });
            }
        } catch (e) {
            // Fallback — silent fail
            console.log('Notification failed:', e);
        }
    }

    // ─── Alert Checks ───
    function checkDailyLoss() {
        const yesterday = Store.getYesterdaySummary();
        if (yesterday.count === 0) return null;
        const totalOut = yesterday.purchases + yesterday.expenses;
        if (totalOut > yesterday.sales && yesterday.sales > 0) {
            return {
                type: 'loss',
                message: I18n.t('alert.dailyLoss') + ` (${Store.formatRupee(totalOut - yesterday.sales)})`
            };
        }
        return null;
    }

    function checkOverdueCredit() {
        const settings = Store.getSettings();
        if (settings.creditFacility === false) return [];

        const customers = Store.getCustomersWithBalance();
        const txns = Store.getTransactions();
        const alerts = [];
        const thirtyDaysAgo = new Date(Date.now() - 30 * 86400000).toISOString().split('T')[0];

        customers.forEach(c => {
            const customerTxns = txns.filter(t => t.customerId === c.id && t.type === 'credit');
            if (customerTxns.length > 0) {
                const oldest = customerTxns[customerTxns.length - 1];
                if (oldest.date <= thirtyDaysAgo) {
                    alerts.push({
                        type: 'overdue',
                        message: `${c.name} ${I18n.t('alert.overdueCredit')} (${Store.formatRupee(c.balance)})`
                    });
                }
            }
        });
        return alerts;
    }

    function checkExpenseSpike() {
        const now = new Date();
        const thisMonth = now.getMonth();
        const thisYear = now.getFullYear();
        const prevMonth = thisMonth === 0 ? 11 : thisMonth - 1;
        const prevYear = thisMonth === 0 ? thisYear - 1 : thisYear;

        const txns = Store.getTransactions();
        const thisMonthExp = {};
        const prevMonthExp = {};

        txns.forEach(t => {
            if (t.type !== 'expense') return;
            const d = new Date(t.date);
            if (d.getMonth() === thisMonth && d.getFullYear() === thisYear) {
                thisMonthExp[t.category] = (thisMonthExp[t.category] || 0) + t.amount;
            } else if (d.getMonth() === prevMonth && d.getFullYear() === prevYear) {
                prevMonthExp[t.category] = (prevMonthExp[t.category] || 0) + t.amount;
            }
        });

        const alerts = [];
        Object.keys(thisMonthExp).forEach(cat => {
            const prev = prevMonthExp[cat] || 0;
            if (prev > 0) {
                const increase = ((thisMonthExp[cat] - prev) / prev) * 100;
                if (increase > 30) {
                    alerts.push({
                        type: 'spike',
                        message: `${cat} ${I18n.t('alert.expenseSpike')} (+${Math.round(increase)}%)`
                    });
                }
            }
        });
        return alerts;
    }

    function checkGSTThreshold() {
        const settings = Store.getSettings();
        if (settings.gstRegistered) return null;

        const summary = Store.getSummary('all');
        if (summary.sales >= 3500000) { // ₹35L — approaching ₹40L
            return {
                type: 'gst',
                message: I18n.t('alert.gstWarning')
            };
        }
        return null;
    }

    // ─── Main Check (runs once/day) ───
    function checkAndNotify() {
        const today = Store.getToday();
        const lastCheck = localStorage.getItem(LAST_CHECK_KEY);
        if (lastCheck === today) return; // Already checked today

        localStorage.setItem(LAST_CHECK_KEY, today);

        const allAlerts = [];

        const lossAlert = checkDailyLoss();
        if (lossAlert) allAlerts.push(lossAlert);

        const overdueAlerts = checkOverdueCredit();
        allAlerts.push(...overdueAlerts);

        const spikeAlerts = checkExpenseSpike();
        allAlerts.push(...spikeAlerts);

        const gstAlert = checkGSTThreshold();
        if (gstAlert) allAlerts.push(gstAlert);

        // Send top 3 most important alerts as notifications
        allAlerts.slice(0, 3).forEach(alert => {
            sendNotification(I18n.t('alert.title'), alert.message);
        });
    }

    return { requestPermission, checkAndNotify, canNotify };
})();
