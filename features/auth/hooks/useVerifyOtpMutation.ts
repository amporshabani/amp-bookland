"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { verifyOtpApi } from "../api/api";

export function useVerifyOtpMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: verifyOtpApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth-user"] });
    },
  });
}
