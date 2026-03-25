/* ============================================
   HisaabAI History Page
   Full transaction history with filters
   ============================================ */

const History = (() => {
    let filterType   = 'all';
    let filterPeriod = 'all';
    let filterMode   = 'all'; // all, cash, upi
    let searchQuery  = '';

    function render() {
        const container = document.getElementById('page-history');
        if (!container) return;

        const settings = Store.getSettings();
        const creditEnabled = settings.creditFacility !== false;

        // Get and filter transactions
        const allTxns = Store.getTransactionsByPeriod(filterPeriod);
        let filtered  = filterType === 'all' ? allTxns : allTxns.filter(t => t.type === filterType);
        
        if (filterMode !== 'all') {
            filtered = filtered.filter(t => t.paymentMode === filterMode);
        }

        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            filtered = filtered.filter(t =>
                (t.description || '').toLowerCase().includes(q) ||
                (t.category || '').toLowerCase().includes(q) ||
                (t.customerName || '').toLowerCase().includes(q)
            );
        }

        const summary  = Store.getSummary(filterPeriod);
        const periodLabels = { today: I18n.t('report.today'), week: I18n.t('report.thisWeek'), month: I18n.t('report.thisMonth'), all: I18n.t('report.allTime') };

        const typeFilters = [
            { key: 'all',      label: I18n.t('history.all'),       icon: 'filter' },
            { key: 'sale',     label: I18n.t('type.sale'),     icon: 'sale' },
            { key: 'purchase', label: I18n.t('type.purchase'), icon: 'purchase' },
            { key: 'expense',  label: I18n.t('type.expense'),  icon: 'expense' },
            ...(creditEnabled ? [
                { key: 'credit',  label: I18n.t('type.credit'),   icon: 'credit' },
                { key: 'payment', label: I18n.t('type.payment'), icon: 'payment' }
            ] : [])
        ];

        container.innerHTML = `
            <!-- Period Selector -->
            <div class="report-period-selector" style="margin-bottom: 12px;">
                ${Object.entries(periodLabels).map(([key, label]) => `
                    <button class="period-btn ${filterPeriod === key ? 'active' : ''}"
                        onclick="History.setPeriod('${key}')">${label}</button>
                `).join('')}
            </div>

            <!-- Type Filter -->
            <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 8px;">
                ${typeFilters.map(f => `
                    <button onclick="History.setType('${f.key}')"
                        style="padding: 5px 12px; border-radius: 20px; border: 1px solid ${filterType === f.key ? 'var(--accent-primary)' : 'var(--border-subtle)'}; background: ${filterType === f.key ? 'var(--accent-primary)' : 'transparent'}; color: var(--text-primary); font-size: 0.78rem; cursor: pointer; display: inline-flex; align-items: center; gap: 4px;">
                        ${Icons.get(f.icon, 14)} ${f.label}
                    </button>
                `).join('')}
            </div>

            <!-- Mode Filter -->
            <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 12px;">
                <button onclick="History.setMode('all')" style="padding: 5px 12px; border-radius: 20px; border: 1px solid ${filterMode === 'all' ? 'var(--color-income)' : 'var(--border-subtle)'}; background: ${filterMode === 'all' ? 'var(--color-income)' : 'transparent'}; color: ${filterMode === 'all' ? 'white' : 'var(--text-primary)'}; font-size: 0.78rem; cursor: pointer;">All Modes</button>
                <button onclick="History.setMode('cash')" style="padding: 5px 12px; border-radius: 20px; border: 1px solid ${filterMode === 'cash' ? 'var(--color-income)' : 'var(--border-subtle)'}; background: ${filterMode === 'cash' ? 'var(--color-income)' : 'transparent'}; color: ${filterMode === 'cash' ? 'white' : 'var(--text-primary)'}; font-size: 0.78rem; cursor: pointer;">Cash</button>
                <button onclick="History.setMode('upi')" style="padding: 5px 12px; border-radius: 20px; border: 1px solid ${filterMode === 'upi' ? 'var(--color-income)' : 'var(--border-subtle)'}; background: ${filterMode === 'upi' ? 'var(--color-income)' : 'transparent'}; color: ${filterMode === 'upi' ? 'white' : 'var(--text-primary)'}; font-size: 0.78rem; cursor: pointer;">UPI</button>
            </div>

            <!-- Search -->
            <div class="search-bar" style="margin-bottom: 14px;">
                <span class="search-bar-icon">${Icons.get('search', 16)}</span>
                <input type="text" id="history-search"
                    placeholder="${I18n.t('history.search')}"
                    value="${searchQuery}"
                    oninput="History.onSearch(this.value)">
            </div>

            <!-- Quick Summary for current filter -->
            <div class="glass-card mb-md animate-fade-in" style="padding: 10px 14px;">
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; text-align: center;">
                    <div>
                        <div style="font-size: 0.7rem; color: var(--text-muted);">${I18n.t('dash.salesRevenue')}</div>
                        <div style="font-size: 0.9rem; font-weight: 700; color: var(--color-income);">${Store.formatRupee(summary.sales)}</div>
                    </div>
                    <div>
                        <div style="font-size: 0.7rem; color: var(--text-muted);">${I18n.t('dash.purchases')}</div>
                        <div style="font-size: 0.9rem; font-weight: 700; color: var(--color-credit);">${Store.formatRupee(summary.purchases)}</div>
                    </div>
                    <div>
                        <div style="font-size: 0.7rem; color: var(--text-muted);">${I18n.t('dash.netProfit')}</div>
                        <div style="font-size: 0.9rem; font-weight: 700; color: ${summary.netProfit >= 0 ? 'var(--color-income)' : 'var(--color-expense)'};">${Store.formatRupee(summary.netProfit)}</div>
                    </div>
                </div>
            </div>

            <!-- Transaction List -->
            <div class="section-header">
                <div>
                    <div class="section-title">${I18n.t('history.all')}</div>
                    <div class="section-subtitle">${periodLabels[filterPeriod]} • ${filtered.length} entries</div>
                </div>
            </div>

            ${filtered.length > 0 ? `
                <div class="transaction-list stagger-in">
                    ${filtered.map(t => renderTransactionItem(t)).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <div class="empty-state-icon">${Icons.get('history', 40)}</div>
                    <div class="empty-state-title">${I18n.t('history.noTxn')}</div>
                    <div class="empty-state-text">
                        ${searchQuery ? '' : I18n.t('history.addFirst')}
                    </div>
                </div>
            `}
        `;
    }

    function renderTransactionItem(txn) {
        const iconMap = { sale: 'sale', purchase: 'purchase', expense: 'expense', credit: 'credit', payment: 'payment' };
        const labels = { 
            sale: I18n.t('type.sale'), 
            purchase: I18n.t('type.purchase'), 
            expense: I18n.t('type.expense'), 
            credit: I18n.t('type.credit'), 
            payment: I18n.t('type.payment') 
        };
        const amountClass = (txn.type === 'sale' || txn.type === 'payment') ? 'income' : txn.type === 'expense' ? 'expense' : 'credit';
        const prefix = (txn.type === 'sale' || txn.type === 'payment') ? '+' : '-';

        return `
            <div class="transaction-item" onclick="App.showTransactionDetail('${txn.id}')">
                <div class="transaction-icon ${txn.type}">${Icons.get(iconMap[txn.type] || 'expense', 20)}</div>
                <div class="transaction-details">
                    <div class="transaction-title">${txn.description || labels[txn.type]}</div>
                    <div class="transaction-meta">
                        <span style="padding: 1px 6px; border-radius: 10px; background: rgba(255,255,255,0.07); font-size: 0.7rem;">${labels[txn.type]}</span>
                        • ${Store.formatDate(txn.date)}
                        ${txn.customerName ? ' • ' + txn.customerName : ''}
                    </div>
                </div>
                <div class="transaction-amount ${amountClass}">${prefix}${Store.formatRupee(txn.amount)}</div>
            </div>
        `;
    }

    function setType(type) {
        filterType = type;
        render();
    }

    function setPeriod(period) {
        filterPeriod = period;
        render();
    }

    function setMode(mode) {
        filterMode = mode;
        render();
    }

    function onSearch(query) {
        searchQuery = query;
        render();
    }

    return { render, setType, setPeriod, setMode, onSearch };
})();
