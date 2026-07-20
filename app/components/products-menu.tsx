import {
  ArrowUpRight,
  BrainCircuit,
  ChevronDownIcon,
  Code2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { products } from "~/lib/products";

const CLOSE_DELAY_MS = 120;

function productIcon(category: string) {
  if (category === "AI tools") return BrainCircuit;
  if (category === "Security") return ShieldCheck;
  return Code2;
}

export function ProductsMenu({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function clearCloseTimeout() {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  }

  function openMenu() {
    clearCloseTimeout();
    setOpen(true);
  }

  function scheduleClose() {
    clearCloseTimeout();
    closeTimeoutRef.current = setTimeout(() => {
      setOpen(false);
      closeTimeoutRef.current = null;
    }, CLOSE_DELAY_MS);
  }

  useEffect(() => {
    return () => clearCloseTimeout();
  }, []);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            className={className}
            onMouseEnter={openMenu}
            onMouseLeave={scheduleClose}
          />
        }
      >
        Products
        <motion.span
          animate={{ rotate: open && !reduceMotion ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="inline-flex"
        >
          <ChevronDownIcon className="size-3.5 opacity-60" />
        </motion.span>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={10}
        onMouseEnter={openMenu}
        onMouseLeave={scheduleClose}
        className="w-108 rounded-2xl border border-white/70 bg-white/95 p-2 shadow-[0_24px_70px_rgba(8,28,42,.18)] ring-1 ring-slate-950/5 backdrop-blur-xl"
      >
        <DropdownMenuGroup>
          <DropdownMenuLabel className="flex items-center justify-between px-3 pt-2 pb-2.5">
            <span className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.14em] text-slate-500 uppercase">
              <Sparkles className="size-3.5 text-primary" />
              Products
            </span>
            <span className="text-[10px] font-normal tracking-normal text-slate-400">
              Built for Professionals
            </span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator className="mx-1 mb-1" />
          {products.map((product, index) => {
            const Icon = productIcon(product.category);

            return (
              <DropdownMenuItem
                key={product.slug}
                className="group/product cursor-pointer items-stretch rounded-xl p-0 focus:bg-sky-50 focus:text-foreground"
                render={
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <motion.span
                  initial={{ opacity: 0, x: reduceMotion ? 0 : -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduceMotion ? 0 : index * 0.05 }}
                  className="flex w-full items-start gap-3.5 p-3"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sky-50 text-primary ring-1 ring-sky-100 transition-transform group-focus/product:scale-105">
                    <Icon className="size-4.5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2">
                      <span className="font-heading text-sm font-semibold text-slate-900">
                        {product.name}
                      </span>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-semibold tracking-wide text-slate-500 uppercase">
                        {product.category}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed whitespace-normal text-slate-500">
                      {product.description}
                    </span>
                  </span>
                  <ArrowUpRight className="mt-1 size-3.5 shrink-0 text-primary/45 transition-transform group-focus/product:-translate-y-0.5 group-focus/product:translate-x-0.5" />
                </motion.span>
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuGroup>

        <DropdownMenuGroup>
          <DropdownMenuSeparator className="mx-1 mt-1" />
          <DropdownMenuItem
            className="group/contact mt-1 cursor-pointer rounded-xl p-0 focus:bg-sky-50 focus:text-foreground"
            render={<Link to="/contact" />}
          >
            <span className="flex w-full items-center justify-between px-3 py-2.5">
              <span>
                <span className="block text-xs font-semibold">
                  Have a developer problem?
                </span>
                <span className="mt-0.5 block text-[11px] text-muted-foreground">
                  Let&apos;s explore what better tooling looks like.
                </span>
              </span>
              <span className="grid size-8 place-items-center rounded-lg bg-slate-100 text-primary transition-transform group-focus/contact:scale-105">
                <ArrowUpRight className="size-3.5" />
              </span>
            </span>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
