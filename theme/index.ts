'use client';

import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react';
import { colors } from './colors';
import { fonts, fontSizes, fontWeights, lineHeights, letterSpacings } from './typography';

/**
 * Mindset Custom Theme Configuration
 * Built on Chakra UI v3 with brand colors and typography
 */
const config = defineConfig({
    theme: {
        tokens: {
            colors,
            fonts,
            fontSizes,
            fontWeights,
            lineHeights,
            letterSpacings,
            radii: {
                none: { value: '0' },
                sm: { value: '0.125rem' },
                base: { value: '0.25rem' },
                md: { value: '0.375rem' },
                lg: { value: '0.5rem' },
                xl: { value: '0.75rem' },
                '2xl': { value: '1rem' },
                '3xl': { value: '1.5rem' },
                full: { value: '9999px' },
            },
            shadows: {
                xs: { value: '0 0 0 1px rgba(0, 0, 0, 0.05)' },
                sm: { value: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' },
                base: { value: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)' },
                md: { value: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)' },
                lg: { value: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' },
                xl: { value: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)' },
                '2xl': { value: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' },
                inner: { value: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)' },
            },
            spacing: {
                px: { value: '1px' },
                0.5: { value: '0.125rem' },
                1: { value: '0.25rem' },
                1.5: { value: '0.375rem' },
                2: { value: '0.5rem' },
                2.5: { value: '0.625rem' },
                3: { value: '0.75rem' },
                3.5: { value: '0.875rem' },
                4: { value: '1rem' },
                5: { value: '1.25rem' },
                6: { value: '1.5rem' },
                7: { value: '1.75rem' },
                8: { value: '2rem' },
                9: { value: '2.25rem' },
                10: { value: '2.5rem' },
                12: { value: '3rem' },
                14: { value: '3.5rem' },
                16: { value: '4rem' },
                20: { value: '5rem' },
                24: { value: '6rem' },
                28: { value: '7rem' },
                32: { value: '8rem' },
                36: { value: '9rem' },
                40: { value: '10rem' },
                44: { value: '11rem' },
                48: { value: '12rem' },
                52: { value: '13rem' },
                56: { value: '14rem' },
                60: { value: '15rem' },
                64: { value: '16rem' },
                72: { value: '18rem' },
                80: { value: '20rem' },
                96: { value: '24rem' },
            },
        },
        semanticTokens: {
            colors: {
                // Background colors
                'bg.canvas': {
                    value: { _light: '{colors.gray.50}', _dark: '{colors.gray.900}' },
                },
                'bg.surface': {
                    value: { _light: '{colors.white}', _dark: '{colors.gray.800}' },
                },
                'bg.subtle': {
                    value: { _light: '{colors.gray.100}', _dark: '{colors.gray.700}' },
                },
                'bg.muted': {
                    value: { _light: '{colors.gray.200}', _dark: '{colors.gray.600}' },
                },

                // Foreground/text colors
                'fg.default': {
                    value: { _light: '{colors.gray.900}', _dark: '{colors.gray.100}' },
                },
                'fg.muted': {
                    value: { _light: '{colors.gray.600}', _dark: '{colors.gray.400}' },
                },
                'fg.subtle': {
                    value: { _light: '{colors.gray.500}', _dark: '{colors.gray.500}' },
                },

                // Border colors
                'border.default': {
                    value: { _light: '{colors.gray.200}', _dark: '{colors.gray.700}' },
                },
                'border.muted': {
                    value: { _light: '{colors.gray.100}', _dark: '{colors.gray.800}' },
                },

                // Brand colors
                'brand.solid': {
                    value: { _light: '{colors.brand.500}', _dark: '{colors.brand.400}' },
                },
                'brand.contrast': {
                    value: 'white',
                },
                'brand.fg': {
                    value: { _light: '{colors.brand.600}', _dark: '{colors.brand.300}' },
                },
                'brand.muted': {
                    value: { _light: '{colors.brand.100}', _dark: '{colors.brand.900}' },
                },
                'brand.subtle': {
                    value: { _light: '{colors.brand.50}', _dark: '{colors.brand.950}' },
                },
            },
        },
    },
    globalCss: {
        '*': {
            boxSizing: 'border-box',
        },
        'html, body': {
            margin: 0,
            padding: 0,
            minHeight: '100vh',
            scrollBehavior: 'smooth',
        },
        body: {
            bg: 'bg.canvas',
            color: 'fg.default',
            fontFamily: 'body',
            lineHeight: 'base',
            // Font smoothing is handled via standard CSS in globals
        },
        'h1, h2, h3, h4, h5, h6': {
            fontFamily: 'heading',
            fontWeight: 'bold',
            lineHeight: 'shorter',
        },
        a: {
            color: 'brand.solid',
            textDecoration: 'none',
            _hover: {
                textDecoration: 'underline',
            },
        },
        '::selection': {
            bg: 'brand.100',
            color: 'brand.900',
        },
        // Focus visible styles
        '*:focus-visible': {
            outline: '2px solid',
            outlineColor: 'brand.500',
            outlineOffset: '2px',
        },
    },
});

export const system = createSystem(defaultConfig, config);