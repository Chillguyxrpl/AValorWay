# A Valor Way — Website

Production-ready, accessible, mobile-responsive single-page website for **A Valor Way Recovery Homes, LLC** in Ramsey County, Minnesota.

- **Live Domain:** [https://avalorway.net](https://avalorway.net)
- **Repository:** [https://github.com/Chillguyxrpl/AValorWay](https://github.com/Chillguyxrpl/AValorWay)
- **Hosting:** GitHub Pages (with GoDaddy DNS)

## Project Structure

```
a-valor-way/
├── assets/
│   ├── app.js             # Modals, alias-routed FormSubmit AJAX, mobile nav & accessibility
│   ├── imani-dyrdahl.jpg  # Founder portrait
│   └── logo.jpg           # Brand emblem featuring A Valor Way / Recovery Homes
├── .nojekyll              # Disables Jekyll processing on GitHub Pages
├── CNAME                  # Custom domain binding (avalorway.net)
├── index.html             # Complete responsive single-page website
├── robots.txt             # Search engine crawl rules & sitemap reference
├── sitemap.xml            # XML sitemap for avalorway.net
└── README.md              # Documentation & launch instructions
```

## Email Alias Routing

The **Contact Us** pop-up modal routes submissions directly to the appropriate `@avalorway.net` inbox based on the selected dropdown option:

| Dropdown Option | Routes To |
| :--- | :--- |
| General Questions | `info@avalorway.net` |
| Housing Inquiries & Updates | `inquiries@avalorway.net` |
| Partnership Opportunities | `partnerships@avalorway.net` |
| Referrals | `referrals@avalorway.net` |

The **Get Project Updates** pop-up modal routes signups directly to `inquiries@avalorway.net`.

## One-Time FormSubmit Activation

Both pop-up modals submit via [FormSubmit](https://formsubmit.co) (`https://formsubmit.co/ajax/<alias>`), with an automatic `mailto:` fallback if delivery fails.

Once `https://avalorway.net` is live:
1. Open the **Contact Us** pop-up on `https://avalorway.net` and send **1 test message** for each of the 4 dropdown options (`General Questions`, `Housing Inquiries & Updates`, `Partnership Opportunities`, `Referrals`).
2. Open each inbox (`info@avalorway.net`, `inquiries@avalorway.net`, `partnerships@avalorway.net`, `referrals@avalorway.net`) and click the **"Activate Form"** confirmation link sent by FormSubmit.
3. After activation, all future form submissions will deliver directly to the matching alias inbox (including `inquiries@avalorway.net` for the Project Updates modal).

## GoDaddy DNS + GitHub Pages Setup

### 1. GoDaddy DNS Records (for `avalorway.net`)
Keep any existing **MX** and **TXT** records intact so your `@avalorway.net` email continues working normally.

Add/update these web records:

| Type | Name | Value | TTL |
| :--- | :--- | :--- | :--- |
| `A` | `@` | `185.199.108.153` | Default / 1 Hour |
| `A` | `@` | `185.199.109.153` | Default / 1 Hour |
| `A` | `@` | `185.199.110.153` | Default / 1 Hour |
| `A` | `@` | `185.199.111.153` | Default / 1 Hour |
| `CNAME` | `www` | `chillguyxrpl.github.io` | Default / 1 Hour |

### 2. GitHub Pages Settings
1. Go to `https://github.com/Chillguyxrpl/AValorWay/settings/pages`.
2. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Confirm **Custom domain** shows `avalorway.net` (loaded from the `CNAME` file).
5. Once the DNS check passes (typically 10–60 minutes), check **Enforce HTTPS**.
