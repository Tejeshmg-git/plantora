/* 📌 main.js - Core logic for Plantora */
document.addEventListener('DOMContentLoaded', () => {
    console.log("Plantora Initialized ✨");

    const header = document.querySelector('.header');

    // --- 0. Theme & Language Logic ---
    function initTheme() {
        const theme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', theme);
        updateThemeIcon(theme);
    }

    function toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme');
        const newTheme = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    }

    function updateThemeIcon(theme) {
        const btn = document.getElementById('theme-toggle');
        if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    }

    function initLang() {
        const dir = localStorage.getItem('dir') || 'ltr';
        document.documentElement.setAttribute('dir', dir);
        updateLangIcon(dir);
    }

    function toggleLang() {
        const current = document.documentElement.getAttribute('dir');
        const newDir = current === 'rtl' ? 'ltr' : 'rtl';
        document.documentElement.setAttribute('dir', newDir);
        localStorage.setItem('dir', newDir);
        updateLangIcon(newDir);
    }

    function updateLangIcon(dir) {
        const btn = document.getElementById('lang-toggle');
        if (btn) btn.textContent = dir === 'rtl' ? 'LTR' : 'RTL';
    }

    initTheme();
    initLang();

    const themeBtn = document.getElementById('theme-toggle');
    const langBtn = document.getElementById('lang-toggle');

    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
    if (langBtn) langBtn.addEventListener('click', toggleLang);

    // --- 1. Header Scroll Effect ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 2. Reveal Animations (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in, .product-card, .method-card, .step-item, .testimonial-card, .blog-card, .feature-box');
    animatedElements.forEach(el => observer.observe(el));

    // --- 3. Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.querySelector('.nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            // Visual feedback
            menuToggle.style.transform = nav.classList.contains('active') ? 'rotate(90deg)' : 'rotate(0deg)';
        });

        // Close menu when clicking links (except dropdown triggers)
        const navLinks = nav.querySelectorAll('a:not(.nav-item-dropdown > a)');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('active');
                menuToggle.style.transform = 'rotate(0deg)';
                // Also close any open dropdowns when menu closes
                document.querySelectorAll('.dropdown-content').forEach(d => d.classList.remove('show'));
            });
        });
    }

    // --- 4. Product Gallery (product.html) ---
    const thumbs = document.querySelectorAll('.thumb');
    const mainImg = document.getElementById('main-prod-img');
    if (thumbs.length > 0 && mainImg) {
        thumbs.forEach(thumb => {
            thumb.addEventListener('click', () => {
                mainImg.src = thumb.src;
                // Add fade effect for smoother transition
                mainImg.style.opacity = '0';
                setTimeout(() => {
                    mainImg.style.opacity = '1';
                }, 50);

                thumbs.forEach(t => t.style.borderColor = 'transparent');
                thumb.style.borderColor = 'var(--primary)';
            });
        });
    }

    // --- 5. FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            faqItems.forEach(i => i.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });

    // --- 6. Community Page Features ---
    const copyBtn = document.getElementById('copy-code-btn');
    const referralInput = document.getElementById('referral-code');
    if (copyBtn && referralInput) {
        copyBtn.addEventListener('click', () => {
            referralInput.select();
            document.execCommand('copy');
            copyBtn.textContent = 'Copied! ✅';
            copyBtn.classList.add('btn-secondary');
            setTimeout(() => {
                copyBtn.textContent = 'Copy Code';
                copyBtn.classList.remove('btn-secondary');
            }, 2000);
        });
    }

    // --- 7. Search Dropdown Logic ---
    const searchBtn = document.querySelector('[aria-label="Search"]');
    if (searchBtn) {
        // Create search container if it doesn't exist
        let searchContainer = document.querySelector('.search-box-container');
        if (!searchContainer) {
            searchContainer = document.createElement('div');
            searchContainer.className = 'search-box-container';
            searchContainer.innerHTML = `
                <input type="text" class="search-input" placeholder="Search kits, plants, or guides...">
                <div class="recent-searches">
                    <p style="font-size: 0.75rem; color: #999; margin-bottom: 0.8rem; text-transform: uppercase; letter-spacing: 1px;">Recently Searched</p>
                    <div class="recent-item">Vertical Tower Pro</div>
                    <div class="recent-item">Monsoon Care Guide</div>
                    <div class="recent-item">Basil Nutrient Mix</div>
                </div>
                <div id="search-results" style="margin-top:1.5rem;"></div>
            `;
            searchBtn.parentElement.style.position = 'relative';
            searchBtn.parentElement.appendChild(searchContainer);
        }

        const searchInput = searchContainer.querySelector('.search-input');
        const recentItems = searchContainer.querySelectorAll('.recent-item');

        searchBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            searchContainer.classList.toggle('active');
            if (searchContainer.classList.contains('active')) {
                searchInput.focus();
            }
        });

        searchContainer.addEventListener('click', (e) => e.stopPropagation());

        document.addEventListener('click', () => {
            searchContainer.classList.remove('active');
        });

        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const resultsDiv = document.getElementById('search-results');
            if (query.length > 2) {
                resultsDiv.innerHTML = `<p style="padding:1rem; background:#f9f9f9; border-radius:10px; font-size:0.9rem;">
                    Searching for: <strong>${query}</strong>...
                </p>`;
            } else {
                resultsDiv.innerHTML = '';
            }
        });

        recentItems.forEach(item => {
            item.addEventListener('click', () => {
                searchInput.value = item.textContent;
                searchInput.dispatchEvent(new Event('input'));
            });
        });
    }

    // --- 8. Interactive Feedback for all buttons ---
    const interactiveElements = document.querySelectorAll('.btn, .btn-add-mini, .social-icon, .register-btn');
    interactiveElements.forEach(el => {
        el.addEventListener('click', (e) => {
            // Register button special case
            if (el.classList.contains('register-btn')) {
                el.textContent = 'Registered! ✨';
                el.style.background = '#2E7D32';
                el.disabled = true;
                return;
            }

            // General link prevention logic for demo buttons
            if (el.tagName !== 'A' && !el.closest('a')) {
                // Flash feedback
                el.classList.add('btn-secondary');
                setTimeout(() => el.classList.remove('btn-secondary'), 300);
            }
        });
    });

    // --- 9. Checkout Logic ---
    const allBtns = document.querySelectorAll('.btn');
    const cartCheckoutBtn = Array.from(allBtns).find(btn => btn.textContent.includes('Checkout'));
    if (cartCheckoutBtn) {
        cartCheckoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            cartCheckoutBtn.textContent = 'Processing... ⏳';
            cartCheckoutBtn.style.opacity = '0.7';
            cartCheckoutBtn.style.pointerEvents = 'none';

            setTimeout(() => {
                window.location.href = 'success.html';
            }, 1200);
        });
    }

    // --- 10. Nav Dropdown Logic (Home Menu) ---
    const dropdowns = document.querySelectorAll('.nav-item-dropdown');

    dropdowns.forEach(dropdown => {
        const trigger = dropdown.querySelector('a');
        const content = dropdown.querySelector('.dropdown-content');

        if (trigger && content) {
            let hideTimeout;

            // Mobile: Click to toggle
            trigger.addEventListener('click', (e) => {
                if (window.innerWidth <= 1024) {
                    const isShown = content.classList.contains('show');
                    if (!isShown) {
                        e.preventDefault();
                        e.stopPropagation();
                        // Close others
                        document.querySelectorAll('.dropdown-content').forEach(d => d.classList.remove('show'));
                        content.classList.add('show');
                    }
                    // If it is already shown, let the link proceed to the destination
                }
            });

            // Desktop: Hover support
            dropdown.addEventListener('mouseenter', () => {
                if (window.innerWidth > 1024) {
                    clearTimeout(hideTimeout);
                    content.classList.add('show');
                }
            });

            dropdown.addEventListener('mouseleave', () => {
                if (window.innerWidth > 1024) {
                    hideTimeout = setTimeout(() => {
                        content.classList.remove('show');
                    }, 200); // Small buffer to prevent flickering
                }
            });
        }
    });

    // Close dropdowns when clicking outside (Mobile)
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-item-dropdown')) {
            document.querySelectorAll('.dropdown-content').forEach(d => d.classList.remove('show'));
        }
    });

    // Body scroll lock for mobile menu
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            if (nav.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    }

    // --- 12. Shop & Guide Filtering ---
    const filterButtons = document.querySelectorAll('.tag[data-filter]');
    const items = document.querySelectorAll('.product-card');

    if (filterButtons.length > 0 && items.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const filter = btn.getAttribute('data-filter');

                // Update active button
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter items
                items.forEach(item => {
                    if (filter === 'all') {
                        item.style.display = 'block';
                        item.classList.add('fade-in');
                    } else if (item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                        item.classList.add('fade-in');
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // Shop Page Filter Button (Toggle Sidebar/Drawer)
    const shopFilterBtn = document.getElementById('shop-filter-btn');
    if (shopFilterBtn) {
        shopFilterBtn.addEventListener('click', () => {
            // Simple alert for now or implement categories
            alert("Universal filters coming soon! Use the category tags for quick filtering.");
        });
    }

    // --- 13. Mobile 320px Action Relocation ---
    function relocateActionsForTinyScreens() {
        const navActions = document.querySelector('.nav-actions');
        const nav = document.querySelector('.nav');
        if (!navActions || !nav) return;

        const themeToggle = document.getElementById('theme-toggle');
        const langToggle = document.getElementById('lang-toggle');
        const cartBtn = document.querySelector('a[aria-label="View Cart"]');
        const menuToggle = document.getElementById('menu-toggle');

        if (!themeToggle || !langToggle || !cartBtn || !menuToggle) return;

        const isTiny = window.matchMedia('(max-width: 320px)').matches;

        if (isTiny) {
            // Move into nav if not already there
            let mobileContainer = nav.querySelector('.tiny-mobile-actions');
            if (!mobileContainer) {
                mobileContainer = document.createElement('div');
                mobileContainer.className = 'tiny-mobile-actions';
                mobileContainer.style.display = 'flex';
                mobileContainer.style.justifyContent = 'center';
                mobileContainer.style.gap = '15px';
                mobileContainer.style.marginBottom = '1rem';
                mobileContainer.style.paddingBottom = '1rem';
                mobileContainer.style.borderBottom = '1px solid rgba(150, 150, 150, 0.2)';
                nav.insertBefore(mobileContainer, nav.firstChild);
            }
            if (themeToggle && themeToggle.parentElement !== mobileContainer) mobileContainer.appendChild(themeToggle);
            if (langToggle && langToggle.parentElement !== mobileContainer) mobileContainer.appendChild(langToggle);
            if (cartBtn && cartBtn.parentElement !== mobileContainer) mobileContainer.appendChild(cartBtn);
        } else {
            // Move back to nav-actions exactly
            if (themeToggle && themeToggle.parentElement !== navActions) {
                navActions.insertBefore(themeToggle, navActions.firstElementChild);
            }
            if (langToggle && langToggle.parentElement !== navActions) {
                navActions.insertBefore(langToggle, navActions.children[1]);
            }
            if (cartBtn && cartBtn.parentElement !== navActions) {
                navActions.insertBefore(cartBtn, menuToggle.nextSibling);
            }
        }
    }

    window.addEventListener('resize', relocateActionsForTinyScreens);
    relocateActionsForTinyScreens();
});
