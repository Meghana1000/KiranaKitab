/* ============================================
   HisaabAI Onboarding Wizard
   ============================================ */

const Onboarding = (() => {
    let currentStep = 1;
    let config = {
        language: 'en',
        storeName: '',
        ownerName: '',
        gstRegistered: false,
        creditFacility: true,
        storeType: 'kirana' // Default selection
    };

    const shopTypes = [
        { id: 'kirana', icon: 'store', name: 'Kirana' },
        { id: 'medical', icon: 'medical', name: 'Medical' },
        { id: 'bakery', icon: 'bakery', name: 'Bakery' },
        { id: 'electronics', icon: 'electronics', name: 'Electronics' },
        { id: 'clothing', icon: 'clothing', name: 'Clothing' },
        { id: 'hardware', icon: 'hardware', name: 'Hardware' },
        { id: 'restaurant', icon: 'restaurant', name: 'Restaurant' },
        { id: 'other', icon: 'bag', name: 'Other' }
    ];

    const languages = [
        { id: 'en', name: 'English', native: 'English' },
        { id: 'hi', name: 'Hindi', native: 'हिन्दी' },
        { id: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
        { id: 'te', name: 'Telugu', native: 'తెలుగు' },
        { id: 'ta', name: 'Tamil', native: 'தமிழ்' }
    ];

    function render() {
        const container = document.getElementById('onboarding-container');
        container.innerHTML = `
            <div class="onboarding-card">
                ${renderHeader()}
                <div class="onboarding-body">
                    ${renderStep()}
                </div>
                ${renderFooter()}
            </div>
        `;
    }

    function renderHeader() {
        return `
            <div class="onboarding-header">
                <div class="onboarding-logo">
                    <div class="logo-rings"></div>
                    <span class="logo-icon">${Icons.get('logo', 36)}</span>
                </div>
                <h2 class="onboarding-title">${I18n.t('onboard.welcome')}</h2>
                <p class="onboarding-subtitle">${I18n.t('onboard.subtitle')}</p>
                <div class="onboarding-progress">
                    <div class="progress-bar" style="width: ${(currentStep / 4) * 100}%"></div>
                </div>
            </div>
        `;
    }

    function renderStep() {
        switch (currentStep) {
            case 1:
                return `
                    <div class="step-content animate-slide-up">
                        <h3 class="step-title">${I18n.t('onboard.chooseLang')}</h3>
                        <p class="step-desc">${I18n.t('onboard.langDesc')}</p>
                        <div class="language-grid">
                            ${languages.map(l => `
                                <div class="lang-option ${config.language === l.id ? 'active' : ''}" 
                                     onclick="Onboarding.setLanguage('${l.id}')">
                                    <div class="lang-native">${l.native}</div>
                                    <div class="lang-name">${l.name}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            case 2:
                return `
                    <div class="step-content animate-slide-up">
                        <h3 class="step-title">${I18n.t('onboard.aboutBusiness')}</h3>
                        <p class="step-desc">${I18n.t('onboard.aboutDesc')}</p>
                        <div class="form-group">
                            <label class="form-label">${I18n.t('onboard.ownerName')}</label>
                            <input type="text" id="ob-owner-name" class="form-input" 
                                placeholder="${I18n.t('onboard.ownerNameHolder')}" 
                                value="${config.ownerName}"
                                onchange="Onboarding.updateField('ownerName', this.value)">
                        </div>
                        <div class="form-group">
                            <label class="form-label">${I18n.t('onboard.shopName')}</label>
                            <input type="text" id="ob-store-name" class="form-input" 
                                placeholder="${I18n.t('onboard.shopNameHolder')}" 
                                value="${config.storeName}"
                                onchange="Onboarding.updateField('storeName', this.value)">
                        </div>
                    </div>
                `;
            case 3:
                return `
                    <div class="step-content animate-slide-up">
                        <h3 class="step-title">${I18n.t('onboard.bizOps')}</h3>
                        <p class="step-desc">${I18n.t('onboard.bizOpsDesc')}</p>
                        
                        <div class="ob-toggle-row" onclick="Onboarding.toggleGST()">
                            <div class="ob-toggle-info">
                                <div class="ob-toggle-title">${I18n.t('onboard.gstReg')}</div>
                                <div class="ob-toggle-desc">${I18n.t('onboard.gstDesc')}</div>
                            </div>
                            <div class="toggle-switch ${config.gstRegistered ? 'active' : ''}"></div>
                        </div>

                        <div class="ob-toggle-row" onclick="Onboarding.toggleCredit()">
                            <div class="ob-toggle-info">
                                <div class="ob-toggle-title">${I18n.t('onboard.offerCredit')}</div>
                                <div class="ob-toggle-desc">${I18n.t('onboard.creditDesc')}</div>
                            </div>
                            <div class="toggle-switch ${config.creditFacility ? 'active' : ''}"></div>
                        </div>
                    </div>
                `;
            case 4:
                return `
                    <div class="step-content animate-slide-up">
                        <h3 class="step-title">${I18n.t('onboard.shopType')}</h3>
                        <p class="step-desc">${I18n.t('onboard.shopTypeDesc')}</p>
                        <div class="ob-shop-grid">
                            ${shopTypes.map(t => `
                                <div class="ob-shop-option ${config.storeType === t.id ? 'active' : ''}" 
                                     onclick="Onboarding.setStoreType('${t.id}')">
                                    <div class="ob-shop-icon">${Icons.get(t.icon, 28)}</div>
                                    <div class="ob-shop-name">${t.name}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
        }
    }

    function renderFooter() {
        return `
            <div class="onboarding-footer">
                ${currentStep > 1 
                    ? `<button class="btn btn-outline" onclick="Onboarding.prevStep()">${I18n.t('onboard.back')}</button>` 
                    : `<div></div>`
                }
                
                <button class="btn btn-primary" onclick="Onboarding.nextStep()">
                    ${currentStep === 4 ? I18n.t('onboard.finish') : I18n.t('onboard.continue')}
                </button>
            </div>
        `;
    }

    // --- Actions ---
    function setLanguage(lang) {
        config.language = lang;
        render();
    }

    function updateField(field, value) {
        config[field] = value.trim();
    }

    function toggleGST() {
        config.gstRegistered = !config.gstRegistered;
        render();
    }

    function toggleCredit() {
        config.creditFacility = !config.creditFacility;
        render();
    }

    function setStoreType(type) {
        config.storeType = type;
        render();
    }

    function prevStep() {
        if (currentStep > 1) {
            currentStep--;
            render();
        }
    }

    function nextStep() {
        // Validation
        if (currentStep === 2) {
            const ownerInput = document.getElementById('ob-owner-name').value.trim();
            const storeInput = document.getElementById('ob-store-name').value.trim();
            if (!storeInput) {
                // If toast is loaded, use it
                if (window.App && window.App.showToast) {
                    App.showToast(I18n.t('onboard.toastNeedShop'), 'error');
                } else {
                    alert(I18n.t('onboard.toastNeedShop'));
                }
                return;
            }
            config.ownerName = ownerInput;
            config.storeName = storeInput;
        }

        if (currentStep < 4) {
            currentStep++;
            render();
        } else {
            completeOnboarding();
        }
    }

    function completeOnboarding() {
        // Save to Store
        Store.updateSettings({
            onboardingComplete: true,
            language: config.language,
            ownerName: config.ownerName,
            storeName: config.storeName,
            gstRegistered: config.gstRegistered,
            creditFacility: config.creditFacility,
            storeType: config.storeType
        });

        // Hide onboarding, show app
        document.getElementById('onboarding-screen').classList.add('hidden');
        document.getElementById('app').classList.remove('hidden');
        
        // Let App know it can continue initialization
        App.completeOnboardingStart();
    }

    return {
        render,
        setLanguage,
        updateField,
        toggleGST,
        toggleCredit,
        setStoreType,
        prevStep,
        nextStep
    };
})();
