export interface LoginFormState {
  errors?: {
    username?: string[];
    password?: string[];
    root?: string;
  };
  success?: boolean;
}
