/**
 * Travelor Setup Wizard
 * First-visit customization wizard for personalizing the template
 */

(function() {
    'use strict';

    const STORAGE_KEY = 'travelorConfig';
    const WIZARD_HTML = `
    <div class="wizard-overlay" id="setupWizard">
        <div class="wizard-modal">
            <div class="wizard-header">
                <h2>Your Custom Website is Ready</h2>
                <p>Just a few details to activate your personalized travel website</p>
            </div>
            
            <div class="wizard-progress">
                <div class="wizard-progress-step">
                    <div class="wizard-progress-dot active" data-step="1">1</div>
                </div>
                <div class="wizard-progress-line"></div>
                <div class="wizard-progress-step">
                    <div class="wizard-progress-dot" data-step="2">2</div>
                </div>
                <div class="wizard-progress-line"></div>
                <div class="wizard-progress-step">
                    <div class="wizard-progress-dot" data-step="3">3</div>
                </div>
                <div class="wizard-progress-line"></div>
                <div class="wizard-progress-step">
                    <div class="wizard-progress-dot" data-step="4">4</div>
                </div>
                <div class="wizard-progress-line"></div>
                <div class="wizard-progress-step">
                    <div class="wizard-progress-dot" data-step="5">5</div>
                </div>
            </div>
            
            <div class="wizard-body">
                <!-- Step 1: Welcome & Business Name -->
                <div class="wizard-step welcome-step active" data-step="1">
                    <div class="wizard-welcome-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v13m0-13V6a2 2 0 112-2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-9 1h18a2 2 0 012 2v2a2 2 0 01-2 2H3a2 2 0 01-2-2v-2a2 2 0 012-2z" />
                        </svg>
                    </div>
                    <h3>Congratulations!</h3>
                    <p class="step-desc">We've built a custom website tailored for your travel business. Let's add your brand details to make it truly yours.</p>
                    
                    <div class="wizard-form-group">
                        <label for="businessName">Business Name <span class="optional">(required)</span></label>
                        <input type="text" id="businessName" placeholder="e.g., Adventure Travels" required>
                        <span class="error-message">Please enter your business name</span>
                    </div>
                    
                    <div class="wizard-form-group">
                        <label for="tagline">Tagline <span class="optional">(optional)</span></label>
                        <input type="text" id="tagline" placeholder="e.g., Explore the World With Us">
                    </div>
                </div>
                
                <!-- Step 2: Contact Information -->
                <div class="wizard-step" data-step="2">
                    <h3>Contact Information</h3>
                    <p class="step-desc">These details will appear on your website so customers can reach you</p>
                    
                    <div class="wizard-form-row">
                        <div class="wizard-form-group">
                            <label for="phonePrimary">Primary Phone <span class="optional">(required)</span></label>
                            <input type="tel" id="phonePrimary" placeholder="e.g., +1 234 567 8900" required>
                            <span class="error-message">Please enter a phone number</span>
                        </div>
                        
                        <div class="wizard-form-group">
                            <label for="phoneSecondary">Secondary Phone <span class="optional">(optional)</span></label>
                            <input type="tel" id="phoneSecondary" placeholder="e.g., +1 234 567 8901">
                        </div>
                    </div>
                    
                    <div class="wizard-form-row">
                        <div class="wizard-form-group">
                            <label for="emailPrimary">Primary Email <span class="optional">(required)</span></label>
                            <input type="email" id="emailPrimary" placeholder="e.g., info@yourbusiness.com" required>
                            <span class="error-message">Please enter a valid email</span>
                        </div>
                        
                        <div class="wizard-form-group">
                            <label for="emailSecondary">Secondary Email <span class="optional">(optional)</span></label>
                            <input type="email" id="emailSecondary" placeholder="e.g., support@yourbusiness.com">
                        </div>
                    </div>
                    
                    <div class="wizard-form-group">
                        <label for="addressStreet">Street Address <span class="optional">(required)</span></label>
                        <input type="text" id="addressStreet" placeholder="e.g., 123 Main Street" required>
                        <span class="error-message">Please enter your address</span>
                    </div>
                    
                    <div class="wizard-form-row">
                        <div class="wizard-form-group">
                            <label for="addressCity">City</label>
                            <input type="text" id="addressCity" placeholder="e.g., New York">
                        </div>
                        
                        <div class="wizard-form-group">
                            <label for="addressCountry">Country</label>
                            <input type="text" id="addressCountry" placeholder="e.g., USA">
                        </div>
                    </div>
                </div>
                
                <!-- Step 3: Social Media -->
                <div class="wizard-step" data-step="3">
                    <h3>Social Media Links</h3>
                    <p class="step-desc">Connect your social profiles to build trust with your visitors (you can always add these later)</p>
                    
                    <div class="wizard-form-group">
                        <label for="socialFacebook">Facebook</label>
                        <div class="social-input-wrapper">
                            <svg class="social-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                            <input type="url" id="socialFacebook" placeholder="https://facebook.com/yourbusiness">
                        </div>
                    </div>
                    
                    <div class="wizard-form-group">
                        <label for="socialTwitter">Twitter / X</label>
                        <div class="social-input-wrapper">
                            <svg class="social-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                            <input type="url" id="socialTwitter" placeholder="https://twitter.com/yourbusiness">
                        </div>
                    </div>
                    
                    <div class="wizard-form-group">
                        <label for="socialInstagram">Instagram</label>
                        <div class="social-input-wrapper">
                            <svg class="social-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                            <input type="url" id="socialInstagram" placeholder="https://instagram.com/yourbusiness">
                        </div>
                    </div>
                    
                    <div class="wizard-form-group">
                        <label for="socialPinterest">Pinterest</label>
                        <div class="social-input-wrapper">
                            <svg class="social-icon" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.627 0-12 5.372-12 12 0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/></svg>
                            <input type="url" id="socialPinterest" placeholder="https://pinterest.com/yourbusiness">
                        </div>
                    </div>
                </div>
                
                <!-- Step 4: Additional Settings -->
                <div class="wizard-step" data-step="4">
                    <h3>Additional Settings</h3>
                    <p class="step-desc">Final touches to complete your website setup</p>
                    
                    <div class="wizard-form-group">
                        <label for="workingHours">Working Hours <span class="optional">(optional)</span></label>
                        <input type="text" id="workingHours" placeholder="e.g., Mon-Fri: 9:00 AM - 6:00 PM">
                    </div>
                    
                    <div class="wizard-form-group">
                        <label for="copyrightName">Copyright Name <span class="optional">(defaults to business name)</span></label>
                        <input type="text" id="copyrightName" placeholder="e.g., Your Company LLC">
                    </div>
                    
                    <div class="wizard-form-group">
                        <label for="mapsUrl">Google Maps Embed URL <span class="optional">(optional)</span></label>
                        <input type="url" id="mapsUrl" placeholder="Paste Google Maps embed URL here">
                        <span class="error-message" style="color: #6b7280; display: block; margin-top: 4px;">Get this from Google Maps > Share > Embed a map</span>
                    </div>
                </div>
                
                <!-- Step 5: Preview & Confirm -->
                <div class="wizard-step" data-step="5">
                    <h3>Your Website is Ready!</h3>
                    <p class="step-desc">Review your details below, then click 'Launch Website' to go live</p>
                    
                    <div class="wizard-preview" id="wizardPreview">
                        <!-- Preview content will be injected here -->
                    </div>
                </div>
            </div>
            
            <div class="wizard-footer">
                <div style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: #666;">
                    <span>🔒 Your information is secure and only used to customize your website</span>
                </div>
                <div style="display: flex; gap: 8px; margin-top: 12px;">
                    <button type="button" class="wizard-btn wizard-btn-skip" id="wizardSkip">I'll do this later</button>
                    <div>
                        <button type="button" class="wizard-btn wizard-btn-secondary" id="wizardPrev" style="display: none;">Back</button>
                        <button type="button" class="wizard-btn wizard-btn-primary" id="wizardNext">Next</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
    `;

    let currentStep = 1;
    const totalSteps = 5;

    // Default config values
    const defaultConfig = {
        businessName: 'Travelor',
        tagline: 'Explore the World',
        phone: {
            primary: '+1255 - 568 - 6523',
            secondary: ''
        },
        email: {
            primary: 'contact@travelor.com',
            secondary: ''
        },
        address: {
            street: 'Bowery St',
            city: 'New York',
            country: 'USA',
            full: 'Bowery St, New York, USA'
        },
        social: {
            facebook: 'https://www.facebook.com',
            twitter: 'https://www.twitter.com',
            instagram: 'https://www.instagram.com',
            pinterest: 'https://www.pinterest.com'
        },
        workingHours: 'Mon-Fri: 9:00 AM - 6:00 PM',
        copyrightName: 'Travelor',
        mapsUrl: '',
        setupComplete: false,
        setupDate: ''
    };

    /**
     * Check if wizard should be shown
     */
    function shouldShowWizard() {
        const config = localStorage.getItem(STORAGE_KEY);
        if (!config) return true;
        
        try {
            const parsed = JSON.parse(config);
            return !parsed.setupComplete;
        } catch (e) {
            return true;
        }
    }

    /**
     * Initialize the wizard
     */
    function initWizard() {
        if (!shouldShowWizard()) {
            return;
        }

        // Inject wizard HTML
        document.body.insertAdjacentHTML('beforeend', WIZARD_HTML);

        // Get elements
        const overlay = document.getElementById('setupWizard');
        const nextBtn = document.getElementById('wizardNext');
        const prevBtn = document.getElementById('wizardPrev');
        const skipBtn = document.getElementById('wizardSkip');

        // Show wizard
        setTimeout(() => {
            overlay.classList.add('active');
        }, 500);

        // Event listeners
        nextBtn.addEventListener('click', handleNext);
        prevBtn.addEventListener('click', handlePrev);
        skipBtn.addEventListener('click', handleSkip);

        // Enter key to proceed
        overlay.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && currentStep < totalSteps) {
                handleNext();
            }
        });
    }

    /**
     * Handle next button click
     */
    function handleNext() {
        if (currentStep < totalSteps) {
            if (!validateStep(currentStep)) {
                return;
            }
            currentStep++;
            updateStep();
            
            if (currentStep === totalSteps) {
                generatePreview();
            }
        } else {
            saveConfig();
        }
    }

    /**
     * Handle previous button click
     */
    function handlePrev() {
        if (currentStep > 1) {
            currentStep--;
            updateStep();
        }
    }

    /**
     * Handle skip button click
     */
    function handleSkip() {
        if (confirm('Are you sure you want to skip? Default values will be used.')) {
            const config = { ...defaultConfig, setupComplete: true, setupDate: new Date().toISOString() };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
            closeWizard();
            
            // Trigger content injection
            if (typeof window.injectCustomContent === 'function') {
                window.injectCustomContent();
            }
        }
    }

    /**
     * Validate current step
     */
    function validateStep(step) {
        let isValid = true;
        const stepEl = document.querySelector(`.wizard-step[data-step="${step}"]`);
        const requiredInputs = stepEl.querySelectorAll('input[required]');

        requiredInputs.forEach(input => {
            const group = input.closest('.wizard-form-group');
            if (!input.value.trim()) {
                group.classList.add('error');
                isValid = false;
            } else {
                group.classList.remove('error');
            }

            // Email validation
            if (input.type === 'email' && input.value.trim()) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value.trim())) {
                    group.classList.add('error');
                    isValid = false;
                }
            }
        });

        return isValid;
    }

    /**
     * Update step display
     */
    function updateStep() {
        // Update step content
        document.querySelectorAll('.wizard-step').forEach(step => {
            step.classList.remove('active');
        });
        document.querySelector(`.wizard-step[data-step="${currentStep}"]`).classList.add('active');

        // Update progress dots
        document.querySelectorAll('.wizard-progress-dot').forEach(dot => {
            const dotStep = parseInt(dot.dataset.step);
            dot.classList.remove('active', 'completed');
            if (dotStep === currentStep) {
                dot.classList.add('active');
            } else if (dotStep < currentStep) {
                dot.classList.add('completed');
                dot.innerHTML = '✓';
            } else {
                dot.innerHTML = dotStep;
            }
        });

        // Update progress lines
        document.querySelectorAll('.wizard-progress-line').forEach((line, index) => {
            if (index < currentStep - 1) {
                line.classList.add('completed');
            } else {
                line.classList.remove('completed');
            }
        });

        // Update buttons
        const prevBtn = document.getElementById('wizardPrev');
        const nextBtn = document.getElementById('wizardNext');
        const skipBtn = document.getElementById('wizardSkip');

        prevBtn.style.display = currentStep > 1 ? 'inline-block' : 'none';
        
        if (currentStep === totalSteps) {
            nextBtn.textContent = '🚀 Launch My Website';
            nextBtn.classList.remove('wizard-btn-primary');
            nextBtn.classList.add('wizard-btn-success');
            skipBtn.style.display = 'none';
        } else {
            nextBtn.textContent = 'Next';
            nextBtn.classList.add('wizard-btn-primary');
            nextBtn.classList.remove('wizard-btn-success');
            skipBtn.style.display = 'inline-block';
        }
    }

    /**
     * Generate preview content
     */
    function generatePreview() {
        const preview = document.getElementById('wizardPreview');
        const data = collectFormData();

        const previewItems = [
            { label: 'Business Name', value: data.businessName },
            { label: 'Tagline', value: data.tagline },
            { label: 'Phone', value: data.phone.primary },
            { label: 'Email', value: data.email.primary },
            { label: 'Address', value: data.address.full },
            { label: 'Facebook', value: data.social.facebook },
            { label: 'Twitter', value: data.social.twitter },
            { label: 'Instagram', value: data.social.instagram },
            { label: 'Working Hours', value: data.workingHours },
            { label: 'Copyright', value: data.copyrightName }
        ];

        preview.innerHTML = previewItems.map(item => `
            <div class="wizard-preview-item">
                <span class="wizard-preview-label">${item.label}</span>
                <span class="wizard-preview-value ${!item.value ? 'empty' : ''}">${item.value || 'Not set'}</span>
            </div>
        `).join('');
    }

    /**
     * Collect form data
     */
    function collectFormData() {
        const getValue = (id) => document.getElementById(id)?.value?.trim() || '';

        const street = getValue('addressStreet');
        const city = getValue('addressCity');
        const country = getValue('addressCountry');
        const fullAddress = [street, city, country].filter(Boolean).join(', ');

        const businessName = getValue('businessName') || defaultConfig.businessName;

        return {
            businessName: businessName,
            tagline: getValue('tagline') || defaultConfig.tagline,
            phone: {
                primary: getValue('phonePrimary') || defaultConfig.phone.primary,
                secondary: getValue('phoneSecondary') || ''
            },
            email: {
                primary: getValue('emailPrimary') || defaultConfig.email.primary,
                secondary: getValue('emailSecondary') || ''
            },
            address: {
                street: street || defaultConfig.address.street,
                city: city || defaultConfig.address.city,
                country: country || defaultConfig.address.country,
                full: fullAddress || defaultConfig.address.full
            },
            social: {
                facebook: getValue('socialFacebook') || defaultConfig.social.facebook,
                twitter: getValue('socialTwitter') || defaultConfig.social.twitter,
                instagram: getValue('socialInstagram') || defaultConfig.social.instagram,
                pinterest: getValue('socialPinterest') || defaultConfig.social.pinterest
            },
            workingHours: getValue('workingHours') || defaultConfig.workingHours,
            copyrightName: getValue('copyrightName') || businessName,
            mapsUrl: getValue('mapsUrl') || '',
            setupComplete: true,
            setupDate: new Date().toISOString()
        };
    }

    /**
     * Save configuration to localStorage
     */
    function saveConfig() {
        const config = collectFormData();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
        closeWizard();

        // Trigger content injection
        if (typeof window.injectCustomContent === 'function') {
            window.injectCustomContent();
        }
    }

    /**
     * Close the wizard
     */
    function closeWizard() {
        const overlay = document.getElementById('setupWizard');
        overlay.classList.remove('active');
        
        setTimeout(() => {
            overlay.classList.add('hidden');
        }, 300);
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initWizard);
    } else {
        initWizard();
    }

})();
