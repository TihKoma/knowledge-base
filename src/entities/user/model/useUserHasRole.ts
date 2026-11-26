import { type UserRole } from '../api';

import { useUserStore } from './useUserStore';

export const useUserHasRole = (role: UserRole) => {
  return useUserStore((state) => state.data?.roles.has(role) ?? false);
};
