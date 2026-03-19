

export interface VendorProfile {
  uid: string;           // Matches Firebase Auth UID
  email: string;         // Vendor's login email
  storeName: string;     // Name of the business
  storeAddress: string;  // Physical location
  phoneNumber: string;   // Business contact
  nin: string;           // National Identification Number
  role: 'vendor';        // Hardcoded as 'vendor'
  logoUrl?: string;      // Optional: Store logo
  isVerified: boolean;   // To track if NIN/Store is approved
  createdAt: string;     // Registration timestamp
}

export interface User{
  uid: string;
  email: string;
  name: string;
  role: 'user';
  createdAt: string;
}