import catalogue from '../../../cafe-backend/prisma/catalogue.json';
import type { MenuItem } from '@/types/api';

export const houseMenu = catalogue;

export const menuCategoryKey = (name: string) =>
  catalogue.find((category) => category.name === name)?.key ??
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const featuredMenu = [
  catalogue[0]!.items[0]!,
  catalogue[1]!.items[0]!,
  catalogue[3]!.items[1]!,
];

export function toCartItem(item: Pick<MenuItem, 'id' | 'name' | 'price' | 'image'>) {
  return { menuItemId: item.id, name: item.name, price: item.price, image: item.image };
}
