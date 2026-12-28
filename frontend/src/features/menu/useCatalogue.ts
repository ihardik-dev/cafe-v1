import { useQuery } from '@tanstack/react-query';
import { getMenuItems } from '@/api/menu';

export function useCatalogue() {
  return useQuery({ queryKey: ['menu'], queryFn: () => getMenuItems(), retry: 1 });
}
