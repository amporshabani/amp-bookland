import { User } from "@/shared/types";

export interface VerifyOtpResponse {
  isNewUser: boolean;
  user: User;
}

export interface CompleteProfileResponse {
  user: User;
}


