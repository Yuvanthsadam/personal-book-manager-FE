import { LoginPayload, RegisterPayload, User } from "./auth";

export interface AuthContextType {
  user: User | null;
  loading: boolean;

  login: (data: LoginPayload) => Promise<void>;

  register: (
    data: RegisterPayload
  ) => Promise<void>;

  logout: () => void;

  setUser: React.Dispatch<
    React.SetStateAction<User | null>
  >;
}