import { useMutation } from "@tanstack/react-query";
import { requestOtpApi } from "../api/api";

export function useRequestOtpMutation() {
  return useMutation({
    mutationFn: requestOtpApi,
  });
}
