"use client";
import { useEffect } from "react";
import { useAdmin } from "../AdminProvider";
export function useUnsavedChanges(dirty: boolean) {
  const { setDirty } = useAdmin();
  useEffect(() => {
    setDirty(dirty);
    return () => setDirty(false);
  }, [dirty, setDirty]);
}
