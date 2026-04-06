/**
 * Travelor Content Injector
 * Dynamically replaces placeholder content with user's custom values
 */

(function() {
    'use strict';

    const STORAGE_KEY = 'travelor_client';

    /**
     * Get nested value from object using dot notation
     * Falls back to flat structure if nested path not found
     * @param {Object} obj - The object to traverse
     * @param {string} path - Dot notation path (e.g., 'phone.primary')
     * @returns {*} The value at the path or undefined
     */
    function getNestedValue(obj, path) {
        // Try nested path first
        const nested = path.split('.').reduce((current, key) => {
            return current && current[key] !== undefined ? current[key] : undefined;
        }, obj);
        
        // If nested path fails, try the first part as direct key
        if (nested === undefined) {
            const directKey = path.split('.')[0];
            return obj[directKey];
        }
        return nested;
    }

    /**
     * Get configuration from localStorage
     * @returns {Object|null} The configuration object or null
     */
    function getConfig() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                return JSON.parse(stored);
            }
        } catch (e) {
            console.warn('Error reading travelor_client:', e);
        }
        return null;
    }

    /**
     * Inject custom content into the page
     */
    function injectCustomContent() {
        const config = getConfig();
        if (!config) {
            return;
        }

        // Inject into elements with data-custom attribute
        document.querySelectorAll('[data-custom]').forEach(el => {
            const field = el.dataset.custom;
            const value = getNestedValue(config, field);
            
            if (value === undefined || value === '') return;

            // Check if we need to update an attribute
            if (el.dataset.customAttr) {
                const attr = el.dataset.customAttr;
                const prefix = el.dataset.customPrefix || '';
                el.setAttribute(attr, prefix + value);
            }
            
            // Update text content if not attr-only
            if (!el.dataset.customAttrOnly) {
                el.textContent = value;
            }
        });

        // Update page title
        if (config.businessName) {
            const titleEl = document.querySelector('title');
            if (titleEl) {
                const currentTitle = titleEl.textContent;
                // Replace "Travelor" with business name in title
                titleEl.textContent = currentTitle
                    .replace(/Travelor/gi, config.businessName)
                    .replace(/Shared on THEMELOCK\.COM\s*-?\s*/gi, '');
            }
        }

        // Update meta description
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && config.businessName) {
            metaDesc.setAttribute('content', `${config.businessName} - ${config.tagline || 'Tours & Travel Services'}`);
        }

        // Update social links (specifically target footer social icons)
        updateSocialLinks(config);

        // Update Google Maps iframe if URL provided
        updateMaps(config);

        // Update copyright year dynamically
        updateCopyright(config);

        console.log('Content injection complete');
    }

    /**
     * Update social media links
     * @param {Object} config - Configuration object
     */
    function updateSocialLinks(config) {
        if (!config.social) return;

        const socialMapping = {
            'facebook': config.social.facebook,
            'twitter': config.social.twitter,
            'instagram': config.social.instagram,
            'pinterest': config.social.pinterest
        };

        // Find social links by common patterns
        document.querySelectorAll('a[href*="facebook.com"], a[href*="twitter.com"], a[href*="instagram.com"], a[href*="pinterest.com"], a[href*="linkedin.com"]').forEach(link => {
            const href = link.getAttribute('href').toLowerCase();
            
            if (href.includes('facebook') && socialMapping.facebook) {
                link.setAttribute('href', socialMapping.facebook);
            } else if (href.includes('twitter') && socialMapping.twitter) {
                link.setAttribute('href', socialMapping.twitter);
            } else if ((href.includes('instagram') || href.includes('linkedin')) && socialMapping.instagram) {
                // Fix the Instagram/LinkedIn mixup in original template
                link.setAttribute('href', socialMapping.instagram);
            } else if (href.includes('pinterest') && socialMapping.pinterest) {
                link.setAttribute('href', socialMapping.pinterest);
            }
        });
    }

    /**
     * Update Google Maps iframe
     * @param {Object} config - Configuration object
     */
    function updateMaps(config) {
        if (!config.mapsUrl) return;

        const mapIframes = document.querySelectorAll('iframe[src*="google.com/maps"], iframe[src*="maps.google"]');
        mapIframes.forEach(iframe => {
            // Extract src from embed URL if it's a full embed code
            let mapSrc = config.mapsUrl;
            if (mapSrc.includes('src="')) {
                const match = mapSrc.match(/src="([^"]+)"/);
                if (match) {
                    mapSrc = match[1];
                }
            }
            iframe.setAttribute('src', mapSrc);
        });
    }

    /**
     * Update copyright text
     * @param {Object} config - Configuration object
     */
    function updateCopyright(config) {
        const currentYear = new Date().getFullYear();
        const copyrightName = config.businessName; // Use business name for copyright
        
        // Find copyright elements
        document.querySelectorAll('.copyright, .copy-right, [class*="copyright"]').forEach(el => {
            if (copyrightName) {
                el.innerHTML = `Copyright &copy; ${currentYear} ${copyrightName}. All rights reserved.`;
            }
        });

        // Also look for common copyright text patterns
        const copyrightPattern = /Copyright.*?(Archfain|Flowfain|Webflow|Fabrilife)/gi;
        document.querySelectorAll('p, span, div').forEach(el => {
            if (el.children.length === 0 && copyrightPattern.test(el.textContent)) {
                el.innerHTML = `Copyright &copy; ${currentYear} ${copyrightName}. All rights reserved.`;
            }
        });
    }

    /**
     * Live preview - update page content in real-time as user types
     * This creates excitement as they see their website "coming to life"
     */
    function setupLivePreview() {
        // Map input IDs to data-custom field names for new gate form
        const inputMappings = {
            'businessName': 'businessName',
            'tagline': 'tagline',
            'phone': 'phone.primary',
            'email': 'email.primary',
            'address': 'address.full'
        };

        // Listen for input changes
        Object.keys(inputMappings).forEach(inputId => {
            const input = document.getElementById(inputId);
            if (input) {
                input.addEventListener('input', function() {
                    const field = inputMappings[inputId];
                    const value = this.value.trim();
                    
                    if (value) {
                        // Update matching elements on the page (behind the modal)
                        document.querySelectorAll(`[data-custom="${field}"]`).forEach(el => {
                            if (!el.dataset.customAttrOnly) {
                                el.textContent = value;
                            }
                            if (el.dataset.customAttr) {
                                const prefix = el.dataset.customPrefix || '';
                                el.setAttribute(el.dataset.customAttr, prefix + value);
                            }
                        });


                    }
                });
            }
        });
    }


    // Expose function globally for wizard to call
    window.injectCustomContent = injectCustomContent;
    window.setupLivePreview = setupLivePreview;

    // Run injection when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectCustomContent);
    } else {
        injectCustomContent();
    }

    // Setup live preview when wizard appears
    const wizardObserver = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            mutation.addedNodes.forEach((node) => {
                if (node.id === 'setupWizard') {
                    setTimeout(setupLivePreview, 100);
                }
            });
        });
    });

    wizardObserver.observe(document.body, { childList: true });

})();
