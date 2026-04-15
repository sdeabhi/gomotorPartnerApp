import { create } from 'zustand';

interface RegistrationData {
  title: string;
  userName: string;
  addressLine1: string;
  addressLine2: string;
  landmark: string;
  pincode: string;
  city: string;
  state: string;
  workType: 'full-time' | 'part-time';
  servicePincode: string;
  apartmentsToServe: string[];
  photo: string | null;
  idProofType: string;
  idProofUrl: string | null;
  referenceSource: string;
}

interface RegistrationState {
  formData: RegistrationData;
  setField: <K extends keyof RegistrationData>(field: K, value: RegistrationData[K]) => void;
  resetForm: () => void;
}

const initialData: RegistrationData = {
  title: 'Mr.',
  userName: '',
  addressLine1: '',
  addressLine2: '',
  landmark: '',
  pincode: '',
  city: '',
  state: '',
  workType: 'full-time',
  servicePincode: '',
  apartmentsToServe: [],
  photo: null,
  idProofType: '',
  idProofUrl: null,
  referenceSource: '',
};

export const useRegistrationStore = create<RegistrationState>((set) => ({
  formData: initialData,
  setField: (field, value) =>
    set((state) => ({
      formData: { ...state.formData, [field]: value },
    })),
  resetForm: () => set({ formData: initialData }),
}));
