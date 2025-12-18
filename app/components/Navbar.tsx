"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

import ShoppingCart from "./ShoppingCart";
import { Loader2 } from "lucide-react";
import { Suspense } from "react";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
  isActive: boolean;
};

const NavLink = ({ href, children, isActive }: NavLinkProps) => {
  return (
    <Link
      href={href}
      className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 hover:text-amber-400 ${
        isActive ? "text-amber-400" : "text-zinc-300"
      }`}
    >
      {children}
      {isActive && (
        <span className="absolute bottom-0 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-amber-400" />
      )}
    </Link>
  );
};

const NAV_LINKS = [{ href: "/", label: "Products" }];

const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="flex items-center gap-2 text-xl font-bold tracking-tight text-white transition-opacity hover:opacity-80"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-amber-400 to-orange-500 text-sm font-black text-zinc-900">
                E
              </span>
              <span className="hidden sm:inline">Shop</span>
            </Link>

            <ul className="hidden items-center gap-1 md:flex">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <NavLink
                    href={link.href}
                    isActive={
                      link.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(link.href)
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
          <Suspense
            fallback={
              <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
            }
          >
            <ShoppingCart />
          </Suspense>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
