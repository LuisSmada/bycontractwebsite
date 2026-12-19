"use client";

import {
  CURRENCY_COOKIE,
  currencyFromTimeZone,
  type Currency,
} from "@/lib/currency";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface ICurrencyTimeZoneSync {
  current: Currency;
}

// Quand l'hébergeur ne donne pas le pays du visiteur, le fuseau horaire du navigateur fixe la devise (mémorisée ensuite).
export const CurrencyTimeZoneSync = ({ current }: ICurrencyTimeZoneSync) => {
  const router = useRouter();

  useEffect(() => {
    const fromTimeZone = currencyFromTimeZone(
      Intl.DateTimeFormat().resolvedOptions().timeZone,
    );
    if (!fromTimeZone || fromTimeZone === current) return;

    document.cookie = `${CURRENCY_COOKIE}=${fromTimeZone}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  }, [current, router]);

  return null;
};
