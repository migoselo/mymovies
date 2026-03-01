// Utility untuk membuat class Tailwind responsif secara otomatis
export function responsiveClass(base, variants = {}) {
  return [
    base,
    variants.sm && `sm:${variants.sm}`,
    variants.md && `md:${variants.md}`,
    variants.lg && `lg:${variants.lg}`,
    variants.xl && `xl:${variants.xl}`,
  ].filter(Boolean).join(' ');
}
