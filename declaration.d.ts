// declarations.d.ts (or assets.d.ts)
declare module "*.svg" {
  const content: string; // The URL of the SVG file
  export default content;
}

declare module "*.png" {
  const content: string; // The URL of the PNG file
  export default content;
}
