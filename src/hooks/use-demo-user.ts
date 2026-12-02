"use client";

import { useSyncExternalStore } from "react";
import { getDemoUserSnapshot, subscribeDemoUser } from "@/lib/mock-auth";

export function useDemoUser() {
  return useSyncExternalStore(subscribeDemoUser, getDemoUserSnapshot, () => null);
}
