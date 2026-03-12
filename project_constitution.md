# Project Constitution - FilmFlow AI

## Product Principles
- **User-Centricity**: Every feature must solve the "what should I watch?" fatigue.
- **Speed**: Cold starts under 1s, AI responses under 3s.
- **Elegance**: Design should feel like a premium streaming service.

## Design Principles
- **Bento Mastery**: Use bento grids for information density.
- **Cinematic Motion**: Transitions must feel like film fades and zooms.
- **Glassmorphism**: Subtle translucency for a modern, high-end feel.

## Engineering Standards
- **Modular Architecture**: Clear separation between AI logic, UI, and Data.
- **Clean Code**: TypeScript for the frontend, PEP8 for the backend.
- **Responsive Design**: Mobile-first approach.
- **Accessibility**: WCAG AA compliance.

## Performance Rules
- **Bundle Size**: Under 200kb (Gzipped) for the main script.
- **Image Optimization**: WebP and lazy loading by default.
- **Consistency**: Centralized design tokens for colors, spacing, and typography.

## Security Rules
- **Environment Variables**: Never commit API keys.
- **JWT Auth**: Secure session management via Supabase.
- **Rate Limiting**: Protect AI endpoints from abuse.

## Deployment Rules
- **CI/CD**: Automatic staging builds on PRs.
- **Edge Runtime**: Use Vercel Edge functions where possible for speed.

## Documentation Rules
- **Live README**: Keep the main README updated with system status.
- **Component Docs**: Document recursive or complex UI components.
