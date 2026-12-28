import { houseMenu } from '@/data/houseMenu';

export function getProductImageUrl(name: string, backendImage?: string | null): string {
  const supplied = backendImage?.trim();
  if (supplied && supplied !== '[IMAGE]' && supplied !== 'placeholder') return supplied;

  const featuredPhoto = houseMenu.flatMap(({ items }) => items).find(
    (item) => item.name.toLowerCase() === name.trim().toLowerCase() && item.image,
  )?.image;
  return featuredPhoto || '/products/placeholder.svg';
}
