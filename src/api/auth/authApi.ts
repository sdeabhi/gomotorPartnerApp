import axiosInstance from '../axiosInstance';

export interface RegisterPartnerData {
  partnerTypeId: string; // MongoDB ID for the partner type (e.g., Individual or Company)
  roleId: string;        // MongoDB ID for the role (e.g., Car Cleaner, NCSP)
  mobile: string;        // 10-digit mobile number
  gstNumber?: string;    // Optional for individual, required for company
}

export const getPartnerTypes = async () => {
  const response = await axiosInstance.get('/partner-types');
  return response.data;
};

export const getPartnerRoles = async () => {
  const response = await axiosInstance.get('/roles-permissions/public/partner-roles');
  return response.data;
};

export const registerPartner = async (data: RegisterPartnerData) => {
  try {
    const response = await axiosInstance.post('/auth/register-partner', data);
    return response.data;
  } catch (error) {
    console.error('Error registering partner:', error);
    throw error;
  }
};

export const verifyRegistrationOtp = async (mobile: string, otp: string) => {
  try {
    const response = await axiosInstance.post('/auth/verify-registration-otp', { mobile, otp });
    return response.data;
  } catch (error) {
    console.error('Error verifying OTP:', error);
    throw error;
  }
};
export interface FullRegistrationData {
  firstName: string;
  lastName: string;
  addressLine1: string;
  addressLine2: string;
  landmark: string;
  pincode: string;
  city: string;
  state: string;
  workType: 'full-time' | 'part-time';
  servicePincode: string;
  apartmentsToServe: string[];
  photo: string;
  idProofType: string;
  idProofNumber: string;
  idProofUrl: string;
  referenceSource: string;
}

export const submitFullRegistration = async (data: FullRegistrationData) => {
  try {
    const response = await axiosInstance.post('/partner-registration/submit-full', data);
    return response.data;
  } catch (error) {
    console.error('Error submitting full registration:', error);
    throw error;
  }
};

export const partnerLogin = async (mobile: string) => {
  try {
    const response = await axiosInstance.post('/auth/partner-login', { mobile });
    return response.data;
  } catch (error) {
    console.error('Error in partner login:', error);
    throw error;
  }
};

export const verifyPartnerLogin = async (mobile: string, otp: string) => {
  try {
    const response = await axiosInstance.post('/auth/verify-partner-login', { mobile, otp });
    return response.data;
  } catch (error) {
    console.error('Error verifying partner login:', error);
    throw error;
  }
};

export const partnerLogout = async () => {
  try {
    const response = await axiosInstance.post('/auth/logout');
    return response.data;
  } catch (error) {
    console.error('Error in partner logout:', error);
    throw error;
  }
};

export const getClusters = async () => {
  try {
    const response = await axiosInstance.get('/cluster/public/list');
    return response.data;
  } catch (error) {
    console.error('Error fetching clusters:', error);
    throw error;
  }
};

export const getPartnerProfile = async () => {
  try {
    const response = await axiosInstance.get('/partner-registration/profile');
    return response.data;
  } catch (error) {
    console.error('Error fetching partner profile:', error);
    throw error;
  }
};
