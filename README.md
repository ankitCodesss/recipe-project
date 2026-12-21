# RecipeFinder

A responsive recipe collection built with React and Vite.

## Run locally

Install dependencies with npm install, then run npm run dev.

## Edit recipes

The 15 local recipe drafts are in src/data/recipes.js. Review and test them before publishing. Photos are illustrative and may differ from the recipes. Confirm image rights and replace photos as needed.

## Contact

Set VITE_CONTACT_EMAIL in a local .env file to your actual contact email, then rebuild. Without it the contact page shows a placeholder message.

## Publishing

Run npm run build to create dist. Configure your host to serve index.html for app routes. Review the privacy page against your actual hosting, advertising and analytics services before going live.

## Checks

Run npm run lint and npm run build.

## Search visibility

The production build generates readable HTML and recipe structured data for each local recipe. Set the SITE_URL environment variable to your published website origin when building to also generate a sitemap and canonical links. Host the contents of dist and enable SPA fallback for other routes. Submit the sitemap in Google Search Console after verifying your domain. Search rankings and approval for ads are not guaranteed.

## AdSense preparation

After creating your AdSense account, set the Vercel build environment variable ADSENSE_PUBLISHER_ID to your own publisher ID (pub- followed by 16 digits). Redeploy. The build adds Google's verification meta tag and ads.txt to the homepage and recipe pages as appropriate. Check the homepage source and /ads.txt, then request a review in AdSense Sites. No ad scripts run in this version.

Before enabling ads, update the privacy notice to describe the actual services and configure any consent messaging required for your visitors. After approval, use the AdSense account's provided code to enable ads. Approval is up to Google.
