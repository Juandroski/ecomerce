"use client";

import Link from "next/link";
import { CartButton } from "@/components/CartButton";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { QuickThemeSelector } from "@/components/QuickThemeSelector";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-foreground transition-colors hover:text-primary"
        >
          E-commerce
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <Link
            href="/products"
            className="text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            Productos
          </Link>
          <Link
            href="/categories"
            className="text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            Categorías
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Theme Switcher - Desktop (con dropdown completo) */}
          <div className="hidden md:block">
            <ThemeSwitcher />
          </div>

          {/* Quick Theme Selector - Mobile (botones compactos) */}
          <div className="block md:hidden">
            <QuickThemeSelector />
          </div>

          {/* Search Button (placeholder for future) */}
          <button
            className="hidden rounded-lg p-2 text-foreground transition-colors hover:bg-muted sm:block"
            aria-label="Buscar"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>

          {/* Cart Button */}
          <CartButton />

          {/* User Button (placeholder for future) */}
          <button
            className="hidden rounded-lg p-2 text-foreground transition-colors hover:bg-muted sm:block"
            aria-label="Cuenta"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
