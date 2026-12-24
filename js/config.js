/* =========================================================================
   WEDEXA EVENTS - CENTRALIZED CONFIGURATION (YAHAN SE SAB EDIT KAREIN)
   =========================================================================
   Photos change karne ke liye apni photos `images/` folder me same naam se
   daal dein. Jab tak local photo nahi hogi, backup photo dikhti rahegi.
   ========================================================================= */

const SITE_CONFIG = {
    // 1. Brand, Contact & Instagram Details
    brand: {
        name: "Wedexa Events & Entertainment",
        shortName: "Wedexa Events",
        tagline: "Much More Than You Expect",
        subTagline: "MUCH MORE THAN YOU EXPECT",
        displayPhone: "+91 99199 11992",
        secondaryPhone: "+91 82995 18001",
        secondaryPhoneRaw: "918299518001",
        whatsappNumber: "919919911992",
        instagramHandle: "@wedexaevents",
        instagramUrl: "https://www.instagram.com/wedexaevents/",
        email: "wedexaeventsandentertainment@gmail.com",
        location: "Lucknow, Sitapur, Kanpur, Ayodhya & Gorakhpur, UP",
        cities: ["Lucknow", "Sitapur", "Kanpur", "Ayodhya", "Gorakhpur"],
        experienceYears: "5+",
        experienceLabel: "Years of Venue Decor Expertise"
    },

    // 2. Brand Logo, About Section & CTA Banner Photos
    images: {
        logo: "images/logo.jpg",
        aboutMain: {
            local: "images/about.jpg",
            fallback: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=85"
        },
        ctaBanner: {
            local: "images/cta-banner.jpg",
            fallback: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1920&q=80"
        }
    },

    // 3. Professional Team (2 Leads)
    team: {
        groupPhoto: {
            local: "images/team-group.jpg",
            fallback: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85"
        },
        members: [
            {
                name: "Co-Founder & Creative Lead",
                role: "Decor, Lighting & Concept Head",
                bio: "Leading wedding vision, customized themes, intelligent lighting, and floral designs across Lucknow, Ayodhya & Sitapur.",
                local: "images/team-1.jpg",
                fallback: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80"
            },
            {
                name: "Co-Founder & Operations Lead",
                role: "Venue Selection & Execution Head",
                bio: "Overseeing venue partnerships, vendor coordination, on-site production, and seamless hospitality from Haldi to Reception.",
                local: "images/team-2.jpg",
                fallback: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80"
            }
        ]
    },

    // 4. Stats Counters
    stats: [
        { count: 600, suffix: "+", label: "Events Executed", icon: "fa-calendar-check" },
        { count: 500, suffix: "+", label: "Happy Families", icon: "fa-heart" },
        { count: 120, suffix: "+", label: "Custom Decor Themes", icon: "fa-wand-magic-sparkles" },
        { count: 5,   suffix: "+", label: "Years of Decor Expertise", icon: "fa-award" }
    ],

    // 5. Partnered Venues (Click opens Google Maps)
    venuePartners: [
        {
            name: "IIDM Eco Center",
            area: "Gomti Nagar, Lucknow",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=IIDM+Eco+Center+Lucknow&query_place_id=ChIJU5amvSLjmzkRCZveCGAx274"
        },
        {
            name: "Hyatt Regency",
            area: "Vibhuti Khand, Lucknow",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Hyatt+Regency+Lucknow&query_place_id=ChIJPxcLHb_imzkRI46fZEnqx88"
        },
        {
            name: "Jashn Wellness Resort",
            area: "Lucknow",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Jashn+Wellness+Resort+Lucknow&query_place_id=ChIJu0ClNlipnjkRkoyQiGJ37Vg"
        },
        {
            name: "Hilton Garden Inn",
            area: "Vibhuti Khand, Lucknow",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Hilton+Garden+Inn+Lucknow&query_place_id=ChIJzQ338b_imzkRijGXF0hg3L8"
        },
        {
            name: "Comfort Vista Hotel",
            area: "Sushant Golf City / Ansal API, Lucknow",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=Comfort+Hotel+Vista+Lucknow&query_place_id=ChIJRWeY6l7jmzkRmvcvQCX3CBQ"
        },
        {
            name: "TPR Hotel",
            area: "Gomti Nagar, Lucknow",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=The+Peepal's+Retreat+TPR+Lucknow&query_place_id=ChIJI8n1SwDjmzkRqDN_KXI4eQg"
        },
        {
            name: "The Grand Banquet & Lawn",
            area: "Mohanlalganj, Lucknow",
            mapUrl: "https://www.google.com/maps/search/?api=1&query=The+Grand+Lucknow+Mohanlalganj&query_place_id=ChIJk7NsFgDvmzkRr_UlFQIhrfA"
        }
    ],

    // 6. Hero Slider Slides
    heroSlides: [
        {
            local: "images/hero-1.jpg",
            fallback: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1920&q=85",
            badge: "Best Event Planner in Lucknow & Sitapur",
            title: "Exquisite Wedding Décor & Event Planners",
            subtitle: "Over 5 years of expertise creating breathtaking ambiances with intelligent lighting, innovative themes, and bespoke floral designs across Lucknow (Gomti Nagar & Golf City), Sitapur, Kanpur, Ayodhya & Gorakhpur.",
            ctaText: "Book Your Date"
        },
        {
            local: "images/hero-2.jpg",
            fallback: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=85",
            badge: "Best Wedding Venues in Gomti Nagar & Golf City",
            title: "Pre-Wedding, Sangeet & Royal Stage Decor",
            subtitle: "From vibrant Haldi & Mehndi carnivals to grand Sangeet performance stages and chandelier-lit receptions at Lucknow's finest venues, every detail is crafted to perfection.",
            ctaText: "Plan With Us"
        },
        {
            local: "images/hero-3.jpg",
            fallback: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1920&q=85",
            badge: "Much More Than You Expect",
            title: "Customized Themes & Seamless Execution",
            subtitle: "Venue selection, customized decor, birthday parties, college fests, and corporate galas executed by our dedicated professional team across UP.",
            ctaText: "Get Free Quote"
        }
    ],

    // 7. Portfolio Gallery Items (Main 8 Cover Photos + Extra Real Photos starting from -2)
    gallery: [
        { local: "images/gallery-1.jpg", fallback: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=80", title: "Colorful Boho Mehndi Canopy", category: "mehndi", caption: "Pre-Wedding • Vibrant Drapes & Seating" },
        { local: "images/gallery-2.jpg", fallback: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80", title: "Starlit Sangeet Performance Stage", category: "sangeet", caption: "Sangeet & Cocktail • Intelligent Lighting" },
        { local: "images/gallery-3.jpg", fallback: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80", title: "Marigold & Floral Haldi Lounge", category: "haldi", caption: "Haldi Event • Traditional Yellow & Floral Setup" },
        { local: "images/gallery-4.jpg", fallback: "https://images.unsplash.com/photo-1478146059778-26028b07395a?auto=format&fit=crop&w=900&q=80", title: "Themed After Party & Lounge", category: "afterparty", caption: "After Party • Neon Props & Cocktail Ambience" },
        { local: "images/gallery-5.jpg", fallback: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80", title: "Grand Outdoor Lawn & Fairy Lights", category: "outdoor", caption: "Outdoor Wedding • Star Lights & Floral Arches" },
        { local: "images/gallery-6.jpg", fallback: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80", title: "Royal Indoor Ballroom Stage", category: "indoor", caption: "Indoor Decor • Crystal Chandeliers & Floral Wall" },
        { local: "images/gallery-7.jpg", fallback: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80", title: "Pastel Outdoor Wedding Seating", category: "outdoor", caption: "Outdoor Decor • Peach & Ivory Canopy Setup" },
        { local: "images/gallery-8.jpg", fallback: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=80", title: "White Floral Engagement Backdrop", category: "indoor", caption: "Indoor Decor • Custom Monogram & Florals" },

        // Extra Haldi Photos: haldi-2.jpg to haldi-16.jpg (15 photos)
        ...Array.from({ length: 15 }, (_, i) => ({
            local: `images/haldi-${i + 2}.jpg`,
            fallback: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
            title: `Haldi Decor Setup ${i + 2}`,
            category: "haldi",
            caption: "Haldi Event • Real Wedexa Decor"
        })),

        // Extra Mehndi Photos: mehndi-2.jpg to mehndi-11.jpg (10 photos)
        ...Array.from({ length: 10 }, (_, i) => ({
            local: `images/mehndi-${i + 2}.jpg`,
            fallback: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=80",
            title: `Mehndi Decor Setup ${i + 2}`,
            category: "mehndi",
            caption: "Mehndi Event • Real Wedexa Decor"
        })),

        // Extra Sangeet Photos: sangeet-2.jpg to sangeet-15.jpg (14 photos)
        ...Array.from({ length: 14 }, (_, i) => ({
            local: `images/sangeet-${i + 2}.jpg`,
            fallback: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
            title: `Sangeet & Cocktail ${i + 2}`,
            category: "sangeet",
            caption: "Sangeet Night • Real Wedexa Decor"
        })),

        // Extra Day Wedding (Outdoor) Photos: daywedding-2.jpg to daywedding-14.jpg (13 photos)
        ...Array.from({ length: 13 }, (_, i) => ({
            local: `images/daywedding-${i + 2}.jpg`,
            fallback: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
            title: `Day Wedding Decor ${i + 2}`,
            category: "outdoor",
            caption: "Outdoor Day Wedding • Real Wedexa Decor"
        })),

        // Extra Night Wedding (Indoor) Photos: nightwedding-2.jpg to nightwedding-22.jpg (21 photos)
        ...Array.from({ length: 21 }, (_, i) => ({
            local: `images/nightwedding-${i + 2}.jpg`,
            fallback: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80",
            title: `Night Wedding Decor ${i + 2}`,
            category: "indoor",
            caption: "Royal Night Wedding • Real Wedexa Decor"
        }))
    ],

    // 8. Services List (From Wedexa PDF)
    services: [
        { name: "Wedding Decoration", icon: "fa-heart", desc: "Exquisite indoor & outdoor wedding setups with floral artistry and intelligent lighting." },
        { name: "Themes & Decor", icon: "fa-palette", desc: "Innovative pre-wedding & wedding themes for Mehndi, Haldi, Sangeet, and After Parties." },
        { name: "Venue Selection", icon: "fa-building-columns", desc: "Handpicked luxury hotels, resorts, banquets & lawns tailored to your guest list and budget." },
        { name: "Customized Decor", icon: "fa-wand-magic-sparkles", desc: "Bespoke floral walls, couple monograms, and personalized stage designs built to your vision." },
        { name: "Birthday Party Decor", icon: "fa-cake-candles", desc: "Stylish themed birthday setups, balloon & floral backdrops, and lighting for all ages." },
        { name: "College Events", icon: "fa-graduation-cap", desc: "High-energy college fests, annual nights, stage production, sound, and concert lighting." },
        { name: "Corporate Events", icon: "fa-briefcase", desc: "Conferences, product launches, award nights, and seamless annual corporate galas." },
        { name: "Events & Entertainments", icon: "fa-music", desc: "Complete entertainment curation—live bands, DJs, choreography stages, and cold pyros." }
    ],

    // 9. Client Reviews
    testimonials: [
        {
            name: "Aditi & Harshvardhan Singh",
            location: "Royal Wedding, Gomti Nagar, Lucknow",
            text: "Wedexa Events & Entertainment is truly the best event planner in Lucknow! Our Gomti Nagar wedding stage decor and floral lighting left every single guest mesmerized."
        },
        {
            name: "Neha & Prakhar Agarwal",
            location: "Grand Wedding, Sitapur",
            text: "Finding the best event planner in Sitapur felt effortless once we met the Wedexa team. Our Haldi carnival, marigold canopies, and seamless management were unmatched."
        },
        {
            name: "Shubham & Ananya Pandey",
            location: "Luxury Reception, Sushant Golf City, Lucknow",
            text: "They helped us finalize one of the best wedding venues in Golf City and transformed the entire banquet with crystal chandeliers and pastel floral decor."
        },
        {
            name: "Rishabh & Kriti Srivastava",
            location: "Heritage Wedding, Ayodhya & Gorakhpur",
            text: "We booked Wedexa Events for our family celebration. Their intelligent lighting, traditional mandap, and warm hospitality exceeded all our expectations."
        }
    ],

    // 10. SEO FAQ Items
    faqs: [
        {
            q: "Which are the best wedding venues in Lucknow, Gomti Nagar & Sushant Golf City?",
            a: "Top wedding venues in Lucknow include Hyatt Regency & Hilton Garden Inn (Vibhuti Khand, Gomti Nagar), IIDM Eco Center & TPR Hotel (Gomti Nagar), Comfort Vista Hotel (Sushant Golf City), Jashn Wellness Resort, and The Grand Banquet & Lawn (Mohanlalganj). We handle venue selection and luxury decor at all of them."
        },
        {
            q: "Which areas in Lucknow does Wedexa Events cover for wedding planning & decor?",
            a: "We execute weddings and events across all major Lucknow corridors: Gomti Nagar, Vibhuti Khand, Sushant Golf City, Amar Shaheed Path, Faizabad Road, Sultanpur Road, Hazratganj, Indira Nagar, Aliganj, Mahanagar, Vikas Nagar, Kanpur Road (Alambagh & Ashiyana), Sitapur Road, Jankipuram, Chinhat, and Mohanlalganj."
        },
        {
            q: "Do you offer destination wedding planning & decor in Ayodhya (Faizabad)?",
            a: "Yes! We are a full-service destination wedding planner and decorator in Ayodhya & Faizabad—covering Ram Path, Civil Lines, Ayodhya Cantt, Saryu Ghat resorts, Deokali, and Faizabad Road lawns with royal mandaps, lighting, and hospitality."
        },
        {
            q: "Are you available as an event & wedding planner in Sitapur?",
            a: "Absolutely. We are one of the most trusted event and wedding planners in Sitapur, serving Civil Lines, Vikas Nagar, Avas Vikas Colony, Sitapur Road, Sidhauli, and Biswan for weddings, Haldi-Mehndi-Sangeet, birthdays, and corporate events."
        },
        {
            q: "How do I get a quote or book Wedexa Events & Entertainment?",
            a: "Simply fill out our Quick Celebration Enquiry form below to send your event date, city, and guest count straight to our WhatsApp (+91 99199 11992), or call us directly at +91 99199 11992 / +91 82995 18001."
        }
    ]
};