"use client";

import { Show, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { Menu } from "lucide-react";
import { AppbuilderLogo } from "@/components/brand/appbuilder-logo";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/ui/mode-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#audience", label: "Who it's for" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

/**
 * Floating glass navigation for the marketing home page.
 *
 * Keeps the existing pill styling from the app shell while adding section
 * anchors, auth-aware calls to action, a theme picker, and a compact mobile
 * menu.
 */
export function GlassNavbar() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav className="pointer-events-auto flex h-14 w-full max-w-5xl items-center justify-between gap-2 rounded-full border border-border/50 bg-background/70 px-3 shadow-sm backdrop-blur-xl supports-backdrop-filter:bg-background/50 sm:px-4">
        <Link href="/" className="flex shrink-0 items-center" aria-label="Appbuilder home">
          <AppbuilderLogo className="gap-2" />
        </Link>

        <div className="hidden items-center gap-0.5 md:flex">
          {NAV_LINKS.map((link) => (
            <Button
              key={link.href}
              asChild
              variant="ghost"
              size="sm"
              className="rounded-full font-medium text-muted-foreground hover:text-foreground"
            >
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div className="hidden sm:block">
            <ModeToggle />
          </div>

          <Show when="signed-out">
            <Button
              asChild
              variant="ghost"
              size="sm"
              className="hidden rounded-full sm:inline-flex"
            >
              <Link href="/sign-in">Sign in</Link>
            </Button>
            <Button asChild size="sm" className="rounded-full">
              <Link href="/sign-in">
                <span className="hidden sm:inline">Start building</span>
                <span className="sm:hidden">Start</span>
              </Link>
            </Button>
          </Show>

          <Show when="signed-in">
            <Button
              asChild
              variant="outline"
              size="sm"
              className="hidden rounded-full sm:inline-flex"
            >
              <Link href="/#build">New project</Link>
            </Button>
            <UserButton />
          </Show>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                className="rounded-full md:hidden"
                aria-label="Open navigation menu"
              >
                <Menu />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              {NAV_LINKS.map((link) => (
                <DropdownMenuItem key={link.href} asChild>
                  <Link href={link.href}>{link.label}</Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <Show when="signed-out">
                <DropdownMenuItem asChild>
                  <Link href="/sign-in">Sign in</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/sign-in">Start building</Link>
                </DropdownMenuItem>
              </Show>
              <Show when="signed-in">
                <DropdownMenuItem asChild>
                  <Link href="/#build">New project</Link>
                </DropdownMenuItem>
              </Show>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </nav>
    </header>
  );
}
