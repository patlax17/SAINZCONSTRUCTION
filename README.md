# Sainz Construction Website

A premium, mobile-first Next.js website for Sainz Construction (Concrete, Masonry, Site Work).

## Project Structure

- `/app`: Main application routes (Home, Services, Projects, About, Contact).
- `/components`: Reusable UI components.
  - `Header.tsx`, `Footer.tsx`: Global navigation.
  - `Hero.tsx`: Main landing section.
  - `MultiStepForm.tsx`: Lead capture form.
  - `BeforeAfterSlider.tsx`: Interactive image comparison.
  - `ProjectGallery.tsx`: Filterable project grid.
- `/lib/siteConfig.ts`: Central configuration for business details (Phone, Email, Service Areas).

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000)** in your browser.

## Customization

### Updating Business Info
Edit `lib/siteConfig.ts` to update:
- Phone Number
- Email Address
- License Numbers
- Service Areas
- Service Descriptions

### Adding Projects
Edit `components/ProjectGallery.tsx` to add new specific project images to the `PROJECTS` array.

### Images
Currently, the site uses Unsplash placeholders. Replace these with real project photos in:
- `components/Hero.tsx`
- `components/BeforeAfterSlider.tsx`
- `components/ProjectGallery.tsx`
- `app/services/[slug]/page.tsx`

### Deploy
The site is ready to be deployed on Vercel. 
Simply push to GitHub and import the project into Vercel.
