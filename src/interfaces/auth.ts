export interface AuthStateInterface {
    isLoggedIn: boolean;
    userEmail: string | null;
    loading: boolean;
    error: string | null;
  }