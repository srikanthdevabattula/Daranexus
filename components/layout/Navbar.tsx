
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { NAV_LINKS } from "@/constants/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scrolling for floating navbar appearance
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Determine whether a navigation link matches the current route
  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  };

  // Close mobile menu when Escape is pressed
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Handle section navigation
  const handleNavigation = () => {
    setIsOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed top-4 left-0 right-0 z-50 px-4 md:top-6"
    >
      <nav
        aria-label="Main navigation"
        className={`
          relative mx-auto max-w-7xl
          flex items-center justify-between
          rounded-full border border-white/80
          px-4 py-3 md:px-6
          backdrop-blur-xl
          transition-all duration-500
          ${
            scrolled
              ? "bg-white/95 shadow-lg shadow-slate-200/50"
              : "bg-white/75 shadow-sm"
          }
        `}
      >
        {/* Brand logo */}
        <Link
          href="/"
          prefetch={true}
          onClick={handleNavigation}
          className="flex shrink-0 items-center gap-2"
        >
          <Image
            src="/logo.png"
            alt=""
            width={42}
            height={42}
            preload
            className="object-contain"
          />

          <span className="font-heading text-xl font-extrabold tracking-tight text-primary">
            DARA{" "}
            <span className="text-foreground">NEXUS</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch={true}
                onClick={handleNavigation}
                aria-current={active ? "page" : undefined}
                className={`
                  relative py-2 text-sm font-medium
                  transition-colors duration-300
                  hover:text-primary
                  ${
                    active
                      ? "text-primary"
                      : "text-text-secondary"
                  }
                `}
              >
                {link.label}

                {active && (
                  <motion.span
                    layoutId="active-nav-indicator"
                    className="
                      absolute -bottom-1 left-1/2
                      h-1.5 w-1.5 -translate-x-1/2
                      rounded-full bg-primary
                    "
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 30,
                    }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Desktop inquiry button */}
        <motion.div
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="hidden lg:flex"
        >
          <Link
            href="/contact#inquiry"
            prefetch={true}
            onClick={handleNavigation}
            className="
              group flex items-center gap-3
              rounded-full bg-foreground
              px-6 py-3 text-sm font-semibold
              text-white transition-colors
              hover:bg-primary
            "
          >
            Let&apos;s Talk

            <ArrowUpRight
              size={17}
              className="
                transition-transform duration-300
                group-hover:translate-x-0.5
                group-hover:-translate-y-0.5
              "
            />
          </Link>
        </motion.div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={
            isOpen ? "Close navigation" : "Open navigation"
          }
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="
            flex h-11 w-11 items-center justify-center
            rounded-full bg-background-secondary
            text-foreground lg:hidden
          "
        >
          {isOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {/* Mobile navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="
                absolute left-0 right-0 top-full mt-3
                rounded-3xl border border-border
                bg-white/95 p-5 shadow-xl
                backdrop-blur-xl lg:hidden
              "
            >
              <div className="flex flex-col gap-2">
                {NAV_LINKS.map((link, index) => {
                  const active = isActive(link.href);

                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.05,
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={handleNavigation}
                        aria-current={active ? "page" : undefined}
                        className={`
                          block rounded-xl px-4 py-3
                          text-base font-medium
                          transition-colors
                          hover:bg-background-secondary
                          ${
                            active
                              ? "bg-background-secondary text-primary"
                              : "text-foreground"
                          }
                        `}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}

                <Link
                  href="/contact#inquiry"
                  onClick={handleNavigation}
                  className="
                    mt-3 flex items-center justify-center
                    gap-3 rounded-full bg-foreground
                    px-6 py-4 font-semibold text-white
                  "
                >
                  Let&apos;s Talk
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
