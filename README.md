# Dunamis Metal Works Website

Professional, responsive one-page website for a welding and metal fabrication company.

## Files

- `index.html` - Full website structure, SEO tags, schema, sections
- `style.css` - Theme colors, layout, responsive design
- `script.js` - Scroll animations, counters, gallery lightbox, mobile nav behavior
- `assets/favicon.svg` - Local fallback favicon

## Customize Quickly

1. **Company details**  
   Update phone, email, address in `index.html` (`Contact` section + JSON-LD script).

2. **Social links**  
   Replace all `href="#"` social URLs in header and footer.

3. **Portfolio items**  
   Duplicate any `.portfolio-item` block in the `#portfolio` section and swap:
   - image/video URL
   - title (`<h3>`)
   - description (`<p>`)
   - `alt` text

4. **Contact form handler**
   - **Formspree**:
     1. Create a free form in Formspree and copy your endpoint (looks like `https://formspree.io/f/abcxyzpq`)
     2. In `index.html`, replace `https://formspree.io/f/your-form-id` with your real endpoint
     3. Submit a test message from your live site and confirm it appears in your Formspree inbox
   - **EmailJS**: can be added in `script.js` if you prefer client-side email delivery

5. **SEO updates**
   Update:
   - `<title>`
   - description/keywords meta tags
   - Open Graph/Twitter tags
   - JSON-LD fields (`url`, `telephone`, `email`, `address`, `sameAs`)

## Run Locally

Open `index.html` directly in browser or run a local server.

Example (Python):

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploy (Free) - Netlify

1. Create a free Netlify account.
2. Drag-and-drop this folder in Netlify deploy UI or connect the Git repo.
3. After deploy, go to **Site settings -> Domain management**.
4. Set your free subdomain, e.g. `jumbo-metals.netlify.app` (if available).

## Deploy (Free) - Vercel

1. Create a free Vercel account.
2. Import this project from GitHub or use Vercel drag-and-drop deploy.
3. Rename project/site to get a free domain like `jumbo-metals.vercel.app`.

Current live domain: `https://jumbo-metals.vercel.app`
