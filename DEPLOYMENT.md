# AWS Static Deployment Guide (S3 + CloudFront + Route 53)

This portfolio compiles to a fully static frontend bundle (`dist/`) with no required server runtime or hardcoded secrets.

## 1. Personalize Your Content First

Update all bracketed placeholders before deploying:

- **`src/data/portfolioData.ts`**: Replace `[Your Name]`, `[City, Country]`, `you@yourdomain.com`, GitHub/LinkedIn/WhatsApp URLs, project documentation notes, timeline dates, and credential slots.
- **Profile portrait**: Place your real portrait image in `public/` and reference it from `src/components/Hero.tsx` (or update `PROFILE`).
- **CV PDF**: Place your PDF at `public/cv/your-name-cv.pdf` and set `cvUrl: '/cv/your-name-cv.pdf'` in `src/data/portfolioData.ts`.
- **HTML metadata**: Sync `<title>`, `<meta name="description">`, and Open Graph tags in `index.html` with your actual name and domain.

## 2. Build the Production Bundle

```bash
npm install
npm run build
```

All static files, including hashed JS/CSS bundles and image assets under `dist/src/assets/images/`, will be written to `dist/`.

## 3. Host Privately on Amazon S3

1. Create an S3 bucket (e.g., `your-portfolio-site-prod`) in your preferred AWS Region.
2. Keep **Block all public access** enabled (CloudFront will read objects privately via Origin Access Control).
3. Upload the build artifacts with appropriate cache headers:

```bash
# Upload hashed static assets with long-lived immutable caching
aws s3 sync dist/ s3://YOUR_BUCKET_NAME \
  --delete \
  --exclude "index.html" \
  --cache-control "public,max-age=31536000,immutable"

# Upload index.html with revalidation so new releases appear immediately
aws s3 cp dist/index.html s3://YOUR_BUCKET_NAME/index.html \
  --cache-control "no-cache"
```

## 4. Distribute Globally via Amazon CloudFront

1. Create a CloudFront distribution pointing to your S3 bucket REST endpoint.
2. Configure **Origin Access Control (OAC)** and attach the generated S3 bucket policy allowing `s3:GetObject` strictly from your CloudFront distribution ARN.
3. Set **Viewer protocol policy** to `Redirect HTTP to HTTPS`.
4. Set **Default root object** to `index.html`.
5. Add custom error responses mapping `403` and `404` to `/index.html` with HTTP status `200` (clean fallback for client-side routes).
6. Attach an **AWS Certificate Manager (ACM)** TLS certificate (must be requested in `us-east-1` for CloudFront) covering `yourdomain.com` and `www.yourdomain.com`.

## 5. Point Your Domain with Amazon Route 53

1. Open your domain's **Public Hosted Zone** in Route 53.
2. Create an `A` (Alias) record (and optionally `AAAA`) for your apex domain (`yourdomain.com`) targeting the CloudFront distribution.
3. Create an `A` (Alias) or `CNAME` record for `www.yourdomain.com` pointing to the same distribution (or redirect to the apex domain).

## 6. Invalidate Cache After Updates

```bash
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/index.html"
```

## 7. Optional: Connect a Live Contact Form Backend

Because S3 serves static files only, the built-in contact form validates inputs and prepares a `mailto:` draft / clipboard copy without claiming a message was sent. To deliver emails directly from the browser:

- Provision **Amazon API Gateway (HTTP API)** → **AWS Lambda** → **Amazon SES** (or a trusted form endpoint).
- Store your API endpoint in a Vite client environment variable (`VITE_CONTACT_API_URL`) in `.env.production` (never store AWS secret keys in frontend code).
- Enforce input validation, rate limiting, and CORS restrictions on the API endpoint.
