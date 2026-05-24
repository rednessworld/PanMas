---
name: Mediterranean Artisan
colors:
  surface: '#fcf9f3'
  surface-dim: '#dcdad4'
  surface-bright: '#fcf9f3'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3ed'
  surface-container: '#f0eee8'
  surface-container-high: '#ebe8e2'
  surface-container-highest: '#e5e2dc'
  on-surface: '#1c1c18'
  on-surface-variant: '#55423e'
  inverse-surface: '#31312d'
  inverse-on-surface: '#f3f0ea'
  outline: '#88726d'
  outline-variant: '#dbc1ba'
  surface-tint: '#9a442d'
  primary: '#9a442d'
  on-primary: '#ffffff'
  primary-container: '#e07a5f'
  on-primary-container: '#5b1604'
  inverse-primary: '#ffb4a1'
  secondary: '#386753'
  on-secondary: '#ffffff'
  secondary-container: '#b8ebd1'
  on-secondary-container: '#3d6c57'
  tertiary: '#6d5c47'
  on-tertiary: '#ffffff'
  tertiary-container: '#a7937c'
  on-tertiary-container: '#3a2c1b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbd2'
  primary-fixed-dim: '#ffb4a1'
  on-primary-fixed: '#3c0800'
  on-primary-fixed-variant: '#7c2e19'
  secondary-fixed: '#bbeed4'
  secondary-fixed-dim: '#9fd1b8'
  on-secondary-fixed: '#002115'
  on-secondary-fixed-variant: '#1f4f3c'
  tertiary-fixed: '#f7dfc4'
  tertiary-fixed-dim: '#d9c3aa'
  on-tertiary-fixed: '#251909'
  on-tertiary-fixed-variant: '#544431'
  background: '#fcf9f3'
  on-background: '#1c1c18'
  surface-variant: '#e5e2dc'
  espresso-dark: '#322514'
  warm-cream: '#F9F6F0'
  soft-terracotta: '#E07A5F'
  sage-green: '#81B29A'
typography:
  headline-xl:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Montserrat
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin-desktop: 80px
  margin-mobile: 20px
  max-width: 1280px
---

## Brand & Style

The design system is centered on the concept of "Mediterranean Editorial Minimalism." It captures the warmth of a sun-drenched Barcelona bakery while maintaining the sophisticated clarity of a high-end lifestyle publication. The target audience includes locals and travelers seeking an authentic, artisanal brunch experience.

The style combines **Minimalism** with **Tactile/Skeuomorphic** elements—specifically through the use of organic highlights and soft shadows that mimic natural light falling on stone and wood. It avoids the clinical feel of modern SaaS, opting instead for a cozy, inviting atmosphere that feels "handcrafted" yet professionally curated. High-contrast spacing and oversized serif typography create a premium, rhythmic experience that guides the user through the menu and heritage stories.

## Colors

The palette is rooted in the natural materials found in a Mediterranean villa: baked clay, dried herbs, and dark-roasted coffee. 

- **Primary (Terracotta):** Used exclusively for primary calls-to-action and active states. It provides warmth and energy without being aggressive.
- **Secondary (Sage):** Used for accents, badges, and seasonal highlights. It provides a cooling contrast to the terracotta.
- **Neutral (Espresso):** Used for all primary text, borders, and iconography to maintain high legibility and a sense of "ink on paper."
- **Background (Cream):** Used for the base surface to reduce eye strain and provide a softer, more organic feel than pure white.

## Typography

Typography follows an editorial hierarchy. **Playfair Display** provides an authoritative and elegant voice for story-telling and menu categories. **Montserrat** offers a clean, functional counterpoint for descriptions and pricing, ensuring clarity even at small sizes.

- Use **Headline XL** for hero sections and dramatic impact. 
- Use **Label Caps** for breadcrumbs, metadata, and overlines to add a touch of modern structure.
- Ensure all body text uses the Espresso color to maintain a soft but high-contrast reading experience against the Cream background.

## Layout & Spacing

This design system uses a **fixed-width grid** for desktop to preserve the intentional editorial whitespace that defines the brand. 

- **Desktop (1280px+):** A 12-column grid with generous 80px margins. Content should often breathe, occupying only 8 or 10 columns to create asymmetrical, sophisticated layouts.
- **Tablet:** A fluid 8-column grid with 40px margins.
- **Mobile:** A fluid 4-column grid with 20px margins.

Spacing follows an 8px base unit. Use larger spacing increments (64px, 80px, 128px) between major sections to emphasize the "clean" and "airy" Mediterranean villa aesthetic.

## Elevation & Depth

Hierarchy is achieved through **ambient shadows** and **tonal layering**. Surfaces should feel like layers of smooth plaster or heavy paper.

- **Level 0 (Base):** Warm Cream background.
- **Level 1 (Cards):** Use a subtle white highlight on the top edge and a soft, diffused shadow (`0px 4px 20px rgba(50, 37, 20, 0.05)`) to lift the card from the background.
- **Interactions:** Upon hover, elements should elevate slightly with a more pronounced shadow.
- **Depth:** Use background blurs sparingly for overlays to maintain the "frosted glass" feel mentioned in the villa influence, keeping the focus on the product imagery.

## Shapes

The shape language is organic and soft, reflecting the "artisan" nature of the bakery. 

- **Primary Radius:** 0.5rem (8px) for buttons, inputs, and small cards.
- **Large Radius:** 1rem (16px) for main content containers and image masks.
- **Images:** All food photography should feature soft rounded corners to match the UI, avoiding sharp 90-degree angles which feel too industrial.

## Components

### Buttons
- **Primary:** Soft Terracotta background with White text. Rounded (0.5rem). High-contrast Espresso border only on hover for tactile feedback.
- **Secondary:** Transparent background with an Espresso border and Espresso text.

### Cards
- **Product Card:** Cream background with a subtle Level 1 shadow. Image at the top with a 1rem radius. Title in Playfair Display (Headline SM) and price in Montserrat (Body MD).

### Inputs & Selects
- Minimalist style. Espresso bottom-border only, or a very light Espresso outline. Active states should use the Soft Sage Green for the focus ring to provide a gentle "success" feel.

### Lists
- **Menu Items:** Use a classic dotted leader between the item name (Playfair) and price (Montserrat). This reinforces the high-end café/bistro heritage.

### Chips & Badges
- Used for dietary tags (e.g., "Vegan," "Gluten-Free"). Soft Sage Green background with Deep Espresso text. Fully rounded (pill-shaped).

### Imagery
- Photography should be high-key and warm, featuring natural textures like linen, wood, and stone. Use high-contrast editorial spacing between images and text blocks.