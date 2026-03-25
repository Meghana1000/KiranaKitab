/* ============================================
   HisaabAI AI Insights Page
   Dual-mode: Instant local analysis + Gemini AI
   ============================================ */

const AIInsights = (() => {
    const modules = [
        {
            id: 'pnl',
            icon: 'chart',
            title: I18n.t('ai.pnl'),
            subtitle: I18n.t('ai.pnlSub'),
            desc: I18n.t('ai.pnlDesc'),
            color: 'var(--gradient-success)',
            analyze: () => AIEngine.analyzeProfitLoss()
        },
        {
            id: 'gst',
            icon: 'building',
            title: I18n.t('ai.gst'),
            subtitle: I18n.t('ai.gstSub'),
            desc: I18n.t('ai.gstDesc'),
            color: 'var(--gradient-info)',
            analyze: () => AIEngine.analyzeGST()
        },
        {
            id: 'growth',
            icon: 'trendUp',
            title: I18n.t('ai.growth'),
            subtitle: I18n.t('ai.growthSub'),
            desc: I18n.t('ai.growthDesc'),
            color: 'var(--gradient-primary)',
            analyze: () => AIEngine.analyzeGrowth()
        },
        {
            id: 'forecast',
            icon: 'forecast',
            title: I18n.t('ai.forecast'),
            subtitle: I18n.t('ai.forecastSub'),
            desc: I18n.t('ai.forecastDesc'),
            color: 'linear-gradient(135deg, #e040fb 0%, #7c4dff 100%)',
            analyze: () => AIEngine.analyzeForecast()
        },
        {
            id: 'margins',
            icon: 'activity',
            title: I18n.t('ai.margins'),
            subtitle: I18n.t('ai.marginsSub'),
            desc: I18n.t('ai.marginsDesc'),
            color: 'var(--gradient-warning)',
            analyze: () => AIEngine.analyzeMargins()
        },
        {
            id: 'leaks',
            icon: 'moneyLeak',
            title: I18n.t('ai.leaks'),
            subtitle: I18n.t('ai.leaksSub'),
            desc: I18n.t('ai.leaksDesc'),
            color: 'var(--gradient-danger)',
            analyze: () => AIEngine.analyzeMoneyLeaks()
        },
        {
            id: 'cashflow',
            icon: 'droplet',
            title: I18n.t('ai.cashflow'),
            subtitle: I18n.t('ai.cashflowSub'),
            desc: I18n.t('ai.cashflowDesc'),
            color: 'linear-gradient(135deg, #00bcd4 0%, #009688 100%)',
            analyze: () => AIEngine.analyzeCashFlow()
        },
        {
            id: 'customerRisk',
            icon: 'customerRisk',
            title: I18n.t('ai.customerRisk'),
            subtitle: I18n.t('ai.customerRiskSub'),
            desc: I18n.t('ai.customerRiskDesc'),
            color: 'linear-gradient(135deg, #ff9800 0%, #f44336 100%)',
            analyze: () => AIEngine.analyzeCustomerRisk()
        },
        {
            id: 'tips',
            icon: 'lightbulb',
            title: I18n.t('ai.tips'),
            subtitle: I18n.t('ai.tipsSub'),
            desc: I18n.t('ai.tipsDesc'),
            color: 'linear-gradient(135deg, #ffd54f 0%, #ff6f00 100%)',
            analyze: () => AIEngine.analyzeSmartTips()
        }
    ];

    // AI response cache
    const aiCache = {};

    function render() {
        const container = document.getElementById('page-ai');
        const settings = Store.getSettings();
        const creditEnabled = settings.creditFacility !== false;

        // Filter out credit-related modules if credit is disabled
        const visibleModules = creditEnabled ? modules : modules.filter(m => m.id !== 'customerRisk');

        // Check if Gemini key is configured
        const hasGeminiKey = getGeminiKey();

        container.innerHTML = `
            <!-- AI Header -->
            <div class="ai-header animate-fade-in">
                <div class="ai-header-icon">${Icons.get('ai', 36)}</div>
                <div class="ai-header-title">${I18n.t('ai.title')}</div>
                <div class="ai-header-subtitle">
                    ${I18n.t('ai.subtitle')}
                </div>
                ${hasGeminiKey ? `
                    <div class="ai-badge-local" style="background: rgba(0,230,118,0.12); color: var(--color-income);">
                        <span>${Icons.get('checkCircle', 14)}</span> ${I18n.t('ai.geminiConnected')}
                    </div>
                ` : `
                    <div class="ai-badge-local" style="cursor: pointer;" onclick="App.navigate('settings')">
                        <span>${Icons.get('settings', 14)}</span> ${I18n.t('ai.addKey')}
                    </div>
                `}
            </div>

            <!-- Quick Health Score -->
            <div class="ai-health-card glass-card mb-lg animate-fade-in">
                ${renderHealthScore(creditEnabled)}
            </div>

            <!-- Analysis Modules Grid -->
            <div class="section-header">
                <div>
                    <div class="section-title">${I18n.t('ai.businessAnalysis')}</div>
                    <div class="section-subtitle">${I18n.t('ai.tapAny')}</div>
                </div>
            </div>

            <div class="ai-modules-grid stagger-in">
                ${visibleModules.map(m => renderModuleCard(m)).join('')}
            </div>

            <!-- Footer Note -->
            <div class="ai-footer-note">
                ${I18n.t('ai.footerNote')}
            </div>
        `;
    }

    function getGeminiKey() {
        // Check localStorage first (user-configured), then config fallback
        const stored = localStorage.getItem('hisaabai_gemini_key');
        if (stored) return stored;
        if (CONFIG.GEMINI_API_KEY && CONFIG.GEMINI_API_KEY.length > 10) return CONFIG.GEMINI_API_KEY;
        return '';
    }

    function renderHealthScore(creditEnabled) {
        const health = AIEngine.getHealthScore();
        const month = Store.getSummary('month');
        const totalReceivable = Store.getTotalReceivable();
        const creditText = creditEnabled ? ` | Pending: ${Store.formatRupee(totalReceivable)}` : '';

        return `
            <div style="text-align: center;">
                <div style="font-size: 0.72rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px; margin-bottom: 8px;">
                    ${I18n.t('ai.healthScore')}
                </div>
                <div class="ai-health-score" style="--score-color: ${health.color}">
                    <svg viewBox="0 0 120 120" class="ai-score-ring">
                        <circle cx="60" cy="60" r="52" fill="none" stroke="var(--bg-input)" stroke-width="8"/>
                        <circle cx="60" cy="60" r="52" fill="none" stroke="${health.color}" stroke-width="8"
                            stroke-dasharray="${health.score * 3.27} 327" stroke-dashoffset="-81.75"
                            stroke-linecap="round" class="ai-score-fill"/>
                    </svg>
                    <div class="ai-score-value">${health.score}</div>
                </div>
                <div style="font-size: 1rem; font-weight: 700; color: ${health.color}; margin-top: 8px;">
                    ${health.label}
                </div>
                <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">
                    ${I18n.t('report.netMargin')}: ${Math.round(month.netMargin)}%${creditText}
                </div>
            </div>
        `;
    }

    function renderModuleCard(module) {
        return `
            <div class="ai-module-card" onclick="AIInsights.runAnalysis('${module.id}')" id="ai-card-${module.id}">
                <div class="ai-module-gradient" style="background: ${module.color};"></div>
                <div class="ai-module-icon">${Icons.get(module.icon, 28)}</div>
                <div class="ai-module-title">${module.title}</div>
                <div class="ai-module-subtitle">${module.subtitle}</div>
                <div class="ai-module-desc">${module.desc}</div>
                <div class="ai-module-arrow">→</div>
            </div>
        `;
    }

    // ─────────────────────────────────────────────
    // CORE: Run Analysis (instant local + optional AI)
    // ─────────────────────────────────────────────
    function runAnalysis(moduleId) {
        const module = modules.find(m => m.id === moduleId);
        if (!module) return;

        try {
            // Call the module's analyze function DIRECTLY — no loading delay
            const localHtml = module.analyze();
            showAnalysisResult(module, localHtml);
        } catch (err) {
            console.error('Analysis error for', moduleId, ':', err);
            showAnalysisError(module, err.message);
        }
    }

    function showAnalysisResult(module, localHtml) {
        const hasKey = getGeminiKey();
        const cacheKey = module.id;
        const cached = aiCache[cacheKey];
        const hasCachedAI = cached && (Date.now() - cached.time < CONFIG.CACHE_DURATION);

        const resultHtml = `
            <div class="modal-handle"></div>
            <div class="modal-header">
                <div class="modal-title">${module.icon} ${module.title}</div>
                <button class="modal-close" onclick="App.closeModal()">✕</button>
            </div>

            <!-- Local Analysis (instant) -->
            <div class="ai-result-content">
                ${localHtml}
            </div>

            <!-- AI Advice Section -->
            <div id="ai-advice-section" style="margin-top: 16px;">
                ${hasCachedAI ? `
                    <div class="ai-gemini-response">
                        <div style="font-size: 0.72rem; color: var(--text-muted); margin-bottom: 8px;">${I18n.t('ai.geminiAdvice')}</div>
                        ${formatGeminiResponse(cached.text)}
                    </div>
                ` : hasKey ? `
                    <button class="btn btn-primary btn-block" id="btn-get-ai-advice"
                        onclick="AIInsights.getGeminiAdvice('${module.id}')">
                        ${I18n.t('ai.getAdvice')}
                    </button>
                    <div style="font-size: 0.7rem; color: var(--text-muted); text-align: center; margin-top: 6px;">
                        ${I18n.t('ai.adviceDesc')}
                    </div>
                ` : `
                    <div class="ai-insight-box" style="text-align: center;">
                        <p style="font-size: 0.82rem;">${I18n.t('ai.wantAdvice')}</p>
                        <p style="font-size: 0.78rem; color: var(--text-muted); margin-top: 4px;">
                            ${I18n.t('ai.addKeyMsg')}
                        </p>
                        <button class="btn btn-outline mt-sm" onclick="App.closeModal(); App.navigate('settings');">
                            ${I18n.t('ai.goToSettings')}
                        </button>
                    </div>
                `}
            </div>

            <div style="margin-top: 16px; display: flex; gap: 8px;">
                <button class="btn btn-outline" style="flex: 1;" onclick="AIInsights.runAnalysis('${module.id}')">
                    ${Icons.get('refresh', 16)} ${I18n.t('common.refresh')}
                </button>
                <button class="btn btn-primary" style="flex: 1;" onclick="App.closeModal()">
                    ${I18n.t('common.done')}
                </button>
            </div>
        `;

        App.showModal(resultHtml);
    }

    function showAnalysisError(module, errorMsg) {
        const errorHtml = `
            <div class="modal-handle"></div>
            <div class="modal-header">
                <div class="modal-title">${module.icon} ${module.title}</div>
                <button class="modal-close" onclick="App.closeModal()">✕</button>
            </div>
            <div class="ai-error">
                <div class="ai-error-icon">${Icons.get('warning', 48)}</div>
                <div class="ai-error-title">${I18n.t('common.somethingWentWrong')}</div>
                <div class="ai-error-text" style="font-size:0.82rem; color: var(--text-muted);">${errorMsg}</div>

                <button class="btn btn-primary btn-block mt-lg" onclick="AIInsights.runAnalysis('${module.id}')">
                    ${Icons.get('refresh', 16)} ${I18n.t('common.tryAgain')}
                </button>
            </div>
        `;
        App.showModal(errorHtml);
    }

    // ─────────────────────────────────────────────
    // GEMINI AI: Get personalized advice
    // ─────────────────────────────────────────────
    async function getGeminiAdvice(moduleId) {
        const btn = document.getElementById('btn-get-ai-advice');
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<span class="ai-loading-dots"><span></span><span></span><span></span></span> Asking Gemini AI...';
        }

        try {
            const apiKey = getGeminiKey();
            if (!apiKey) throw new Error('No Gemini API key configured');

            const prompt = AIEngine.getDataPrompt(moduleId);
            const url = `${CONFIG.GEMINI_URL}${CONFIG.GEMINI_MODEL}:generateContent?key=${apiKey}`;

            const response = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: prompt }] }],
                    generationConfig: {
                        maxOutputTokens: CONFIG.MAX_TOKENS,
                        temperature: 0.7
                    }
                })
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                if (response.status === 429) throw new Error('Rate limit exceeded. Wait a minute and try again.');
                if (response.status === 403) throw new Error('Invalid API key. Check your Gemini key in Settings.');
                throw new Error(errData.error?.message || `API error (${response.status})`);
            }

            const data = await response.json();
            const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response from Gemini.';

            // Cache it
            aiCache[moduleId] = { text: aiText, time: Date.now() };

            // Show it
            const section = document.getElementById('ai-advice-section');
            if (section) {
                section.innerHTML = `
                    <div class="ai-gemini-response">
                        <div style="font-size: 0.72rem; color: var(--text-muted); margin-bottom: 8px;">Gemini AI Advice</div>
                        ${formatGeminiResponse(aiText)}
                    </div>
                `;
            }

        } catch (err) {
            console.error('Gemini AI error:', err);
            const section = document.getElementById('ai-advice-section');
            if (section) {
                section.innerHTML = `
                    <div class="ai-insight-box" style="background: rgba(255,107,107,0.1);">
                        <p style="color: var(--color-expense); font-size: 0.82rem;">⚠️ ${err.message}</p>
                        <button class="btn btn-outline btn-block mt-sm" onclick="AIInsights.getGeminiAdvice('${moduleId}')">
                            ${Icons.get('refresh', 16)} Try Again
                        </button>
                    </div>
                `;
            }
        }
    }

    function formatGeminiResponse(text) {
        if (!text) return '<p>No response.</p>';

        // Convert markdown to HTML
        let html = text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/^### (.+)$/gm, '<div style="font-weight:700;font-size:0.9rem;margin:12px 0 6px;color:var(--text-primary);">$1</div>')
            .replace(/^## (.+)$/gm, '<div style="font-weight:700;font-size:0.95rem;margin:14px 0 6px;color:var(--text-primary);">$1</div>')
            .replace(/^# (.+)$/gm, '<div style="font-weight:700;font-size:1rem;margin:14px 0 6px;color:var(--text-primary);">$1</div>')
            .replace(/^[•\-]\s(.+)$/gm, '<div style="padding-left:12px;margin:3px 0;">• $1</div>')
            .replace(/^(\d+)\.\s(.+)$/gm, '<div style="padding-left:12px;margin:3px 0;"><strong>$1.</strong> $2</div>')
            .replace(/\n\n/g, '<div style="height:8px;"></div>')
            .replace(/\n/g, '<br>');

        return `<div class="ai-insight-box" style="font-size: 0.82rem; line-height: 1.7;">${html}</div>`;
    }

    return { render, runAnalysis, getGeminiAdvice };
})();
