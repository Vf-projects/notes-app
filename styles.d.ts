// styles.d.ts
// Allows importing CSS files as modules without TS errors
declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}

// Optional: for SCSS/SASS if you ever use them
declare module '*.scss' {
  const content: { [className: string]: string };
  export default content;
}

// Optional: for font imports from next/font/google
declare module '*.woff';
declare module '*.woff2';
declare module '*.ttf';
