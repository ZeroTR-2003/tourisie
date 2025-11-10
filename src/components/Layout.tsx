"use client";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { StaggeredMenu } from "@/components/StaggeredMenu";
import Breadcrumbs from "@/components/Breadcrumbs";
import RouteLoader from "@/components/RouteLoader";

export default function Layout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  
  const menuItems = [
    { label: 'Home', ariaLabel: 'Navigate to Home', link: '/' },
    { label: 'Landmarks', ariaLabel: 'Navigate to Landmarks', link: '/landmarks' },
    { label: 'About', ariaLabel: 'Navigate to About', link: '/about' },
  ];

  const socials = [
    { label: 'GitHub', link: 'https://github.com/' },
    { label: 'Twitter', link: 'https://twitter.com/' },
    { label: 'LinkedIn', link: 'https://www.linkedin.com/' },
  ];

  return (
    <div className="min-h-screen bg-sand-50 text-brand-900">
      <StaggeredMenu 
        items={menuItems}
        socialItems={socials}
        displaySocials={true}
        isFixed={true}
        displayItemNumbering={true}
        logoUrl="/logo.png"
        position="right"
        accentColor="#d97706"
        colors={['#f8e6cc','#f5d7b2','#f1c27d']}
        menuButtonColor="#8b6f47"
        openMenuButtonColor="#8b6f47"
      />
      <Breadcrumbs />
      <RouteLoader />
      <AnimatePresence mode="wait">
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 12, clipPath: 'inset(0 0 100% 0 round 16px)' }}
          animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0 round 16px)' }}
          exit={{ opacity: 0, y: -10, clipPath: 'inset(0 0 100% 0 round 16px)' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <footer className="border-t border-black/5 py-12 text-sm text-muted-700 bg-white">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Windhoek Virtual Tour</p>
          <p className="opacity-70">Discover Namibia&apos;s Capital City</p>
        </div>
      </footer>
    </div>
  );
}
