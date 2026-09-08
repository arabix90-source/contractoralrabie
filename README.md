# Al Rabie

Static website for Al Rabie General Contracting & General Supplies.

## Preview and publish

Run `python3 -m http.server 8000` from this directory and visit `http://localhost:8000`.
Publish the repository root with GitHub Pages. No build step, dependencies, or backend is required. All local links and assets use relative paths.

## Contact form

The form validates required fields and prepares a `mailto:` draft in the visitor's configured email app. The visitor must send the email there. The website does not send or store inquiries. Direct email links remain available without JavaScript.

## Assets and content

- `assets/logo.svg`: reusable text and architectural A-mark logo.
- `assets/favicon.svg`: compact version of the company mark.
- `assets/architecture.svg` and `assets/interior.svg`: illustrative concepts, not completed projects.
- The two portfolio cards are explicitly labeled placeholders. Replace their `.project-placeholder` elements with project images (including descriptive alternative text), then update the captions when approved project material is available.

SEO metadata uses `https://contractoralrabie.com`. Configure that custom domain through GitHub Pages and the domain's DNS before using it in production, or update the canonical and Open Graph URLs to the deployed address.
