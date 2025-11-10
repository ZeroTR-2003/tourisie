"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getLandmarkBySlug } from "@/lib/cms";

export default function Breadcrumbs() {
  const pathname = usePathname();
  
  if (pathname === "/") return null;
  
  const segments = pathname.split("/").filter(Boolean);
  const breadcrumbs = [{ label: "Home", href: "/" }];
  
  if (segments[0] === "landmarks") {
    breadcrumbs.push({ label: "Landmarks", href: "/landmarks" });
    
    if (segments[1]) {
      const landmark = getLandmarkBySlug(segments[1]);
      if (landmark) {
        breadcrumbs.push({ 
          label: landmark.title, 
          href: `/landmarks/${segments[1]}` 
        });
      }
    }
  } else if (segments[0] === "about") {
    breadcrumbs.push({ label: "About", href: "/about" });
  }
  
  return (
    <nav 
      className="bg-white/80 backdrop-blur-sm border-b border-black/5 py-3 sticky top-0 z-30"
      aria-label="Breadcrumb"
    >
      <div className="container">
        <ol className="flex items-center gap-2 text-sm">
          {breadcrumbs.map((crumb, i) => (
            <li key={crumb.href} className="flex items-center gap-2">
              {i === breadcrumbs.length - 1 ? (
                <span className="text-accent font-medium">{crumb.label}</span>
              ) : (
                <>
                  <Link 
                    href={crumb.href}
                    className="text-muted-700 hover:text-accent transition-colors cursor-pointer"
                  >
                    {crumb.label}
                  </Link>
                  <svg 
                    className="w-4 h-4 text-muted-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}