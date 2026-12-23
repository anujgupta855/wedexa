# Wedexa Events & Entertainment — Production Website

## Folder Structure
```text
wedexa-events-website/
├── index.html          # Main HTML + Local SEO (Lucknow, Ayodhya, Sitapur)
├── robots.txt          # Search Engine Crawling Rules
├── sitemap.xml         # Google Search Console XML Sitemap
├── css/
│   └── style.css       # Minimal Black & White Luxury Styles
├── js/
│   ├── config.js       # EDIT HERE: Photos, Team, Venues, Stats, Reviews, FAQs
│   └── main.js         # Interactive Sliders, Lightbox & WhatsApp Enquiry Logic
└── images/
    └── PHOTO_LIST.txt  # Drop your logo.jpg & real event photos here
```

## How to Edit Easily
1. **Change Text, Team Names, Phone Numbers, Stats, Venues or Reviews:** Edit `js/config.js` only.
2. **Change Photos & Logo:** Place your photos inside `images/` using the names in `images/PHOTO_LIST.txt`.
3. **Change Styles:** Edit `css/style.css`.

## Deploy to Netlify
- Drag and drop the entire `wedexa-events-website` folder (or `wedexa-events-website.zip`) onto Netlify Drop!
- Once connected to your custom domain, submit `https://yourdomain.com/sitemap.xml` in Google Search Console.
