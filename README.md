# Birthday Celebration Website

A production-ready Next.js application featuring a beautiful, celebratory birthday surprise page. Deploy directly to Netlify without any manual fixes required.

## Project Structure

```
.
├── app/
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Birthday celebration page
│   └── globals.css          # Global styles
├── public/
│   └── birthday-video.mp4   # Add your video here (to be placed by you)
├── components/              # Shadcn UI components (pre-installed)
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
└── README.md                # This file
```

## Setup & Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Add Your Video File

**Important:** The website is fully functional without the video—it will display a placeholder. To add your video:

#### Prepare Your Video
- Format: MP4 (recommended), WebM, or Ogg
- Aspect ratio: **9:16 (portrait/vertical)** - perfect for your 19-second video
- File size: Keep under 50MB for optimal loading

#### Place the Video
1. Locate the `public/` folder in the project root
2. Place your video inside: `public/birthday-video.mp4`
3. The filename **must be exactly** `birthday-video.mp4`

#### Verify
The video will automatically appear in the "Your Special Video" section with full controls (play, pause, fullscreen).

### File Path Reference

```
project-root/
├── public/
│   └── birthday-video.mp4  ← Place your 9:16 video here
├── app/
│   └── page.tsx            ← References /birthday-video.mp4
└── ...
```

## Development

### Run Local Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page will update automatically as you make changes.

### Build for Production

```bash
npm run build
```

This creates an optimized production build. All files are processed and bundled for deployment.

### Start Production Server

```bash
npm start
```

Runs the built application on your local machine.

## Deployment to Netlify

This project is production-ready and deploys seamlessly to Netlify:

### Option 1: GitHub Integration (Recommended)

1. Push your code to GitHub
2. Connect your GitHub repository to Netlify
3. Netlify automatically detects Next.js and configures build settings
4. Your site deploys instantly on every push

### Option 2: Netlify CLI

```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod
```

### Option 3: Drag & Drop

1. Run `npm run build` locally
2. Compress the `.next` folder along with `public/`
3. Use Netlify's drag-and-drop interface to upload
4. Your site is live!

**Note:** Ensure `public/birthday-video.mp4` is in your `public/` folder before deployment. Netlify automatically serves static files from this directory.

## Video Format Guide

| Format | Extension | Browser Support | Recommended |
|--------|-----------|-----------------|-------------|
| MP4    | .mp4      | ✅ All modern browsers | ✅ YES |
| WebM   | .webm     | ✅ Chrome, Firefox, Edge | Optional |
| Ogg    | .ogv      | ✅ Firefox, Chrome | Less common |

## Features

- ✨ **Fully Responsive** - Optimized for mobile (9:16 video), tablet, and desktop
- 🎊 **Interactive Confetti** - Click the party emoji to trigger confetti
- 🎬 **Vertical Video Support** - Perfect for 9:16 aspect ratio videos
- 💖 **Celebratory Design** - Soft pastels, smooth animations, joyful atmosphere
- ⚡ **Next.js 16** - Latest features, fast performance, optimized bundling
- 🚀 **Production Ready** - Pre-configured for Netlify deployment
- 📱 **Mobile First** - Beautiful on all screen sizes

## Customization

### Change the Heading

Edit `/app/page.tsx` and find the `<h1>` tag (around line 100):

```tsx
<h1 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg mb-4">
  HAPPIEST BIRTHDAY BEBO🎂🎀🥹🩷🫂
</h1>
```

Replace with your custom text.

### Update the Birthday Message

Find the message section in `/app/page.tsx` around line 112:

```tsx
<p className="text-center text-base md:text-lg text-slate-700 leading-relaxed mb-12">
  Today is your special day...
</p>
```

Replace with your heartfelt message.

### Modify Colors

Edit Tailwind classes in `/app/page.tsx`. For example, change the hero gradient:

```tsx
<section className="bg-gradient-to-br from-pink-200 to-pink-300 ...">
```

See [Tailwind Colors](https://tailwindcss.com/docs/customizing-colors) for available color names.

### Add More Wishes

In `/app/page.tsx`, duplicate one of the wish cards in the grid (around line 150):

```tsx
<div className="bg-gradient-to-br from-pink-200 to-pink-300 p-6 md:p-8 rounded-2xl text-center text-white font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all cursor-pointer">
  🎁 Your Wish Here
</div>
```

## Available Scripts

| Script | Command | Purpose |
|--------|---------|---------|
| dev | `npm run dev` | Start development server with hot reload |
| build | `npm run build` | Create optimized production build |
| start | `npm start` | Run production build locally |
| lint | `npm run lint` | Check code quality with ESLint |

## Troubleshooting

### Video Not Appearing?

1. **Check the filename:** Must be exactly `birthday-video.mp4` (case-sensitive)
2. **Check the location:** File must be in `public/` folder at project root
3. **Refresh browser:** Ctrl+R or Cmd+R to clear cache
4. **Check console:** Open DevTools (F12) for error messages

### Build Failing?

```bash
rm -rf .next node_modules
npm install
npm run build
```

### Video Not Playing?

- Verify video format is MP4 (or WebM/Ogg)
- Check file isn't corrupted
- Test video independently before uploading
- Try a different browser

### Video Distorted?

- Verify video aspect ratio is 9:16 (portrait)
- Container is designed for vertical videos
- Horizontal videos will appear stretched

## Environment Setup (Optional)

The project works with zero environment configuration. For advanced features, create `.env.local`:

```bash
# .env.local
# Add any environment variables here if needed
```

## Performance Optimization

- Next.js automatically optimizes images and code splitting
- Video is served directly from `public/` for fast delivery
- Build output is production-ready and minified
- No additional optimization needed for Netlify

## Resources

- **Next.js Documentation:** https://nextjs.org/docs
- **Netlify Documentation:** https://docs.netlify.com
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Next.js + Netlify:** https://docs.netlify.com/integrations/frameworks/#next-js

## License

Free to use and modify for personal birthday celebrations!

---

## Quick Start

1. `npm install`
2. Add video to `public/birthday-video.mp4`
3. `npm run dev` to test locally
4. Deploy to Netlify
5. Done! Click the party emoji to celebrate! 🎉
"# Happy-birthday-bebo" 
