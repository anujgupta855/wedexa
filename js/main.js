/* =========================================================================
   Wedexa Events & Entertainment - Main Interactive Script
   Reads all editable content from js/config.js (SITE_CONFIG).
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
    const { brand, stats, venuePartners, heroSlides, images, team, gallery, services, testimonials, faqs } = SITE_CONFIG;

    // 1. POPULATE BRAND DETAILS & LINKS
    document.getElementById('currentYear').textContent = new Date().getFullYear();

    document.querySelectorAll('[data-brand-name]').forEach(el => el.textContent = brand.name);
    document.querySelectorAll('[data-brand-short]').forEach(el => el.textContent = brand.shortName);
    document.querySelectorAll('[data-brand-subtagline]').forEach(el => el.textContent = brand.subTagline);
    document.querySelectorAll('[data-display-phone]').forEach(el => el.textContent = brand.displayPhone);
    document.querySelectorAll('[data-secondary-phone]').forEach(el => el.textContent = brand.secondaryPhone);
    document.querySelectorAll('[data-instagram-handle]').forEach(el => el.textContent = brand.instagramHandle);
    document.querySelectorAll('[data-brand-email]').forEach(el => el.textContent = brand.email);
    document.querySelectorAll('[data-brand-location]').forEach(el => el.textContent = brand.location);

    document.querySelectorAll('[data-instagram-link]').forEach(el => el.href = brand.instagramUrl);
    document.querySelectorAll('[data-whatsapp-link]').forEach(el => {
        el.href = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent('Hello ' + brand.name + '! I would like to enquire about an upcoming event.')}`;
    });
    document.querySelectorAll('[data-tel-link]').forEach(el => el.href = `tel:+${brand.whatsappNumber}`);
    document.querySelectorAll('[data-tel-secondary-link]').forEach(el => el.href = `tel:+${brand.secondaryPhoneRaw}`);
    document.querySelectorAll('[data-email-link]').forEach(el => el.href = `mailto:${brand.email}`);

    if (images.logo) {
        document.querySelectorAll('[data-brand-logo]').forEach(img => { img.src = images.logo; });
    }

    document.getElementById('aboutExpYears').textContent = brand.experienceYears;
    document.getElementById('aboutExpLabel').textContent = brand.experienceLabel;

    const aboutImg = document.getElementById('aboutMainImg');
    aboutImg.src = images.aboutMain.local;
    aboutImg.loading = 'lazy';
    aboutImg.onerror = () => { aboutImg.onerror = null; aboutImg.src = images.aboutMain.fallback; };

    const ctaImg = document.getElementById('ctaBannerImg');
    ctaImg.src = images.ctaBanner.local;
    ctaImg.loading = 'lazy';
    ctaImg.onerror = () => { ctaImg.onerror = null; ctaImg.src = images.ctaBanner.fallback; };

    // 2. RENDER PROFESSIONAL TEAM SECTION (2 LEADS)
    const teamGroupImg = document.getElementById('teamGroupImg');
    if (teamGroupImg && team && team.groupPhoto) {
        teamGroupImg.src = team.groupPhoto.local;
        teamGroupImg.loading = 'lazy';
        teamGroupImg.onerror = () => { teamGroupImg.onerror = null; teamGroupImg.src = team.groupPhoto.fallback; };
    }

    const teamMembersGrid = document.getElementById('teamMembersGrid');
    if (teamMembersGrid && team && team.members) {
        team.members.forEach(member => {
            const card = document.createElement('div');
            card.className = 'bg-ivory rounded-3xl overflow-hidden border border-gold/30 shadow-sm hover:shadow-xl transition-all duration-300 group';
            card.innerHTML = `
                <div class="h-64 overflow-hidden bg-charcoal relative">
                    <img src="${member.local}" loading="lazy" decoding="async"
                         onerror="this.onerror=null;this.src='${member.fallback}';"
                         alt="${member.name}"
                         class="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500">
                    <div class="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent"></div>
                </div>
                <div class="p-6 text-center">
                    <span class="text-[11px] font-bold uppercase tracking-widest text-gold-dark block mb-1">${member.role}</span>
                    <h3 class="font-serif text-xl font-bold text-maroon mb-2">${member.name}</h3>
                    <p class="text-xs text-charcoal/75 leading-relaxed">${member.bio}</p>
                </div>
            `;
            teamMembersGrid.appendChild(card);
        });
    }

    // 3. HERO SLIDER
    const heroContainer = document.getElementById('heroSlidesContainer');
    const heroDotsContainer = document.getElementById('heroDotsContainer');

    // ... existing code ...
    heroSlides.forEach((slide, idx) => {
        const slideEl = document.createElement('div');
        slideEl.className = `hero-slide ${idx === 0 ? 'active' : ''}`;
        slideEl.innerHTML = `
            <img src="${slide.local}" onerror="this.onerror=null;this.src='${slide.fallback}';" alt="${slide.title}" class="hero-bg w-full h-full object-cover object-center">
            <div class="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/55 to-charcoal/35 sm:bg-gradient-to-r sm:from-charcoal/90 sm:via-maroon-dark/65 sm:to-charcoal/45"></div>
            <div class="absolute inset-0 flex items-end pb-20 sm:pb-0 sm:items-center">
                <div class="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full pt-24 sm:pt-16">
                    <div class="max-w-3xl">
                        <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gold/50 bg-maroon/65 backdrop-blur-md text-gold-light text-[10px] sm:text-sm font-medium tracking-widest uppercase mb-4 sm:mb-5">
                            <i class="fa-solid fa-crown text-gold"></i> ${slide.badge}
                        </span>
                        <h1 class="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4 sm:mb-6">${slide.title}</h1>
                        <p class="text-ivory/85 text-sm sm:text-lg max-w-2xl mb-6 sm:mb-8 leading-relaxed">${slide.subtitle}</p>
                        <div class="flex flex-wrap items-center gap-3 sm:gap-4">
                            <a href="#enquiry" class="btn-gold text-charcoal font-bold text-xs sm:text-sm tracking-widest uppercase px-6 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-xl">${slide.ctaText}</a>
                            <a href="#gallery" class="px-6 sm:px-8 py-3.5 sm:py-4 rounded-full border border-gold/70 text-gold-light hover:bg-gold hover:text-charcoal font-semibold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300 backdrop-blur-sm">Explore Gallery</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        heroContainer.appendChild(slideEl);
// ... existing code ...

        const dot = document.createElement('button');
        dot.className = `hero-dot h-2.5 rounded-full transition-all duration-300 ${idx === 0 ? 'w-9 bg-gold' : 'w-2.5 bg-white/40 hover:bg-gold/80'}`;
        dot.setAttribute('aria-label', `Slide ${idx + 1}`);
        dot.addEventListener('click', () => { showSlide(idx); resetAutoSlide(); });
        heroDotsContainer.appendChild(dot);
    });

    const slideNodes = document.querySelectorAll('.hero-slide');
    const dotNodes = document.querySelectorAll('.hero-dot');
    let currentSlide = 0;
    let slideInterval;

    function showSlide(index) {
        slideNodes.forEach((s, i) => s.classList.toggle('active', i === index));
        dotNodes.forEach((d, i) => {
            d.className = `hero-dot h-2.5 rounded-full transition-all duration-300 ${i === index ? 'w-9 bg-gold' : 'w-2.5 bg-white/40 hover:bg-gold/80'}`;
        });
        currentSlide = index;
    }
    function nextSlide() { showSlide((currentSlide + 1) % slideNodes.length); }
    function prevSlide() { showSlide((currentSlide - 1 + slideNodes.length) % slideNodes.length); }
    function startAutoSlide() { slideInterval = setInterval(nextSlide, 5500); }
    function resetAutoSlide() { clearInterval(slideInterval); startAutoSlide(); }

    document.getElementById('heroNext').addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
    document.getElementById('heroPrev').addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
    startAutoSlide();

    // 4. SERVICES GRID
    const servicesGrid = document.getElementById('servicesGrid');
    services.forEach(srv => {
        const card = document.createElement('div');
        card.className = 'reveal cursor-pointer group bg-ivory rounded-3xl p-7 border border-gold/25 hover:border-gold shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300';
        card.onclick = () => preselectService(srv.name);
        card.innerHTML = `
            <div class="w-14 h-14 rounded-2xl bg-maroon/10 group-hover:bg-maroon text-maroon group-hover:text-gold-light flex items-center justify-center text-2xl mb-5 transition-colors">
                <i class="fa-solid ${srv.icon}"></i>
            </div>
            <h3 class="font-serif text-xl font-bold text-charcoal mb-2.5 group-hover:text-maroon transition-colors">${srv.name}</h3>
            <p class="text-sm text-charcoal/70 leading-relaxed mb-4">${srv.desc}</p>
            <span class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold-dark group-hover:text-maroon">
                Enquire Now <i class="fa-solid fa-arrow-right text-[10px]"></i>
            </span>
        `;
        servicesGrid.appendChild(card);
    });

    // 5. STATS GRID
    const statsGrid = document.getElementById('statsGrid');
    stats.forEach(st => {
        const box = document.createElement('div');
        box.className = 'reveal p-6 rounded-3xl bg-charcoal/40 border border-gold/30 backdrop-blur-sm';
        box.innerHTML = `
            <div class="w-12 h-12 rounded-2xl bg-gold/15 text-gold-light flex items-center justify-center text-xl mx-auto mb-3 border border-gold/30">
                <i class="fa-solid ${st.icon}"></i>
            </div>
            <div class="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-gold-light">
                <span class="counter" data-target="${st.count}">0</span><span>${st.suffix}</span>
            </div>
            <p class="text-xs sm:text-sm uppercase tracking-widest text-ivory/85 mt-2 font-medium">${st.label}</p>
        `;
        statsGrid.appendChild(box);
    });

    // 6. VENUE PARTNERS (GOOGLE MAPS)
    const venuePartnersGrid = document.getElementById('venuePartnersGrid');
    venuePartners.forEach(venue => {
        const link = document.createElement('a');
        link.href = venue.mapUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.title = `Open ${venue.name} on Google Maps`;
        link.className = 'group inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-ivory-dark hover:bg-maroon border border-gold/40 hover:border-gold text-charcoal hover:text-gold-light shadow-sm hover:shadow-lg transition-all duration-300';
        link.innerHTML = `
            <i class="fa-solid fa-location-dot text-maroon group-hover:text-gold-light transition-colors"></i>
            <span class="font-serif font-semibold text-sm sm:text-base">${venue.name}</span>
            <span class="text-[11px] text-charcoal/60 group-hover:text-ivory/80 hidden sm:inline">(${venue.area})</span>
            <i class="fa-solid fa-arrow-up-right-from-square text-[10px] text-gold-dark group-hover:text-gold-light ml-0.5"></i>
        `;
        venuePartnersGrid.appendChild(link);
    });

    // 7. TOP SEARCHED LOCALITIES HUB
    const locationHubs = {
        lucknowAreasList: {
            cityValue: "Lucknow (Gomti Nagar)",
            areas: [
                "Gomti Nagar", "Vibhuti Khand", "Viraj Khand", "Sushant Golf City",
                "Amar Shaheed Path", "Faizabad Road", "Sultanpur Road", "Hazratganj",
                "Indira Nagar", "Aliganj", "Mahanagar", "Vikas Nagar",
                "Kanpur Road", "Ashiyana", "Alambagh", "Sitapur Road",
                "Jankipuram", "Rajajipuram", "Chinhat", "Mohanlalganj"
            ]
        },
        ayodhyaAreasList: {
            cityValue: "Ayodhya (Faizabad)",
            areas: [
                "Ram Path", "Ayodhya Cantt", "Faizabad City", "Civil Lines Ayodhya",
                "Saryu Ghat / Naya Ghat", "Deokali", "Darshan Nagar",
                "Sahadatganj", "Saket Puri", "Faizabad Road Resorts"
            ]
        },
        sitapurAreasList: {
            cityValue: "Sitapur",
            areas: [
                "Civil Lines Sitapur", "Vikas Nagar", "Avas Vikas Colony",
                "Sitapur Road (NH-24)", "Sidhauli", "Biswan",
                "Tareenpur", "Lakhimpur Road", "Adarsh Nagar"
            ]
        }
    };

    Object.entries(locationHubs).forEach(([containerId, data]) => {
        const container = document.getElementById(containerId);
        if (!container) return;
        data.areas.forEach(area => {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'px-3 py-1.5 rounded-full bg-ivory-dark hover:bg-maroon text-charcoal hover:text-gold-light border border-gold/30 text-xs font-medium transition-colors';
            chip.textContent = area;
            chip.addEventListener('click', () => {
                const citySelect = document.getElementById('eventCity');
                const msgInput = document.getElementById('clientMessage');
                if (citySelect) {
                    if (area === 'Sushant Golf City') citySelect.value = 'Lucknow (Sushant Golf City)';
                    else if (['Faizabad Road', 'Amar Shaheed Path', 'Sultanpur Road', 'Chinhat'].includes(area)) citySelect.value = 'Lucknow (Faizabad Road / Shaheed Path)';
                    else if (['Hazratganj', 'Indira Nagar', 'Aliganj', 'Mahanagar', 'Vikas Nagar'].includes(area)) citySelect.value = 'Lucknow (Hazratganj / Indira Nagar / Aliganj)';
                    else if (['Kanpur Road', 'Ashiyana', 'Alambagh', 'Sitapur Road', 'Mohanlalganj', 'Jankipuram', 'Rajajipuram'].includes(area)) citySelect.value = 'Lucknow (Kanpur Road / Sitapur Road / Mohanlalganj)';
                    else citySelect.value = data.cityValue;
                }
                if (msgInput && !msgInput.value.trim()) {
                    msgInput.value = `Looking for wedding/event planning & decor near ${area}.`;
                }
                document.getElementById('enquiry').scrollIntoView({ behavior: 'smooth' });
            });
            container.appendChild(chip);
        });
    });

    // 8. FAQ ACCORDION
    const faqAccordion = document.getElementById('faqAccordion');
    if (faqAccordion) {
        faqs.forEach((item, idx) => {
            const card = document.createElement('div');
            card.className = 'bg-ivory rounded-2xl border border-gold/30 overflow-hidden shadow-sm';
            card.innerHTML = `
                <button type="button" class="faq-toggle w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-serif font-bold text-base sm:text-lg text-maroon hover:bg-maroon/5 transition-colors" aria-expanded="${idx === 0 ? 'true' : 'false'}">
                    <span>${item.q}</span>
                    <i class="fa-solid fa-chevron-down text-gold-dark text-sm transition-transform duration-300 ${idx === 0 ? 'rotate-180' : ''}"></i>
                </button>
                <div class="faq-content px-6 pb-5 text-sm text-charcoal/80 leading-relaxed ${idx === 0 ? '' : 'hidden'}">${item.a}</div>
            `;
            const btn = card.querySelector('.faq-toggle');
            const content = card.querySelector('.faq-content');
            const icon = btn.querySelector('i');
            btn.addEventListener('click', () => {
                const isOpen = !content.classList.contains('hidden');
                content.classList.toggle('hidden', isOpen);
                icon.classList.toggle('rotate-180', !isOpen);
                btn.setAttribute('aria-expanded', String(!isOpen));
            });
            faqAccordion.appendChild(card);
        });
    }

    // 9. GALLERY & LIGHTBOX
    const categoryLabels = {
        mehndi: "Mehndi Decor", sangeet: "Sangeet & Cocktail", haldi: "Haldi Decor",
        afterparty: "After Party", outdoor: "Outdoor Decor", indoor: "Indoor Decor"
    };
    const galleryGrid = document.getElementById('galleryGrid');
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCategory = document.getElementById('lightboxCategory');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxCaption = document.getElementById('lightboxCaption');
    let currentFilteredGallery = [...gallery];
    let currentLightboxIndex = 0;

    function openLightbox(index) {
        const item = currentFilteredGallery[index];
        if (!item) return;
        currentLightboxIndex = index;
        lightboxImg.onerror = () => { lightboxImg.onerror = null; lightboxImg.src = item.fallback; };
        lightboxImg.src = item.local;
        lightboxCategory.textContent = categoryLabels[item.category] || item.category;
        lightboxTitle.textContent = item.title;
        lightboxCaption.textContent = item.caption || '';
        lightboxModal.classList.remove('hidden');
        lightboxModal.classList.add('flex');
    }

// ... existing code ...
    function renderGallery(filter = 'all') {
        galleryGrid.innerHTML = '';
        currentFilteredGallery = filter === 'all' ? gallery : gallery.filter(g => g.category === filter);
        currentFilteredGallery.forEach((item, idx) => {
            const label = categoryLabels[item.category] || item.category;
            const card = document.createElement('div');
            card.className = 'group relative rounded-3xl overflow-hidden shadow-lg border border-gold/25 cursor-pointer h-72 bg-charcoal';
            card.innerHTML = `
                <img src="${item.local}" loading="lazy" decoding="async"
                     onerror="this.onerror=null;this.src='${item.fallback}';"
                     alt="${item.title}"
                     class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                <div class="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"></div>
                <div class="absolute bottom-0 left-0 right-0 p-5 transform translate-y-1 group-hover:translate-y-0 transition-transform">
                    <span class="text-[11px] font-bold uppercase tracking-widest text-gold-light">${label}</span>
                    <h3 class="font-serif text-lg font-bold text-white mt-0.5">${item.title}</h3>
                    ${item.caption ? `<p class="text-xs text-ivory/75 mt-1">${item.caption}</p>` : ''}
                </div>
                <div class="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-charcoal/70 border border-gold/50 text-gold-light flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <i class="fa-solid ${filter === 'all' ? 'fa-images' : 'fa-expand'} text-xs"></i>
                </div>
            `;
            card.addEventListener('click', () => {
                // If viewing "All", clicking a card opens its full category view
                if (filter === 'all') {
                    const targetBtn = document.querySelector(`.gallery-filter-btn[data-filter="${item.category}"]`);
                    if (targetBtn) {
                        targetBtn.click();
                        document.getElementById('galleryFilters').scrollIntoView({ behavior: 'smooth', block: 'center' });
                        return;
                    }
                }
                // Otherwise (already inside category), open full-screen Lightbox
                openLightbox(idx);
            });
            galleryGrid.appendChild(card);
        });
    }
    renderGallery('all');
// ... existing code ...

    document.querySelectorAll('.gallery-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.gallery-filter-btn').forEach(b => {
                b.classList.remove('bg-maroon', 'text-gold-light', 'shadow-md');
                b.classList.add('bg-ivory', 'text-charcoal');
            });
            btn.classList.remove('bg-ivory', 'text-charcoal');
            btn.classList.add('bg-maroon', 'text-gold-light', 'shadow-md');
            renderGallery(btn.dataset.filter);
        });
    });

    document.getElementById('closeLightbox').addEventListener('click', () => {
        lightboxModal.classList.add('hidden');
        lightboxModal.classList.remove('flex');
    });
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            lightboxModal.classList.add('hidden');
            lightboxModal.classList.remove('flex');
        }
    });
    document.addEventListener('keydown', (e) => {
        if (lightboxModal.classList.contains('hidden')) return;
        if (e.key === 'Escape') {
            lightboxModal.classList.add('hidden');
            lightboxModal.classList.remove('flex');
        } else if (e.key === 'ArrowRight') {
            openLightbox((currentLightboxIndex + 1) % currentFilteredGallery.length);
        } else if (e.key === 'ArrowLeft') {
            openLightbox((currentLightboxIndex - 1 + currentFilteredGallery.length) % currentFilteredGallery.length);
        }
    });

    // 10. TESTIMONIALS CAROUSEL
    let currentTestimonial = 0;
    const testimonialContainer = document.getElementById('testimonialContainer');
    const testimonialDots = document.getElementById('testimonialDots');

    function renderTestimonial(idx) {
        const t = testimonials[idx];
        testimonialContainer.innerHTML = `
            <div class="flex items-center justify-center gap-1 text-black mb-5 text-base">
                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
            </div>
            <p class="font-serif italic text-lg sm:text-2xl text-charcoal leading-relaxed mb-6">"${t.text}"</p>
            <div>
                <h4 class="font-serif font-bold text-maroon text-lg">${t.name}</h4>
                <span class="text-xs uppercase tracking-widest text-gold-dark font-semibold">${t.location}</span>
            </div>
        `;
        testimonialDots.innerHTML = testimonials.map((_, i) => `
            <button onclick="goToTestimonial(${i})" aria-label="Review ${i + 1}" class="h-2.5 rounded-full transition-all duration-300 ${i === idx ? 'w-8 bg-maroon' : 'w-2.5 bg-gold/50'}"></button>
        `).join('');
    }
    window.goToTestimonial = (i) => { currentTestimonial = i; renderTestimonial(i); };
    document.getElementById('nextTestimonial').addEventListener('click', () => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        renderTestimonial(currentTestimonial);
    });
    document.getElementById('prevTestimonial').addEventListener('click', () => {
        currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
        renderTestimonial(currentTestimonial);
    });
    renderTestimonial(0);

    // 11. NAVBAR, BACK-TO-TOP & MOBILE DRAWER
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('nav-scrolled', window.scrollY > 50);
        backToTop.classList.toggle('opacity-0', window.scrollY <= 500);
        backToTop.classList.toggle('invisible', window.scrollY <= 500);
    });
    backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileOverlay = document.getElementById('mobileDrawerOverlay');
    function openDrawer() {
        mobileOverlay.classList.remove('hidden');
        setTimeout(() => {
            mobileOverlay.classList.remove('opacity-0');
            mobileDrawer.classList.remove('translate-x-full');
        }, 10);
    }
    function closeDrawer() {
        mobileOverlay.classList.add('opacity-0');
        mobileDrawer.classList.add('translate-x-full');
        setTimeout(() => mobileOverlay.classList.add('hidden'), 300);
    }
    document.getElementById('mobileMenuBtn').addEventListener('click', openDrawer);
    document.getElementById('closeMobileDrawer').addEventListener('click', closeDrawer);
    mobileOverlay.addEventListener('click', closeDrawer);
    document.querySelectorAll('.mobile-nav-link').forEach(l => l.addEventListener('click', closeDrawer));

    // 12. SHOWCASE MODAL
    const showcaseModal = document.getElementById('showcaseModal');
    document.getElementById('openShowcaseBtn').addEventListener('click', () => {
        showcaseModal.classList.remove('hidden');
        showcaseModal.classList.add('flex');
    });
    document.getElementById('closeShowcaseModal').addEventListener('click', () => {
        showcaseModal.classList.add('hidden');
        showcaseModal.classList.remove('flex');
    });
    showcaseModal.addEventListener('click', (e) => {
        if (e.target === showcaseModal) {
            showcaseModal.classList.add('hidden');
            showcaseModal.classList.remove('flex');
        }
    });

    // 13. SCROLL REVEAL & STATS COUNTERS
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    let countersStarted = false;
    const statsSection = document.getElementById('stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !countersStarted) {
                countersStarted = true;
                document.querySelectorAll('.counter').forEach(counter => {
                    const target = +counter.dataset.target;
                    const increment = Math.max(1, target / 75);
                    let current = 0;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            counter.textContent = target.toLocaleString();
                            clearInterval(timer);
                        } else {
                            counter.textContent = Math.floor(current).toLocaleString();
                        }
                    }, 20);
                });
            }
        }, { threshold: 0.2 });
        statsObserver.observe(statsSection);
    }

    // 14. ENQUIRY FORM & WHATSAPP INTEGRATION
    const enquiryForm = document.getElementById('enquiryForm');
    const formError = document.getElementById('formError');
    const confirmationModal = document.getElementById('confirmationModal');

    enquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('clientName').value.trim();
        const phone = document.getElementById('clientPhone').value.trim();
        const email = document.getElementById('clientEmail').value.trim();
        const eventType = document.getElementById('eventType').value;
        const eventDate = document.getElementById('eventDate').value;
        const eventCity = document.getElementById('eventCity').value;
        const guests = document.getElementById('guestCount').value.trim();
        const message = document.getElementById('clientMessage').value.trim();

        if (!name || !phone || !eventType || !eventDate || !eventCity || !guests) {
            formError.classList.remove('hidden');
            return;
        }
        formError.classList.add('hidden');
        document.getElementById('confirmName').textContent = name;

        const waText = `Hello ${brand.name}!%0A%0A` +
            `*New Event Enquiry*%0A` +
            `• *Name:* ${encodeURIComponent(name)}%0A` +
            `• *Phone:* ${encodeURIComponent(phone)}%0A` +
            (email ? `• *Email:* ${encodeURIComponent(email)}%0A` : '') +
            `• *Event Type:* ${encodeURIComponent(eventType)}%0A` +
            `• *Event City:* ${encodeURIComponent(eventCity)}%0A` +
            `• *Event Date:* ${encodeURIComponent(eventDate)}%0A` +
            `• *Estimated Guests:* ${encodeURIComponent(guests)}%0A` +
            (message ? `• *Message:* ${encodeURIComponent(message)}` : '');
        document.getElementById('whatsappConfirmBtn').href = `https://wa.me/${brand.whatsappNumber}?text=${waText}`;

        confirmationModal.classList.remove('hidden');
        confirmationModal.classList.add('flex');
        enquiryForm.reset();
    });

    function closeConfirm() {
        confirmationModal.classList.add('hidden');
        confirmationModal.classList.remove('flex');
    }
    document.getElementById('closeConfirmation').addEventListener('click', closeConfirm);
    document.getElementById('doneConfirmBtn').addEventListener('click', closeConfirm);
    confirmationModal.addEventListener('click', (e) => { if (e.target === confirmationModal) closeConfirm(); });
});

function preselectService(serviceName) {
    const select = document.getElementById('eventType');
    if (select) select.value = serviceName;
    const section = document.getElementById('enquiry');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
}
