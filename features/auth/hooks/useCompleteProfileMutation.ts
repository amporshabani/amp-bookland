"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { completeProfileApi } from "../api/api";

export function useCompleteProfileMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: completeProfileApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth-user"] });
    },
  });
}
