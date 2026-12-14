# Deploying the Histotripsy Enterprises website

The site is a static Astro build hosted on **GitHub Pages**. Every push to `main` rebuilds
and publishes it automatically (`.github/workflows/deploy.yml`).

## 1. One-time GitHub setup

1. Create the repository on GitHub and push this project to the `main` branch.
2. **Settings → Pages → Build and deployment → Source:** choose **GitHub Actions**.
3. **Settings → Secrets and variables → Actions → New repository secret:** add
   - `PUBLIC_GOOGLE_MAPS_KEY`: Google Maps JavaScript API key (restrict it to the site's
     domain in Google Cloud Console → Credentials → HTTP referrers).
   - `PUBLIC_GOOGLE_MAPS_MAP_ID`: a Map ID from Google Cloud Console → Map Management.

   Without the map keys, the site still works and the map shows a placeholder panel. Without the form key, the contact form shows an error when someone submits.
4. Push to `main` (or run the workflow from the **Actions** tab). The first deploy takes a
   few minutes.

## 2. Preview vs. launch

**On your computer:** `npm run dev` always serves the site at the root,
`http://localhost:4321/`.

**Preview (current setup):** GitHub publishes the site as a project site at
`https://jaime-auq.github.io/histotripsy/`. The deploy workflow sets two values for its build:
`SITE_URL=https://jaime-auq.github.io` and `BASE_PATH=/histotripsy`. The `basePath` build step
(`integrations/base-path.mjs`) then adds `/histotripsy` to every root link and image after the
build, so the source keeps plain root paths (`/about`, `/images/...`).

**Switching to the client's domain at launch:**

1. In `.github/workflows/deploy.yml`, set `SITE_URL: https://histotripsyenterprises.com` and
   `BASE_PATH: /`. This turns the rewrite step off.
2. Create `public/CNAME` containing just the domain (`histotripsyenterprises.com`).
3. Follow the DNS steps below, then push to `main`.

## 3. Custom domain and DNS

The domain is set in two places that must match: `public/CNAME` and `SITE` in
`astro.config.mjs` (to be confirmed with the client).

1. **Settings → Pages → Custom domain:** enter the domain and save.
2. At the domain registrar / DNS provider, add these records:

   | Type  | Name / Host | Value                     |
   | ----- | ----------- | ------------------------- |
   | A     | @           | 185.199.108.153           |
   | A     | @           | 185.199.109.153           |
   | A     | @           | 185.199.110.153           |
   | A     | @           | 185.199.111.153           |
   | AAAA  | @           | 2606:50c0:8000::153       |
   | AAAA  | @           | 2606:50c0:8001::153       |
   | AAAA  | @           | 2606:50c0:8002::153       |
   | AAAA  | @           | 2606:50c0:8003::153       |
   | CNAME | www         | `<github-owner>.github.io` |

   Replace `<github-owner>` with the GitHub user or organization that owns the repository.
   Remove any old A / CNAME records for `@` and `www` that point to the previous host.
3. Recommended: verify the domain for the account (**GitHub → Settings → Pages → Verified
   domains**) so nobody else can claim it.
4. When GitHub shows the DNS check as successful (can take up to 24 hours), tick
   **Enforce HTTPS**.

## 4. Publishing a blog article

Articles are Markdown files in `src/content/blog/`. The file name becomes the URL:
`src/content/blog/my-article.md` → `/blog/my-article`.

1. Put the card/hero images in `public/images/blog/` (WebP, card image 380×250 or larger
   with the same ratio; optional article hero 1200×470).
2. Create the Markdown file with this front matter:

   ```md
   ---
   title: HistoSonics Announces Something New
   excerpt: One or two sentences shown on the card and under the article title.
   topic: Regulatory # must match a topic name in src/content/topics
   pubDate: 2026-11-02 # real publication date only
   order: 0 # position on the blog page; lower numbers show first
   image: /images/blog/my-article.webp
   imageAlt: Short description of the image
   heroImage: /images/blog/my-article-hero.webp # optional, wide image at the top of the article
   source: HistoSonics press release # optional
   sourceUrl: https://www.businesswire.com/... # optional, shows "Read the original press release"
   sourceOutlet: Business Wire # optional, button label for the press release
   keyFacts: # optional "Key facts" box
     - label: What
       value: Market authorization for the Edison System
   draft: false # true hides the article on the live site
   ---

   First paragraph (shown larger, as the lead).

   ## A section heading

   Text, **bold**, [links](/hope-centers), lists and > quotes are supported.
   ```

3. Check it locally with `npm run dev`, then push to `main`. The site redeploys
   automatically.

Content rules apply to articles too: write "Edison System", no trademark symbols, and no
unapproved medical claims, figures or dates.

## 5. Local commands

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm install`     | Install dependencies                 |
| `npm run dev`     | Local dev server                     |
| `npm run build`   | Production build into `dist/`        |
| `npm run preview` | Serve the production build locally   |

## 6. Contact form (Web3Forms, free)

The contact form on every page sends through [Web3Forms](https://web3forms.com) (free: 250 messages a month, one inbox).

1. On web3forms.com enter the inbox that should receive the messages. The access key arrives by email.
2. Local testing: put `PUBLIC_WEB3FORMS_KEY=<key>` in a `.env` file in the project root (see `.env.example`), then `npm run build` and `npm run preview`.
3. Live site: add the key as the repository secret `PUBLIC_WEB3FORMS_KEY` (step 1.3), then push or re-run the workflow.
4. At launch, create a new key for contact@histotripsyenterprises.com (the client confirms the verification email) and replace it in `.env` and in the GitHub secret.

The key is public by design (it only allows sending to the inbox it was created for). Messages are only emailed; the inbox is the record.
