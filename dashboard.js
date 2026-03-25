/* ============================================
   HisaabAI Dashboard Page (Redesigned)
   With Dhandha Doctor briefing + Galla button
   ============================================ */

const Dashboard = (() => {
    const BRIEFING_KEY = 'hisaabai_briefing_';

    function render() {
        const container = document.getElementById('page-dashboard');
        const greeting = Store.getGreeting();
        const summary = Store.getSummary('today');
        const settings = Store.getSettings();
        const latestTxn = Store.getTransactions().slice(0, 1);
        const totalReceivable = Store.getTotalReceivable();

        const todayFormatted = new Date().toLocaleDateString('en-IN', {
            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
        });

        container.innerHTML = `
            <!-- Greeting Banner -->
            <div class="greeting-banner animate-fade-in" style="display: flex; flex-direction: column; align-items: flex-start; gap: 4px; padding: 16px;">
                <div class="greeting-date" style="font-size: 0.85rem; color: var(--text-muted);">${greeting.text}</div>
                <div class="greeting-text" style="font-size: 1.6rem; font-weight: 800; color: var(--text-primary); margin: 2px 0;">${settings.storeName}</div>
                <div class="greeting-date" style="font-size: 0.8rem; color: var(--text-muted);">${todayFormatted}</div>
            </div>

            <!-- Dhandha Doctor Briefing -->
            ${renderBriefingCard()}

            <!-- Summary Cards — Accounting Accurate -->
            <div class="summary-grid stagger-in">
                <div class="summary-card card-sales">
                    <div class="summary-card-label">${I18n.t('dash.salesRevenue')}</div>
                    <div class="summary-card-value income">${Store.formatRupee(summary.sales)}</div>
                    <div class="summary-card-icon">${Icons.get('sale', 28)}</div>
                </div>
                <div class="summary-card card-expense">
                    <div class="summary-card-label">${I18n.t('dash.purchases')}</div>
                    <div class="summary-card-value" style="color: var(--color-credit);">${Store.formatRupee(summary.purchases)}</div>
                    <div class="summary-card-icon">${Icons.get('purchase', 28)}</div>
                </div>
                <div class="summary-card card-profit">
                    <div class="summary-card-label">${I18n.t('dash.grossProfit')}</div>
                    <div class="summary-card-value ${summary.grossProfit >= 0 ? 'profit' : 'expense'}">${Store.formatRupee(summary.grossProfit)}</div>
                    <div class="summary-card-icon">${Icons.get('chart', 28)}</div>
                </div>
                <div class="summary-card" style="border-top: 3px solid var(--color-income);">
                    <div class="summary-card-label">${I18n.t('dash.netProfit')}</div>
                    <div class="summary-card-value ${summary.netProfit >= 0 ? 'income' : 'expense'}">${Store.formatRupee(summary.netProfit)}</div>
                    <div class="summary-card-icon">${Icons.get('trendUp', 28)}</div>
                </div>
            </div>

            <!-- Quick Actions -->
            <div class="section-header">
                <div>
                    <div class="section-title">${I18n.t('dash.quickActions')}</div>
                    <div class="section-subtitle">${I18n.t('dash.addEntry')}</div>
                </div>
            </div>
            <div class="quick-actions stagger-in">
                <button class="quick-action-btn" onclick="App.navigateAndSetType('sale')">
                    <div class="quick-action-icon sale">${Icons.get('sale', 22)}</div>
                    <div class="quick-action-label">${I18n.t('type.sale')}</div>
                </button>
                <button class="quick-action-btn" onclick="App.navigateAndSetType('purchase')">
                    <div class="quick-action-icon" style="background: rgba(100,120,255,0.15);">${Icons.get('purchase', 22)}</div>
                    <div class="quick-action-label">${I18n.t('type.purchase')}</div>
                </button>
                <button class="quick-action-btn" onclick="App.navigateAndSetType('expense')">
                    <div class="quick-action-icon expense">${Icons.get('expense', 22)}</div>
                    <div class="quick-action-label">${I18n.t('type.expense')}</div>
                </button>
                ${settings.creditFacility !== false ? `
                <button class="quick-action-btn" onclick="App.navigateAndSetType('credit')">
                    <div class="quick-action-icon credit">${Icons.get('credit', 22)}</div>
                    <div class="quick-action-label">${I18n.t('type.credit')}</div>
                </button>
                ` : ''}
                ${CashDrawer.renderButton()}
            </div>

            <!-- Latest Transaction -->
            <div class="section-header">
                <div>
                    <div class="section-title">${I18n.t('dash.latestEntry')}</div>
                    <div class="section-subtitle">${I18n.t('dash.mostRecent')}</div>
                </div>
                <a href="#history" class="section-link" onclick="App.navigate('history')">${I18n.t('dash.viewHistory')}</a>
            </div>

            ${latestTxn.length > 0 ? `
                <div class="transaction-list stagger-in">
                    ${latestTxn.map(txn => renderTransactionItem(txn)).join('')}
                </div>
            ` : `
                <div class="empty-state">
                    <div class="empty-state-icon">${Icons.get('history', 40)}</div>
                    <div class="empty-state-title">${I18n.t('dash.noEntries')}</div>
                    <div class="empty-state-text">${I18n.t('dash.tapToAdd')}</div>
                </div>
            `}

            <!-- Today's Expense Breakdown -->
            ${summary.expenses > 0 ? `
            <div class="glass-card mt-md animate-fade-in">
                <div class="stat-row">
                    <span class="stat-label">${I18n.t('dash.runningExpenses')}</span>
                    <span class="stat-value expense">${Store.formatRupee(summary.expenses)}</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">${I18n.t('dash.grossMargin')}</span>
                    <span class="stat-value ${summary.grossMargin >= 0 ? 'income' : 'expense'}">${Math.round(summary.grossMargin)}%</span>
                </div>
                <div class="stat-row">
                    <span class="stat-label">${I18n.t('dash.netMargin')}</span>
                    <span class="stat-value ${summary.netMargin >= 0 ? 'income' : 'expense'}">${Math.round(summary.netMargin)}%</span>
                </div>
            </div>
            ` : ''}
        `;

        // Trigger Dhandha Doctor AI briefing if needed
        loadAIBriefing();
    }

    // ─── Dhandha Doctor Briefing ───
    function renderBriefingCard() {
        const yesterday = Store.getYesterdaySummary();
        if (yesterday.count === 0) return ''; // No data → hide card

        const profitOrLoss = yesterday.netProfit >= 0
            ? `${I18n.t('briefing.profit')}: ${Store.formatRupee(yesterday.netProfit)}`
            : `${I18n.t('briefing.loss')}: ${Store.formatRupee(Math.abs(yesterday.netProfit))}`;

        const cachedBriefing = getCachedBriefing();

        return `
            <div class="briefing-card animate-fade-in" id="briefing-card">
                <div class="briefing-header">
                    ${Icons.get('lightbulb', 16)}
                    <span>${I18n.t('briefing.title')}</span>
                </div>
                <div class="briefing-body" id="briefing-body">
                    ${cachedBriefing ? `<p class="briefing-ai-text">${cachedBriefing}</p>` : `
                    <div class="briefing-local">
                        <span>${I18n.t('briefing.sales')}: <strong class="income">${Store.formatRupee(yesterday.sales)}</strong></span>
                        <span class="briefing-sep">•</span>
                        <span>${I18n.t('briefing.expenses')}: <strong class="expense">${Store.formatRupee(yesterday.purchases + yesterday.expenses)}</strong></span>
                        <span class="briefing-sep">•</span>
                        <span>${profitOrLoss}</span>
                    </div>
                    `}
                </div>
            </div>
        `;
    }

    function getCachedBriefing() {
        const today = Store.getToday();
        const cached = localStorage.getItem(BRIEFING_KEY + today);
        return cached || null;
    }

    async function loadAIBriefing() {
        const today = Store.getToday();
        if (localStorage.getItem(BRIEFING_KEY + today)) return; // Already cached

        const apiKey = localStorage.getItem('hisaabai_gemini_key') || CONFIG.GEMINI_API_KEY;
        if (!apiKey || apiKey.length < 10) return; // No key, keep local version

        const yesterday = Store.getYesterdaySummary();
        if (yesterday.count === 0) return;

        const settings = Store.getSettings();
        const lang = I18n.getLang();
        const langNames = { en: 'English', hi: 'Hindi', kn: 'Kannada' };

        const prompt = `You are a friendly business advisor for a small ${settings.storeType || 'retail'} store in India.
Write a 2-3 sentence daily briefing about yesterday's performance in ${langNames[lang] || 'English'}.
Use simple words that an uneducated shopkeeper can understand. Be encouraging but honest.

Yesterday's data:
- Sales: ₹${yesterday.sales}
- Purchases: ₹${yesterday.purchases}
- Expenses: ₹${yesterday.expenses}
- Net Profit/Loss: ₹${yesterday.netProfit}
- Total transactions: ${yesterday.count}

Rules:
- Write ONLY in ${langNames[lang] || 'English'}
- Maximum 3 short sentences
- Use ₹ for amounts
- Be specific with numbers
- No greetings, just the summary`;

        try {
            const url = `${CONFIG.GEMINI_URL}${CONFIG.GEMINI_MODEL}:generateContent?key=${apiKey}`;
            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }],
                    generationConfig: { temperature: 0.7, maxOutputTokens: 150 }
                })
            });

            const data = await response.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

            if (text) {
                localStorage.setItem(BRIEFING_KEY + today, text.trim());
                const briefingBody = document.getElementById('briefing-body');
                if (briefingBody) {
                    briefingBody.innerHTML = `<p class="briefing-ai-text">${text.trim()}</p>`;
                }
            }
        } catch (e) {
            console.log('Briefing AI fetch failed:', e);
            // Keep local version — no error shown
        }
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
        const amountClass = txn.type === 'sale' || txn.type === 'payment' ? 'income' : txn.type === 'expense' ? 'expense' : 'credit';
        const prefix = (txn.type === 'sale' || txn.type === 'payment') ? '+' : '-';

        return `
            <div class="transaction-item" onclick="App.showTransactionDetail('${txn.id}')">
                <div class="transaction-icon ${txn.type}">${Icons.get(iconMap[txn.type] || 'expense', 20)}</div>
                <div class="transaction-details">
                    <div class="transaction-title">${txn.description || labels[txn.type]}</div>
                    <div class="transaction-meta">${labels[txn.type]} • ${Store.formatDate(txn.date)}${txn.customerName ? ' • ' + txn.customerName : ''}</div>
                </div>
                <div class="transaction-amount ${amountClass}">${prefix}${Store.formatRupee(txn.amount)}</div>
            </div>
        `;
    }

    return { render, renderTransactionItem };
})();
