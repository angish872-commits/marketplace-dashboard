# Deployment Guide

Since the `vercel` CLI is not available or authenticated, you can deploy this application using the Vercel or Netlify dashboard connected to your Git repository.

## Option 1: Vercel (Recommended for Next.js)

1.  **Push your code to GitHub.**
    - Ensure all your changes are committed and pushed to your repository.
    
2.  **Go to [Vercel](https://vercel.com/) and Log In.**

3.  **Add New Project:**
    - Click "Add New..." -> "Project".
    - Import your GitHub repository (`marketplace-dashboard`).

4.  **Configure Project:**
    - Framework Preset: **Next.js** (should be auto-detected).
    - **Environment Variables:**
      - Copy the values from your local `.env` or `.env.local` file.
      - Add `NEXT_PUBLIC_SUPABASE_URL`
      - Add `NEXT_PUBLIC_SUPABASE_ANON_KEY`
      - Add any other secrets you use.

5.  **Deploy:**
    - Click "Deploy".
    - Vercel will build and host your application.

## Option 2: Netlify

1.  **Push your code to GitHub.**

2.  **Go to [Netlify](https://www.netlify.com/) and Log In.**

3.  **Add New Site:**
    - Click "Add new site" -> "Import an existing project".
    - Connect to GitHub and select your repository.

4.  **Configure Build:**
    - Build command: `npm run build`
    - Publish directory: `.next` (Netlify usually auto-detects Next.js settings).
    - **Environment Variables:**
      - Go to "Site settings" -> "Environment variables".
      - Add your Supabase keys (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`).

5.  **Deploy:**
    - Click "Deploy site".

## Notes

- **Supabase:** Ensure your Supabase project is allowing connections from the deployed domain (you might need to update CORS settings in Supabase if you have strict restrictions, though usually it's open or token-based).
- **Build Errors:** If the build fails on the platform, check the logs. We added a fix for `pdfkit` in `next.config.ts` which should resolve common issues.
