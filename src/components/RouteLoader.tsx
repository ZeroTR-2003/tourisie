"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function RouteLoader() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const prevPath = useRef<string>(pathname);

  useEffect(() => {
    if (prevPath.current !== pathname) {
      prevPath.current = pathname;
      setShow(true);
      const t = setTimeout(() => setShow(false), 2000); // 2s
      return () => clearTimeout(t);
    }
  }, [pathname]);

  if (!show) return null;
  return (
    <div className="fixed inset-0 z-[55] grid place-items-center bg-sand-50/70 backdrop-blur-sm">
      <span className="loader" aria-hidden />
      <span className="sr-only">Loading…</span>
    </div>
  );
}
