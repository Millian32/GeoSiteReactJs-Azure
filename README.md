# GeoSite - Bruns Headering Inc.

The company website: a React app hosted on Azure Static Web Apps. It replaces the ASP.NET MVC
version, which is kept in [Millian32/GeoSite](https://github.com/Millian32/GeoSite).

## Run it locally

Requires Node.js 24.

```sh
npm install
npm run dev      # http://localhost:5173
npm test
npm run build    # output in dist
```

## Editing content

| To change | Edit |
| --- | --- |
| Project lists | `src/data/jobs.js` |
| Page text | `src/pages/` |
| Photos | Add or remove files in `public/Images/Pictures/<gallery>/` |
| A new gallery | Add a folder of photos and an entry in `src/data/galleries.js` |

File names are case-sensitive on Azure. Resize photos before adding them (the existing ones are
about 300x225); the Free plan limits the site to 250 MB.

## Deploying to Azure

One-time setup:

1. In the [Azure portal](https://portal.azure.com), create a **Static Web App**. Choose the **Free**
   plan and, for deployment source, **Other** (this repository already has the workflow).
2. On the new resource, choose **Manage deployment token** and copy the token.
3. In GitHub, go to **Settings > Secrets and variables > Actions** and add a repository secret named
   `AZURE_STATIC_WEB_APPS_API_TOKEN` with that value.
4. Push to `main`, or run **Deploy website** from the **Actions** tab.

After that, every push to `main` publishes the site, and pull requests get a temporary preview URL.

## Moving the domain

1. Check the site on its `*.azurestaticapps.net` address first.
2. In the Static Web App, open **Custom domains** and add both `www.yourdomain` and `yourdomain`,
   following the DNS instructions shown. The root domain needs a DNS provider that supports
   ALIAS/ANAME records or TXT validation with an A record. Azure DNS is one option, for a small
   monthly charge.
3. If the current hosting company also handles your DNS or email, copy those records (especially
   `MX`) to the new DNS provider before cancelling.

Free plan limits: 100 GB bandwidth per month, two custom domains, no uptime SLA. See
[Azure's plan comparison](https://learn.microsoft.com/azure/static-web-apps/plans).
