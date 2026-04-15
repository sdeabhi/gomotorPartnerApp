import axiosInstance from '../axiosInstance';

export interface PartnerType {
  _id: string;
  partnerType: 'individual' | 'company' | string;
  name: string;
  icon: string;
  isActive: boolean;
  id: string;
  // Other fields from API
  createdAt: string;
  updatedAt: string;
}

export interface PartnerTypeResponse {
  code: number;
  status: boolean;
  message: string;
  data: {
    list: PartnerType[];
    count: number;
  };
}

export const getPartnerTypes = async (): Promise<PartnerType[]> => {
  try {
    const response = await axiosInstance.get<PartnerTypeResponse>('/partner-types');
    return response.data.data.list;
  } catch (error) {
    console.error('Error fetching partner types:', error);
    throw error;
  }
};
