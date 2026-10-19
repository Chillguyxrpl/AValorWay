# A Valor Way — Website Prototype

Production-ready, accessible, mobile-responsive single-page landing site for **A Valor Way (Recovery Homes)** in Ramsey County, Minnesota.

## 📁 Project Structure

```
a-valor-way/
├── assets/
│   ├── logo.jpg       # Brand emblem featuring A Valor Way / Recovery Homes
│   └── app.js         # Interactive form handling, modals, navigation & accessibility
├── index.html         # Complete responsive single-page application
└── README.md          # Setup and deployment instructions
```

## 🚀 Running Locally

The local preview server is already running for you at:
**[http://localhost:8080](http://localhost:8080)**

You can also simply double-click `index.html` to open it in any modern browser.

---

## 📬 Connecting Live Form Submissions to `imani.hcbs@gmail.com`

Currently, form submissions validate inputs, log inquiries to browser storage, and display a user confirmation toast. When ready to receive submissions directly by email:

### Option A: Free Formspree Setup (Recommended — 2 minutes)
1. Go to [https://formspree.io](https://formspree.io) and register with `imani.hcbs@gmail.com`.
2. Click **Create Form** and name it `A Valor Way Inquiries`.
3. Copy your unique Formspree URL (e.g., `https://formspree.io/f/xyzabced`).
4. In `index.html`, update line 400:
   ```html
   <form id="contact-form" action="https://formspree.io/f/YOUR_ENDPOINT" method="POST">
   ```
5. Every time someone submits the form, an email will arrive directly in `imani.hcbs@gmail.com`.

### Option B: Free Web3Forms Setup
1. Enter `imani.hcbs@gmail.com` at [https://web3forms.com](https://web3forms.com) to generate an Access Key.
2. Add the hidden input to `index.html`:
   ```html
   <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE">
   ```

---

## 🌐 Free Custom Domain Hosting

When your sister purchases her domain (e.g. `avalorway.org` or `avalorway.com`), you can host this site for **$0/month forever** with automated SSL on:
- **Cloudflare Pages** (Fastest global CDN, free SSL)
- **Netlify** (Drag-and-drop folder upload, free SSL)
- **GitHub Pages** (Free repository hosting)
- **Vercel**
