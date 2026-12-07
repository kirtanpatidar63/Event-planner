# Evently – Event Planning Website

A fast, responsive, no-build static website for an event planning business.

**Features:** hero, services, pricing packages, budget estimator, saved event checklist, gallery, contact form.

## Files

- `index.html` – page content
- `style.css` – styling
- `script.js` – budget estimator, checklist, contact form
- `.nojekyll` – tells GitHub Pages to serve files as-is

## Deploy on GitHub Pages

1. Create a new repository on GitHub (e.g. `event-planner`).
2. Upload all files from this folder to the repo root (drag and drop on the GitHub web page works), or:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/event-planner.git
   git push -u origin main
   ```
3. In the repo go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose branch **main** and folder **/ (root)**, then **Save**.
5. After a minute your site is live at `https://<your-username>.github.io/event-planner/`.

## Customise

- **Business name, phone, email:** search `Evently`, `patidarji123@gmail.com` and `+91 7722952798` in `index.html`.
- **Contact form email:** change `CONTACT_EMAIL` at the bottom of `script.js`.
- **Prices:** edit the Packages section in `index.html`.
- **Budget estimator rates:** edit `RATES` and `SPLIT` at the top of the estimator section in `script.js`.
- **Photos:** create an `images/` folder, add your photos, and replace the gradient `.tile` divs with `<img src="images/photo.jpg" alt="...">`.
- **Colours:** change the variables at the top of `style.css`.

## Receive enquiries without an email app (optional)

The contact form currently opens the visitor's email app. To receive submissions directly, create a free form at a service such as Formspree, then change the form to `<form action="https://formspree.io/f/your-id" method="POST">` and give each input a `name` attribute.
