/**
 * Typography configuration for Mindset
 * Uses Inter for headings and system fonts for body
 * 
 * Chakra UI v3 token format with {value: string}
 */
export const fonts = {
    heading: { value: `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif` },
    body: { value: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif` },
    mono: { value: `'SF Mono', 'Monaco', 'Inconsolata', 'Fira Mono', 'Droid Sans Mono', monospace` },
};

export const fontSizes = {
    xs: { value: '0.75rem' },    // 12px
    sm: { value: '0.875rem' },   // 14px
    md: { value: '1rem' },       // 16px
    lg: { value: '1.125rem' },   // 18px
    xl: { value: '1.25rem' },    // 20px
    '2xl': { value: '1.5rem' },  // 24px
    '3xl': { value: '1.875rem' }, // 30px
    '4xl': { value: '2.25rem' }, // 36px
    '5xl': { value: '3rem' },    // 48px
    '6xl': { value: '3.75rem' }, // 60px
    '7xl': { value: '4.5rem' },  // 72px
};

export const fontWeights = {
    normal: { value: '400' },
    medium: { value: '500' },
    semibold: { value: '600' },
    bold: { value: '700' },
    extrabold: { value: '800' },
};

export const lineHeights = {
    normal: { value: 'normal' },
    none: { value: '1' },
    shorter: { value: '1.25' },
    short: { value: '1.375' },
    base: { value: '1.5' },
    tall: { value: '1.625' },
    taller: { value: '2' },
};

export const letterSpacings = {
    tighter: { value: '-0.05em' },
    tight: { value: '-0.025em' },
    normal: { value: '0' },
    wide: { value: '0.025em' },
    wider: { value: '0.05em' },
    widest: { value: '0.1em' },
};