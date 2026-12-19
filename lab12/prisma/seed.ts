import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const products = [
  {
    name: 'Damask Rose Dew Serum',
    price: 42.0,
    category: 'Skincare',
    description: 'Cold-pressed rosehip & squalane facial oil for instant glass-skin luminosity.',
  },
  {
    name: 'Cloud Whipped Moisturizer',
    price: 38.5,
    category: 'Skincare',
    description: 'Barrier-repairing ceramide gel-cream that delivers 72-hour featherlight hydration.',
  },
  {
    name: 'Pearl Glow Niacinamide Drops',
    price: 34.0,
    category: 'Skincare',
    description: 'Brightening serum infused with 5% niacinamide and micro-pearl reflectors.',
  },
  {
    name: 'Silk Petal Lip Tint',
    price: 24.0,
    category: 'Lip Care',
    description: 'Weightless sheer berry stain enriched with shea butter and vitamin E.',
  },
  {
    name: 'Velvet Honey Lip Oil',
    price: 22.0,
    category: 'Lip Care',
    description: 'High-shine, non-sticky botanical lip oil with jojoba and sweet almond.',
  },
  {
    name: 'Rose Quartz Peptide Balm',
    price: 18.0,
    category: 'Lip Care',
    description: 'Plumping overnight lip mask with hyaluronic filling spheres.',
  },
  {
    name: 'Maison Velvet Lipstick',
    price: 29.99,
    category: 'Makeup',
    description: 'Soft-matte rosewood pigment with a blurred, cushion-comfort finish.',
  },
  {
    name: 'Dewy Blush Stick - Peony',
    price: 26.0,
    category: 'Makeup',
    description: 'Buildable cream blush that melts seamlessly into bare skin or foundation.',
  },
  {
    name: 'Satin Radiance Skin Tint',
    price: 36.0,
    category: 'Makeup',
    description: 'Sheer-to-medium breathable coverage with botanical hydration.',
  },
  {
    name: 'Peony & Blush Eau de Parfum',
    price: 78.0,
    category: 'Fragrance',
    description: 'Delicate floral blend of white peony, pink peppercorn, and warm cashmere.',
  },
  {
    name: 'Vanilla Cashmere Body Mist',
    price: 32.0,
    category: 'Fragrance',
    description: 'Soft everyday mist with whipped vanilla, amberwood, and almond blossom.',
  },
  {
    name: 'Rosewater Hair & Body Mist',
    price: 28.0,
    category: 'Fragrance',
    description: 'Refreshing hydrosol spritz distilled from organic Bulgarian rose petals.',
  },
];

async function main() {
  const existing = await prisma.product.count();
  if (existing >= 8) {
    console.log(`Database already has ${existing} products. Skipping seed.`);
    return;
  }

  for (const item of products) {
    await prisma.product.create({ data: item });
  }
  console.log(`Seeded ${products.length} Maison Glow beauty products.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });