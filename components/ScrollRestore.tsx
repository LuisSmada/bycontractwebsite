"use client";

import { restoreScrollAnchor } from "@/lib/scroll";
import { useEffect } from "react";

export const ScrollRestore = ({ locale }: { locale: string }) => {
  useEffect(() => {
    restoreScrollAnchor();
  }, [locale]);

  return null;
};
