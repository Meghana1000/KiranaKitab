/* ============================================
   HisaabAI Cash Drawer (Galla)
   Daily opening/closing cash reconciliation
   ============================================ */

const CashDrawer = (() => {
    const GALLA_PREFIX = 'hisaabai_galla_';

    function getGallaKey(dateStr = Store.getToday()) {
        return GALLA_PREFIX + dateStr;
    }

    function getGallaData(dateStr = Store.getToday()) {
        try {
            const data = localStorage.getItem(getGallaKey(dateStr));
            return data ? JSON.parse(data) : null;
        } catch { return null; }
    }

    function saveGallaData(data) {
        localStorage.setItem(getGallaKey(), JSON.stringify(data));
    }

    function getDayStatus() {
        const data = getGallaData();
        if (!data) return 'not_opened';
        if (data.closingActual !== undefined) return 'closed';
        return 'open';
    }

    // Calculate expected cash from today's cash transactions
    function getExpectedCash() {
        const data = getGallaData();
        if (!data) return 0;

        const opening = data.openingBalance || 0;
        const todayTxns = Store.getTransactionsByPeriod('today');

        let cashIn = 0;
        let cashOut = 0;

        todayTxns.forEach(t => {
            if (t.paymentMode !== 'cash') return;
            if (t.type === 'sale' || t.type === 'payment') {
                cashIn += t.amount;
            } else if (t.type === 'purchase' || t.type === 'expense') {
                cashOut += t.amount;
            }
        });

        return opening + cashIn - cashOut;
    }

    // Render the quick-action button for dashboard
    function renderButton() {
        const status = getDayStatus();
        if (status === 'not_opened') {
            return `<button class="quick-action-btn" onclick="CashDrawer.openDay()">
                <div class="quick-action-icon" style="background: rgba(255,165,0,0.15);">${Icons.get('cashDrawer', 22)}</div>
                <div class="quick-action-label">${I18n.t('galla.openGalla')}</div>
            </button>`;
        } else if (status === 'open') {
            return `<button class="quick-action-btn" onclick="CashDrawer.closeDay()">
                <div class="quick-action-icon" style="background: rgba(0,230,118,0.15);">${Icons.get('cashDrawer', 22)}</div>
                <div class="quick-action-label">${I18n.t('galla.closeGalla')}</div>
            </button>`;
        } else {
            const data = getGallaData();
            const diff = data ? (data.closingActual - data.closingExpected) : 0;
            return `<button class="quick-action-btn" style="opacity:0.6; pointer-events:none;">
                <div class="quick-action-icon" style="background: rgba(0,230,118,0.15);">${Icons.get('check', 22)}</div>
                <div class="quick-action-label">${I18n.t('galla.gallaClosed')}</div>
            </button>`;
        }
    }

    // Modal: Open Day
    function openDay() {
        // Accounting logic: Today's opening = Yesterday's closing
        const yesterdayDate = Store.getYesterday();
        const yesterdayData = getGallaData(yesterdayDate);
        let suggestedOpening = 0;
        
        if (yesterdayData) {
            if (yesterdayData.closingActual !== undefined) {
                suggestedOpening = yesterdayData.closingActual;
            } else if (yesterdayData.closingExpected !== undefined) {
                suggestedOpening = yesterdayData.closingExpected;
            } else if (yesterdayData.openingBalance !== undefined) {
                // If they never closed, opening + cash in - cash out
                const yTxns = Store.getTransactionsByPeriod('all').filter(t => t.date === yesterdayDate && t.paymentMode === 'cash');
                let yIn = 0, yOut = 0;
                yTxns.forEach(t => {
                    if (t.type === 'sale' || t.type === 'payment') yIn += t.amount;
                    else yOut += t.amount;
                });
                suggestedOpening = yesterdayData.openingBalance + yIn - yOut;
            }
        }

        const modal = document.getElementById('modal-content');
        modal.innerHTML = `
            <div class="modal-header">
                <h3>${Icons.get('cashDrawer', 20)} ${I18n.t('galla.openingBalance')}</h3>
                <button class="modal-close" onclick="App.closeModal()">${Icons.get('close', 20)}</button>
            </div>
            <div class="modal-body">
                <p style="color:var(--text-muted); font-size:0.85rem; margin-bottom:16px;">
                    ${I18n.t('galla.howMuchCash')}
                </p>
                <div class="stat-row" style="margin-bottom:12px;">
                    <span class="stat-label">Calculated from Yesterday</span>
                    <span class="stat-value income">${Store.formatRupee(suggestedOpening)}</span>
                </div>
                <div class="form-group">
                    <input type="number" id="galla-opening" class="form-input form-input-amount"
                        value="${suggestedOpening || ''}" placeholder="0" inputmode="numeric" autofocus>
                </div>
                <button class="btn btn-success btn-block mt-md" onclick="CashDrawer.confirmOpen()">
                    ${Icons.get('check', 18)} ${I18n.t('galla.openGalla')}
                </button>
            </div>
        `;
        App.showModal();
    }

    function confirmOpen() {
        const amount = parseFloat(document.getElementById('galla-opening').value) || 0;
        saveGallaData({
            openingBalance: amount,
            openedAt: new Date().toISOString()
        });
        App.closeModal();
        App.showToast(I18n.t('galla.openGalla') + ' ✓', 'success');
        // Re-render dashboard
        Dashboard.render();
    }

    // Modal: Close Day
    function closeDay() {
        const expected = getExpectedCash();
        const modal = document.getElementById('modal-content');
        modal.innerHTML = `
            <div class="modal-header">
                <h3>${Icons.get('cashDrawer', 20)} ${I18n.t('galla.closingCount')}</h3>
                <button class="modal-close" onclick="App.closeModal()">${Icons.get('close', 20)}</button>
            </div>
            <div class="modal-body">
                <p style="color:var(--text-muted); font-size:0.85rem; margin-bottom:16px;">
                    ${I18n.t('galla.countCash')}
                </p>
                <div class="stat-row" style="margin-bottom:12px;">
                    <span class="stat-label">${I18n.t('galla.expected')}</span>
                    <span class="stat-value income">${Store.formatRupee(expected)}</span>
                </div>
                <div class="form-group">
                    <label class="form-label">${I18n.t('galla.actual')} (₹)</label>
                    <input type="number" id="galla-closing" class="form-input form-input-amount"
                        placeholder="0" inputmode="numeric" autofocus>
                </div>
                <button class="btn btn-success btn-block mt-md" onclick="CashDrawer.confirmClose()">
                    ${Icons.get('check', 18)} ${I18n.t('galla.closeGalla')}
                </button>
            </div>
        `;
        App.showModal();
    }

    function confirmClose() {
        const actual = parseFloat(document.getElementById('galla-closing').value) || 0;
        const expected = getExpectedCash();
        const diff = actual - expected;

        const data = getGallaData();
        data.closingActual = actual;
        data.closingExpected = expected;
        data.closedAt = new Date().toISOString();
        saveGallaData(data);

        App.closeModal();

        // Show result
        if (Math.abs(diff) < 1) {
            App.showToast(I18n.t('galla.matchOk'), 'success');
        } else {
            App.showToast(
                `${Store.formatRupee(Math.abs(diff))} ${I18n.t('galla.mismatch')}`,
                diff > 0 ? 'info' : 'error'
            );
        }

        Dashboard.render();
    }

    return { renderButton, openDay, closeDay, confirmOpen, confirmClose, getDayStatus, getExpectedCash };
})();
