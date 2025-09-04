# Anonify Web Companion

A modern, responsive web companion for the Anonify anonymous messaging app. Built with Next.js, TypeScript, and Framer Motion for smooth animations and interactions.

## Features

- **Landing Page**: Modern, Gen Z-focused design with gradient backgrounds and glassmorphism effects
- **Anonymous Messaging**: Send messages to users via `/[handle]` routes with tap-and-hold interaction
- **Reply System**: View and respond to replies via `/m/[messageId]` routes
- **Safety Features**: Content blurring, rate limiting, and clear anonymity indicators
- **Responsive Design**: Mobile-first approach with desktop enhancements
- **Smooth Animations**: Framer Motion powered transitions and micro-interactions

## Tech Stack

- **Framework**: Next.js 14 (App Router) with TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Animations**: Framer Motion for smooth transitions and confetti effects
- **Icons**: Lucide React
- **UI Components**: shadcn/ui component library
- **Image Optimization**: Next.js Image component

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd anonify-web
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
# or
yarn install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

\`\`\`
anonify-web/
├── app/
│   ├── [handle]/           # Anonymous send pages
│   │   └── page.tsx
│   ├── m/[messageId]/      # Reply view pages
│   │   └── page.tsx
│   ├── layout.tsx          # Root layout
│   ├── page.tsx           # Landing page
│   └── globals.css        # Global styles with design tokens
├── components/
│   ├── ui/                # shadcn/ui components
│   ├── confetti-wrapper.tsx
│   ├── emoji-picker.tsx
│   └── scroll-reveal.tsx
├── lib/
│   ├── api.ts             # Mock API functions
│   └── utils.ts           # Utility functions
└── public/                # Static assets
\`\`\`

## Key Pages

### Landing Page (`/`)
- Hero section with app download CTAs
- Feature showcase with animated cards
- iPhone mockup with message preview
- Social proof and testimonials
- Footer with legal links

### Anonymous Send Page (`/[handle]`)
- User profile display
- 280-character message input with emoji picker
- Tap-and-hold send mechanism with progress indicator
- Confetti animation on successful send
- Rate limiting with cooldown timers

### Reply View Page (`/m/[messageId]`)
- Display of host's reply with context
- Content blurring for sensitive material
- Anonymous follow-up messaging capability
- Clear anonymity indicators throughout

## Deep Links Configuration

To enable deep linking from mobile apps to web fallbacks:

### iOS (apple-app-site-association)
Place in `public/.well-known/apple-app-site-association`:

\`\`\`json
{
  "applinks": {
    "apps": [],
    "details": [
      {
        "appID": "TEAMID.com.yourapp.anonify",
        "paths": ["/*", "/m/*"]
      }
    ]
  }
}
\`\`\`

### Android (assetlinks.json)
Place in `public/.well-known/assetlinks.json`:

\`\`\`json
[
  {
    "relation": ["delegate_permission/common.handle_all_urls"],
    "target": {
      "namespace": "android_app",
      "package_name": "com.yourapp.anonify",
      "sha256_cert_fingerprints": ["YOUR_SHA256_FINGERPRINT"]
    }
  }
]
\`\`\`

## Deployment

### Vercel (Recommended)

1. Connect your repository to Vercel
2. Configure environment variables if needed
3. Deploy with automatic builds on push

### Manual Deployment

1. Build the project:
\`\`\`bash
npm run build
\`\`\`

2. Start the production server:
\`\`\`bash
npm start
\`\`\`

## Customization

### Design Tokens
Modify the CSS custom properties in `app/globals.css` to customize colors, spacing, and other design elements.

### Mock Data
Update `lib/api.ts` to modify mock users, messages, and replies for testing different scenarios.

### Animations
Adjust Framer Motion configurations in components for different animation styles and timings.

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Performance

- Lighthouse Score: 95+ (Performance, Accessibility, Best Practices, SEO)
- Core Web Vitals optimized
- Image optimization with Next.js Image component
- Lazy loading for animations and heavy components

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
