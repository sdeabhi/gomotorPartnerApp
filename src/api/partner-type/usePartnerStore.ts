import { create } from 'zustand';
import { getPartnerTypes, PartnerType } from './partnerApi';

interface PartnerStore {
  partnerTypes: PartnerType[];
  isLoading: boolean;
  error: string | null;
  fetchPartnerTypes: () => Promise<void>;
}

export const usePartnerStore = create<PartnerStore>((set) => ({
  partnerTypes: [],
  isLoading: false,
  error: null,
  fetchPartnerTypes: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await getPartnerTypes();
      set({ partnerTypes: data, isLoading: false });
    } catch (err: any) {
      set({ error: err.message || 'Failed to fetch partner types', isLoading: false });
    }
  },
}));
