"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import { ADMIN_EVENT, type AdminRequest } from "./events";
import { isUnlocked } from "./unlock";

// The dialog (form, validation, strings) is a separate chunk fetched on the first click only.
const ProductDialog = lazy(() => import("./ProductDialog"));

/** Mounted once in the app frame: tiny listener, no admin code until the owner opens the dialog. */
export function ProductAdminHost() {
  const [req, setReq] = useState<AdminRequest | null>(null);
  useEffect(() => {
    const on = (e: Event) => {
      if (isUnlocked()) setReq((e as CustomEvent<AdminRequest>).detail); // owner-only
    };
    window.addEventListener(ADMIN_EVENT, on);
    return () => window.removeEventListener(ADMIN_EVENT, on);
  }, []);
  if (!req) return null;
  return (
    <Suspense fallback={null}>
      <ProductDialog request={req} onClose={() => setReq(null)} />
    </Suspense>
  );
}
