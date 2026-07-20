import { MenuIcon } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router";

import { ProductsMenu } from "~/components/products-menu";
import { Button } from "~/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "~/components/ui/sheet";
import { getCompanyName } from "~/lib/company";
import { products } from "~/lib/products";
import { cn } from "~/lib/utils";

export function SiteHeader() {
  const companyName = getCompanyName();
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);

  return (
    <header
      className={cn(
        "z-40 w-full",
        isHome
          ? "absolute inset-x-0 top-0"
          : "sticky top-0 border-b border-border/70 bg-background/85 backdrop-blur-md"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          className={cn(
            "font-heading text-lg font-semibold tracking-tight transition-colors",
            isHome ? "text-white" : "text-foreground"
          )}
        >
          {companyName}
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <ProductsMenu
            className={cn(
              isHome
                ? "text-white/90 hover:bg-white/10 hover:text-white"
                : "text-foreground/70 hover:text-foreground"
            )}
          />
          <Button
            variant="ghost"
            render={<Link to="/contact" />}
            nativeButton={false}
            className={cn(
              isHome
                ? "text-white/90 hover:bg-white/10 hover:text-white"
                : "text-foreground/70 hover:text-foreground"
            )}
          >
            Contact
          </Button>
          <Button
            render={<Link to="/contact" />}
            nativeButton={false}
            className={cn(
              "ml-2",
              isHome && "bg-white text-foreground hover:bg-white/90"
            )}
          >
            Talk to us
          </Button>
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "md:hidden",
                  isHome
                    ? "text-white hover:bg-white/10"
                    : "text-foreground"
                )}
                aria-label="Open menu"
              />
            }
          >
            <MenuIcon />
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(100%,20rem)]">
            <SheetHeader>
              <SheetTitle className="font-heading">{companyName}</SheetTitle>
            </SheetHeader>
            <div className="mt-6 flex flex-col gap-4 px-4">
              <div>
                <p className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  Products
                </p>
                <ul className="flex flex-col gap-1">
                  {products.map((product) => (
                    <li key={product.slug}>
                      <Link
                        to={product.url}
                        className="block rounded-md px-2 py-2 text-sm font-medium hover:bg-muted"
                        onClick={() => setOpen(false)}
                      >
                        {product.name}
                        <span className="mt-0.5 block text-xs font-normal text-muted-foreground">
                          {product.category}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to="/contact"
                className="rounded-md px-2 py-2 text-sm font-medium hover:bg-muted"
                onClick={() => setOpen(false)}
              >
                Contact
              </Link>
              <Button render={<Link to="/contact" />} nativeButton={false} onClick={() => setOpen(false)}>
                Talk to us
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
