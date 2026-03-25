/* ============================================
   HisaabAI Reports Page — Accounting Accurate
   Per Indian GAAP / AS Standards
   ============================================ */

const Reports = (() => {
    let currentPeriod = 'month';

    function render() {
        const container = document.getElementById('page-reports');
        const summary = Store.getSummary(currentPeriod);
        const expenseCategories = Store.getCategorySummary(currentPeriod);
        const purchaseCategories = Store.getPurchaseCategorySummary ? Store.getPurchaseCategorySummary(currentPeriod) : [];
        const settings = Store.getSettings();
        const creditEnabled = settings.creditFacility !== false;
        const topCustomers = creditEnabled ? Store.getCustomersWithBalance().slice(0, 5) : [];

        // Latest 1 transaction only
        const latestTxn = Store.getTransactionsByPeriod(currentPeriod).slice(0, 1);

        const periodLabels = {
            today: I18n.t('report.today'),
            week: I18n.t('report.thisWeek'),
            month: I18n.t('report.thisMonth'),
            all: I18n.t('report.allTime')
        };

        container.innerHTML = `
            <!-- Period Selector -->
            <div class="report-period-selector">
                ${Object.entries(periodLabels).map(([key, label]) => `
                    <button class="period-btn ${currentPeriod === key ? 'active' : ''}"
                        onclick="Reports.setPeriod('${key}')">
                        ${label}
                    </button>
                `).join('')}
            </div>

            <!-- Profit & Loss Statement (Accounting Accurate) -->
            <div class="glass-card mb-lg animate-fade-in">
                <div class="section-title mb-sm" style="display:flex;align-items:center;gap:6px;">${Icons.get('chart', 18)} ${I18n.t('report.pnl')}</div>
                <div style="font-size: 0.73rem; color: var(--text-muted); margin-bottom: 14px;">
                    ${periodLabels[currentPeriod]} • ${I18n.t('report.pnlSub')}
                </div>

                <!-- Revenue -->
                <div class="stat-row">
                    <span class="stat-label">${I18n.t('dash.salesRevenue')}</span>
                    <span class="stat-value income">${Store.formatRupee(summary.sales)}</span>
                </div>
                <div style="font-size: 0.72rem; color: var(--text-muted); padding: 2px 0 8px 12px;">
                    ${I18n.t('report.salesDesc')}
                </div>

                <!-- Purchases / COGS -->
                <div class="stat-row" style="border-top: 1px dashed var(--border-subtle); padding-top: 10px;">
                    <span class="stat-label">(−) ${I18n.t('report.cogs')}</span>
                    <span class="stat-value" style="color: var(--color-credit);">${Store.formatRupee(summary.purchases)}</span>
                </div>
                <div style="font-size: 0.72rem; color: var(--text-muted); padding: 2px 0 8px 12px;">
                    ${I18n.t('report.cogsDesc')}
                </div>

                <!-- Gross Profit -->
                <div class="stat-row" style="background: rgba(255,255,255,0.04); border-radius: 8px; padding: 10px 8px; margin-bottom: 12px;">
                    <span class="stat-label" style="font-weight: 700;">= ${I18n.t('report.grossProfit')}</span>
                    <span class="stat-value ${summary.grossProfit >= 0 ? 'income' : 'expense'}" style="font-size: 1.05rem; font-weight: 700;">
                        ${Store.formatRupee(summary.grossProfit)}
                        <span style="font-size: 0.72rem; font-weight: 400;"> (${Math.round(summary.grossMargin)}% ${I18n.t('report.margin')})</span>
                    </span>
                </div>
                <div style="font-size: 0.72rem; color: var(--text-muted); padding: 0 0 10px 12px;">
                    ${I18n.t('report.grossDesc')}
                </div>

                <!-- Operating Expenses -->
                <div class="stat-row" style="border-top: 1px dashed var(--border-subtle); padding-top: 10px;">
                    <span class="stat-label">(−) ${I18n.t('report.operatingExp')}</span>
                    <span class="stat-value expense">${Store.formatRupee(summary.expenses)}</span>
                </div>
                <div style="font-size: 0.72rem; color: var(--text-muted); padding: 2px 0 8px 12px;">
                    ${I18n.t('report.opExpDesc')}
                </div>

                <!-- Net Profit -->
                <div class="stat-row" style="background: rgba(255,255,255,0.06); border-radius: 8px; padding: 10px 8px; margin-top: 4px;">
                    <span class="stat-label" style="font-weight: 700;">= ${I18n.t('dash.netProfit').toUpperCase()}</span>
                    <span class="stat-value ${summary.netProfit >= 0 ? 'income' : 'expense'}" style="font-size: 1.1rem; font-weight: 700;">
                        ${Store.formatRupee(summary.netProfit)}
                        <span style="font-size: 0.72rem; font-weight: 400;"> (${Math.round(summary.netMargin)}% ${I18n.t('report.margin')})</span>
                    </span>
                </div>
                <div style="font-size: 0.72rem; color: var(--text-muted); padding: 4px 0 2px 12px;">
                    ${I18n.t('report.netProfitDesc')}
                </div>
                ${summary.netProfit < 0 ? `
                <div style="margin-top: 10px; padding: 8px 10px; background: rgba(255,107,107,0.1); border-radius: 8px; font-size: 0.78rem; color: var(--color-expense);">
                    ${I18n.t('report.lossWarning')}
                </div>
                ` : `
                <div style="margin-top: 10px; padding: 8px 10px; background: rgba(0,230,118,0.08); border-radius: 8px; font-size: 0.78rem; color: var(--color-income);">
                    ${I18n.t('report.profitMsg', { margin: Math.round(summary.netMargin) })}
                </div>
                `}
            </div>

            <!-- Key Ratios -->
            <div class="glass-card mb-lg animate-fade-in">
                <div class="section-title mb-md" style="display:flex;align-items:center;gap:6px;">${Icons.get('target', 18)} ${I18n.t('report.keyRatios')}</div>
                <div class="stat-row">
                    <span class="stat-label">${I18n.t('report.grossMargin')}</span>
                    <span class="stat-value ${summary.grossMargin > 15 ? 'income' : 'expense'}">${Math.round(summary.grossMargin)}%</span>
                </div>
                <div style="font-size: 0.71rem; color: var(--text-muted); margin-bottom: 8px; padding-left: 2px;">
                    ${I18n.t('report.grossMarginDesc', { val: Math.round(summary.grossMargin) })}
                </div>
                <div class="stat-row">
                    <span class="stat-label">${I18n.t('report.netMargin')}</span>
                    <span class="stat-value ${summary.netMargin > 10 ? 'income' : 'expense'}">${Math.round(summary.netMargin)}%</span>
                </div>
                <div style="font-size: 0.71rem; color: var(--text-muted); margin-bottom: 8px; padding-left: 2px;">
                    ${I18n.t('report.netMarginDesc', { val: Math.round(summary.netMargin) })}
                </div>
                <div class="stat-row">
                    <span class="stat-label">${I18n.t('report.expenseRatio')}</span>
                    <span class="stat-value ${summary.expenseRatio < 30 ? 'income' : 'expense'}">${Math.round(summary.expenseRatio)}%</span>
                </div>
                <div style="font-size: 0.71rem; color: var(--text-muted); padding-left: 2px;">
                    ${I18n.t('report.expenseRatioDesc')}
                </div>

                ${summary.sales > 0 ? `
                <div class="divider"></div>
                <div class="stat-row">
                    <span class="stat-label">${I18n.t('report.totalTxns')}</span>
                    <span class="stat-value">${summary.totalTransactions}</span>
                </div>
                ` : ''}
            </div>

            <!-- Credit Summary (only if enabled) -->
            ${creditEnabled ? `
            <div class="glass-card mb-lg animate-fade-in">
                <div class="section-title mb-md" style="display:flex;align-items:center;gap:6px;">${Icons.get('book', 18)} ${I18n.t('report.creditSummary')}</div>
                <div class="stat-row">
                    <span class="stat-label">${I18n.t('khata.totalPending')}</span>
                    <span class="stat-value credit">${Store.formatRupee(summary.credits)}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">${I18n.t('khata.paymentReceived')}</span>
                    <span class="stat-value income">${Store.formatRupee(summary.payments)}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label" style="font-weight:700;">${I18n.t('khata.netPending')}</span>
                    <span class="stat-value credit" style="font-size:1rem;">${Store.formatRupee(Store.getTotalReceivable())}</span>
                </div>
            </div>
            ` : ''}

            <!-- Purchase Breakdown -->
            ${purchaseCategories.length > 0 ? `
                <div class="glass-card mb-lg animate-fade-in">
                    <div class="section-title mb-md" style="display:flex;align-items:center;gap:6px;">${Icons.get('purchase', 18)} ${I18n.t('report.purchaseBreakdown')}</div>
                    <div class="bar-chart">
                        ${purchaseCategories.map(cat => {
                            const maxAmount = purchaseCategories[0].amount;
                            const pct = maxAmount > 0 ? (cat.amount / maxAmount) * 100 : 0;
                            return `
                                <div class="bar-item">
                                    <div class="bar-label">${cat.name}</div>
                                    <div class="bar-track">
                                        <div class="bar-fill" style="width: ${pct}%; background: var(--color-credit);"></div>
                                    </div>
                                    <div class="bar-value">${Store.formatRupee(cat.amount)}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            ` : ''}

            <!-- Expense Breakdown -->
            ${expenseCategories.length > 0 ? `
                <div class="glass-card mb-lg animate-fade-in">
                    <div class="section-title mb-md" style="display:flex;align-items:center;gap:6px;">${Icons.get('expense', 18)} ${I18n.t('report.expenseBreakdown')}</div>
                    <div class="bar-chart">
                        ${expenseCategories.map(cat => {
                            const maxAmount = expenseCategories[0].amount;
                            const pct = maxAmount > 0 ? (cat.amount / maxAmount) * 100 : 0;
                            return `
                                <div class="bar-item">
                                    <div class="bar-label">${cat.name}</div>
                                    <div class="bar-track">
                                        <div class="bar-fill expense" style="width: ${pct}%"></div>
                                    </div>
                                    <div class="bar-value">${Store.formatRupee(cat.amount)}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            ` : ''}

            <!-- Top Credit Customers (only if credit enabled) -->
            ${creditEnabled && topCustomers.length > 0 ? `
                <div class="glass-card mb-lg animate-fade-in">
                    <div class="section-title mb-md" style="display:flex;align-items:center;gap:6px;">${Icons.get('users', 18)} ${I18n.t('report.topCustomers')}</div>
                    <div class="bar-chart">
                        ${topCustomers.map(cust => {
                            const maxBal = topCustomers[0].balance;
                            const pct = maxBal > 0 ? (cust.balance / maxBal) * 100 : 0;
                            return `
                                <div class="bar-item" style="cursor: pointer;" onclick="Khata.showCustomerDetail('${cust.id}')">
                                    <div class="bar-label">${cust.name}</div>
                                    <div class="bar-track">
                                        <div class="bar-fill credit" style="width: ${pct}%"></div>
                                    </div>
                                    <div class="bar-value">${Store.formatRupee(cust.balance)}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            ` : ''}

            <!-- Latest Transaction -->
            <div class="section-header">
                <div>
                    <div class="section-title">${I18n.t('dash.latestEntry')}</div>
                    <div class="section-subtitle">${periodLabels[currentPeriod]}</div>
                </div>
                <a class="section-link" onclick="App.navigate('history')">${I18n.t('dash.viewAll')} →</a>
            </div>

            ${latestTxn.length > 0 ? `
                <div class="transaction-list stagger-in">
                    ${latestTxn.map(t => Dashboard.renderTransactionItem(t)).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <div class="empty-state-icon">${Icons.get('chart', 40)}</div>
                    <div class="empty-state-title">${I18n.t('history.noTxn')}</div>
                    <div class="empty-state-text">${I18n.t('history.addFirst')}</div>
                </div>
            `}
        `;
    }

    function setPeriod(period) {
        currentPeriod = period;
        render();
    }

    return { render, setPeriod };
})();
