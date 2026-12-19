const PRODUCT_IMAGE_MAP = {
  'damask rose dew serum': {
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80',
    badge: 'BESTSELLER',
    shades: ['30ml Dropper', '50ml Luxe'],
  },
  'cloud whipped moisturizer': {
    image: 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=700&q=80',
    badge: 'TOP RATED',
    shades: ['50ml Jar', '100ml Refill'],
  },
  'pearl glow niacinamide drops': {
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80',
    badge: 'NEW',
    shades: ['30ml', '50ml'],
  },
  'silk petal lip tint': {
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80',
    badge: 'BESTSELLER',
    shades: ['Berry Blush', 'Petal Rose', 'Soft Fig'],
  },
  'velvet honey lip oil': {
    image: 'https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=700&q=80',
    badge: 'TRENDING',
    shades: ['Honey Clear', 'Peach Nectar', 'Cherry Glaze'],
  },
  'rose quartz peptide balm': {
    image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&w=700&q=80',
    badge: 'NEW',
    shades: ['Unscented', 'Rose Tea', 'Vanilla'],
  },
  'maison velvet lipstick': {
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80',
    badge: 'ICON',
    shades: ['Rosewood', 'Dusty Mauve', 'Velvet Red'],
  },
  'dewy blush stick - peony': {
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80',
    badge: 'BESTSELLER',
    shades: ['Peony', 'Coral Flush', 'Plum Berry'],
  },
  'satin radiance skin tint': {
    image: 'https://images.unsplash.com/photo-1631730486572-226d1f595b68?auto=format&fit=crop&w=700&q=80',
    badge: 'NEW',
    shades: ['Porcelain', 'Sand', 'Warm Honey', 'Deep Amber'],
  },
  'peony & blush eau de parfum': {
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80',
    badge: 'LUXE PICK',
    shades: ['30ml Spray', '50ml Spray', '100ml Spray'],
  },
  'vanilla cashmere body mist': {
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80',
    badge: 'TRENDING',
    shades: ['100ml', '250ml'],
  },
  'rosewater hair & body mist': {
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=80',
    badge: 'PURE',
    shades: ['100ml', '200ml'],
  },
};

const FALLBACK_GALLERY = [
  'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80',
];

export function getProductMedia(product) {
  const key = (product?.name || '').toLowerCase().trim();
  if (PRODUCT_IMAGE_MAP[key]) return PRODUCT_IMAGE_MAP[key];

  const fallbackIndex = Math.abs((product?.id || key.length) % FALLBACK_GALLERY.length);
  return {
    image: product?.imageUrl || FALLBACK_GALLERY[fallbackIndex],
    badge: product?.category || 'NEW',
    shades: ['Standard Size'],
  };
}

export const CATEGORY_TILES = [
  {
    name: 'Skincare',
    tagline: 'Glass-skin serums & creams',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Lip Care',
    tagline: 'Tints, oils & peptide balms',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Makeup',
    tagline: 'Velvet lips & dewy blushes',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80',
  },
  {
    name: 'Fragrance',
    tagline: 'Soft florals & warm mists',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80',
  },
];