# OYO Business CEO — Full PWA
Version 1.1.0 | OYO Technologies

This is the full, clean-install application, not the demonstration. It starts with one empty business profile. There are no sample customers, invoices or financial records and no demo limits. The interface uses the OYO gold, black and deep-purple theme, with Georgia headings and system sans-serif body text.

## Deploy on GitHub Pages
1. Extract the ZIP. Create a GitHub repository (for example, `oyo-business-ceo`).
2. Upload all the **extracted files**, including `.nojekyll`, directly into the repository's root. Do not upload just the ZIP or put the files inside an extra folder. Commit the changes.
3. In the repository, open **Settings → Pages**, select **Deploy from a branch**, choose your publishing branch (usually `main`) and `/ (root)`, then save.
4. Once GitHub reports a successful deployment, open the HTTPS address shown in Pages. Use that actual address as your full-app link. Verify that the dashboard and forms open.
5. For iPhone/iPad, open the HTTPS link in Safari, use Share → Add to Home Screen. In supported desktop or Android browsers, use the install control or browser's app-install menu. Load the app successfully online before using it offline. Do not rely on opening index.html directly from a ZIP or the Files app for offline installation.

The assets, manifest, app ID, installation scope and service worker use relative URLs, so the app supports a GitHub Pages project subdirectory. Keep the files together. For updates, replace the files and increment the service worker cache version so the new shell is installed together.

## First setup
- Open Manage Workspace and name your first business, choose Physical business, Digital business, or Both (physical & digital), and set its currency.
- Add additional businesses using **Add business**. Use the active-business selector and grouped business dropdown in new-record forms. In Manage Workspace, use View by business type to filter between Physical, Digital, Both, or All business types. Earlier “Online business” backups automatically become Digital business.
- Each business keeps separate leads, notes, calendar, finances, invoices, inventory and other records. The full-workspace backup includes every business.

## Included
Overview; calendar; tasks and priorities; business notes; leads/CRM with profile links, notes, interaction history and follow-ups; customers and contacts; invoices and recorded payments; projects and jobs; products and services with stock tracking; marketing planner; income and expenses; goals; reports; and workspace management.

## Data and limitations
Records are stored in browser-local storage, not a cloud account. It is not encrypted or synchronized between devices. Storage can be removed by the browser, operating system or user; make regular JSON backups using Manage Workspace. If persistent storage is blocked, the app warns that changes are session-only. Download a backup before closing the tab. Restore a backup only from a trusted source; workspace backups contain potentially sensitive information. Moving to a different host, browser or device requires exporting and importing a backup. Backups are downloadable files, not automatic cloud sync.
The application records financial transactions and invoice payments; it does not connect to banks, process payments, provide tax advice, or enforce customer licensing. There is no account login or backend. GitHub Pages serves public files; do not embed private records into the source.

## Separate website demo
The separately supplied `OYO-Business-CEO-Website-Demo.html` is a standalone, interactive sample for prospective customers. Upload it to your site's static hosting (e.g. in a demos directory) and link your "Try demo" button to its deployed HTTPS URL. It can also be hosted in its own GitHub Pages repository; rename it to `index.html` if it is the landing page.
The demo starts with fictional businesses, includes a Reset demo button, needs no additional dependencies, and uses a separate storage key from the full app. It is not the installable PWA and should never be used to store real customer or financial records. It does not require a service worker. Check that any existing site service worker or content security policy allows the demo HTML and its embedded scripts and styles. Test the link on an actual phone before sharing it publicly.
