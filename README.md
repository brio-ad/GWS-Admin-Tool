# Brio ACP public website

A responsive React + TypeScript marketing website based on the two supplied Brio design frames and the ACP V3 product context.

## Run

```sh
npm install
npm run dev
```

Build with `npm run build`; serve the build with `npm run preview`.

## Included

- Responsive home, product capabilities, workflows, approach, FAQs, enquiry, and footer.
- Interactive illustrative directory with search, department filtering, selection, employee profiles, and module navigation.
- Native keyboard-accessible feature dialogs, mobile navigation, and FAQ disclosures.
- Validated enquiry preparation and text download. Enquiries are **not sent** or stored.
- Locally bundled Inter fonts and Lucide icons. No external image dependencies or tracking.

## Production handoff

This is a complete public-site frontend, not the authenticated ACP application described in the brief. No existing ACP application was supplied in this workspace. Connect the deployed ACP URL to Sign in, supply approved legal and commercial content, and add an authenticated, validated server endpoint for demo enquiries before public launch. No Workspace operations, credentials, analytics, invented customer metrics, or simulated sales submissions are included.

`npm test` exercises the rendered website with Playwright and installed Chrome against http://127.0.0.1:5180. Start that port with `npm run dev -- --port 5180`, or set `SITE_URL` to another running preview. Set `BROWSER_CHANNEL` to another installed Chromium channel if needed. Captures and evidence live in `artifacts/`.
