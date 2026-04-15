import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface AuthState {
  partnerTypeId: string | null;
  partnerType: string | null; // 'individual' | 'company'
  mobile: string | null;
  gstNumber: string | null;
  roleId: string | null;
  token: string | null;
  firstName: string | null;
  lastName: string | null;
  registrationStep: number | null;
  approvalStatus: 'pending' | 'approved' | 'rejected' | null;

  // Actions
  setPartnerType: (id: string, type: string) => void;
  setMobile: (mobile: string) => void;
  setGstNumber: (gstNumber: string) => void;
  setRoleId: (roleId: string) => void;
  setToken: (token: string | null) => void;
  setUserData: (data: { firstName: string; lastName: string; registrationStep: number; approvalStatus?: 'pending' | 'approved' | 'rejected' | null }) => void;
  clearRegistrationData: () => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      partnerTypeId: null,
      partnerType: null,
      mobile: null,
      gstNumber: null,
      roleId: null,
      token: null,
      firstName: null,
      lastName: null,
      registrationStep: null,
      approvalStatus: null,

      setPartnerType: (id, type) => set({ partnerTypeId: id, partnerType: type }),
      setMobile: (mobile) => set({ mobile }),
      setGstNumber: (gstNumber) => set({ gstNumber }),
      setRoleId: (roleId) => set({ roleId }),
      setToken: (token) => set({ token }),
      setUserData: (data) => set({
        firstName: data.firstName,
        lastName: data.lastName,
        registrationStep: data.registrationStep,
        approvalStatus: data.approvalStatus ?? null
      }),
      clearRegistrationData: () => set({
        partnerTypeId: null,
        partnerType: null,
        gstNumber: null,
        roleId: null,
        firstName: null,
        lastName: null,
        registrationStep: null,
        approvalStatus: null,
      }),
      logout: () => set({
        partnerTypeId: null,
        partnerType: null,
        mobile: null,
        gstNumber: null,
        roleId: null,
        token: null,
        firstName: null,
        lastName: null,
        registrationStep: null,
        approvalStatus: null,
      }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
