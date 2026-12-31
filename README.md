# A Valor Way — Website

Production-ready, accessible, mobile-responsive single-page website for **A Valor Way Recovery Homes, LLC** in Ramsey County, Minnesota.

- **Live Domain:** [https://avalorway.net](https://avalorway.net)
- **Repository:** [https://github.com/Chillguyxrpl/AValorWay](https://github.com/Chillguyxrpl/AValorWay)
- **Hosting:** GitHub Pages (with GoDaddy DNS)

## Project Structure

```
a-valor-way/
├── assets/
│   ├── app.js             # Modals, alias-routed mailto: composer, mobile nav & accessibility
│   ├── imani-dyrdahl.jpg  # Founder portrait
│   └── logo.jpg           # Brand emblem featuring A Valor Way / Recovery Homes
├── .nojekyll              # Disables Jekyll processing on GitHub Pages
├── CNAME                  # Custom domain binding (avalorway.net)
├── index.html             # Complete responsive single-page website
├── robots.txt             # Search engine crawl rules & sitemap reference
├── sitemap.xml            # XML sitemap for avalorway.net
└── README.md              # Documentation & launch instructions
```

## Email Alias Routing (`mailto:`)

Both pop-up modals open the visitor's default email app with a **pre-filled draft** addressed to the matching `@avalorway.net` alias — **unlimited uses**, no monthly caps, and no third-party form service required.

| Dropdown Option | Routes To |
| :--- | :--- |
| General Questions | `info@avalorway.net` |
| Housing Inquiries & Updates | `inquiries@avalorway.net` |
| Partnership Opportunities | `partnerships@avalorway.net` |
| Referrals | `referrals@avalorway.net` |

The **Get Project Updates** pop-up modal opens a pre-filled signup email addressed to `inquiries@avalorway.net`.

## GoDaddy DNS + GitHub Pages Setup

### 1. GoDaddy DNS Records (for `avalorway.net`)
Keep any existing **MX**, **TXT**, **SRV**, and Microsoft 365 email records intact so your `@avalorway.net` email continues working normally.

| Type | Name | Value | TTL |
| :--- | :--- | :--- | :--- |
| `A` | `@` | `185.199.108.153` | 1 Hour |
| `A` | `@` | `185.199.109.153` | 1 Hour |
| `A` | `@` | `185.199.110.153` | 1 Hour |
| `A` | `@` | `185.199.111.153` | 1 Hour |
| `CNAME` | `www` | `chillguyxrpl.github.io` | 1 Hour |

### 2. GitHub Pages Settings
1. Go to `https://github.com/Chillguyxrpl/AValorWay/settings/pages`.
2. Under **Build and deployment** → **Source**, choose **Deploy from a branch**.
3. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Confirm **Custom domain** shows `avalorway.net` (loaded from the `CNAME` file).
5. Check **Enforce HTTPS** so all traffic redirects to `https://avalorway.net`.
