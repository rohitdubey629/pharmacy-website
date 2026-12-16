# Rekha Medical Store & Rekha Health Care Centre — website

A single-page static website for a chain of medical stores, most of them with a doctor's clinic.
No build step and no server: `index.html` is the page, `stores.js` holds every store.

## Manage the stores (stores.js)

Everything that changes from store to store is in **`stores.js`**:

- `SITE`: business name, city, main phone and WhatsApp number, email, year started.
- `STORES`: one block per store: area name, address, phone, WhatsApp, opening hours,
  home delivery yes/no, and the clinic with its doctors (or `clinic: null` for a store without one).

To **add a store**, copy one `{ … }` block, change it and save. To **remove** one, delete its block.
The store cards, the "With clinic / Open now / Home delivery" filters, the doctors list, the booking
form, the footer numbers and the counts at the top all update by themselves.

- Hours: `hours: ['08:00', '23:00']` (24-hour clock), or `hours: '24x7'`, or `hours: null` when the
  timings are not known yet (the card then says "Call for timings"). The "Open now" badge uses the
  visitor's clock. Filters that match no store are hidden.
- WhatsApp numbers: country code + number, digits only, e.g. `'919000000001'`.
- Photos: put the shop photo in the `images` folder (JPG, about 1000 px wide is enough) and write its
  path in the store's block, e.g. `photo: 'images/nibi-kala.jpg'`. With `photo: ''` the card shows a
  signboard-style picture with the store's Hindi name (`areaHi`) instead.

## How the contact works

- **Call**: header button, floating button, bottom bar on phones and a Call button on every store card.
- **WhatsApp**: floating button, every store card, and the booking form. The form (book a doctor,
  order medicines, test / check-up) opens WhatsApp of the **store the visitor picks**, with their
  details filled in.

## See it on your computer

Open `index.html` in a browser, or run `npx serve .` in this folder.

## Publish on GitHub Pages

1. Create an empty repository on GitHub, e.g. `pharmacy-website`.
2. Push this folder:
   ```bash
   git remote add origin https://github.com/<your-username>/pharmacy-website.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Deploy from a branch → `main` / `(root)` → Save**.
4. The site is live at `https://<your-username>.github.io/pharmacy-website/` after a minute.
