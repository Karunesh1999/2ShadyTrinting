/**
 * Centralized manifest of original assets downloaded directly from
 * https://www.2shadytinting.com/ into /public/assets/.
 *
 * No stock photography, Unsplash, Pexels, Pixabay, or AI-generated
 * vehicle images are referenced anywhere in this application.
 */
export const ASSETS = {
  logo: {
    main: '/assets/logo/2shady_logo.png',
  },
  vehicles: {
    ogHero: '/assets/vehicles/og-image.jpg',
    mustangGraphics: '/assets/vehicles/IMG_0772.jpg',
    truckUnderglow: '/assets/vehicles/IMG_7457.jpg',
    promoBanner: '/assets/vehicles/christmas-special-2026.png',
  },
  windowTinting: {
    mercedesDarkTint: '/assets/window-tinting/IMG_0093.jpg',
    tint0091: '/assets/window-tinting/IMG_0091.jpg',
    tint0638: '/assets/window-tinting/IMG_0638.jpg',
    tint0761: '/assets/window-tinting/IMG_0761.jpg',
    tint0785: '/assets/window-tinting/IMG_0785.jpg',
    tint4006: '/assets/window-tinting/IMG_4006.jpg',
    tint83A9: '/assets/window-tinting/83A99669-A26A-47BD-8194-4363566E2B3A.jpg',
  },
  ceramicCoating: {
    redGloss: '/assets/ceramic-coating/IMG_0666.jpg',
    ceramic3589: '/assets/ceramic-coating/IMG_3589.jpg',
  },
  paintProtection: {
    ppfInstall: '/assets/paint-protection/ppf-install.jpg',
    ppf0300: '/assets/paint-protection/IMG_0300.jpg',
    ppf0737: '/assets/paint-protection/IMG_0737.jpg',
    ppf0784: '/assets/paint-protection/IMG_0784.jpg',
    ppf3798: '/assets/paint-protection/IMG_3798.jpg',
    ppf831C: '/assets/paint-protection/831C8161-8EDE-4E10-AC30-E0A8730B2BEF.jpg',
  },
  detailing: {
    blackLexus: '/assets/detailing/IMG_0654.jpg',
    detail0393: '/assets/detailing/IMG_0393.jpg',
    detail0774: '/assets/detailing/IMG_0774.jpg',
    detail3590: '/assets/detailing/IMG_3590.jpg',
    detail10C2: '/assets/detailing/10C2D33F-D96D-44D8-A394-F4ACE8231C70.jpg',
  },
  videos: {
    heroBg: '/videos/hero-bg.mp4',
    howWeDoIt1: '/assets/videos/how-we-do-it-1.mp4',
    howWeDoIt2: '/assets/videos/how-we-do-it-2.mp4',
  },
} as const;
