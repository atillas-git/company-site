import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  GitFork,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { Link } from "react-router";

import { Button } from "~/components/ui/button";
import { getCompanyName } from "~/lib/company";
import { products } from "~/lib/products";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  const companyName = getCompanyName();
  return [
    { title: companyName },
    {
      name: "description",
      content: `${companyName} builds AI tools, open source software, and security tooling for developers.`,
    },
  ];
}

const focusAreas = [
  { label: "AI-native", icon: BrainCircuit },
  { label: "Open by default", icon: GitFork },
  { label: "Secure at the core", icon: ShieldCheck },
];

function productIcon(category: string) {
  if (category === "AI tools") return BrainCircuit;
  if (category === "Security") return ShieldCheck;
  return Code2;
}

export default function Home() {
  const companyName = getCompanyName();
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.82], [1, 0]);

  const reveal = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.7, ease: "easeOut" as const },
  };

  return (
    <main className="overflow-hidden">
      <section
        ref={heroRef}
        className="relative isolate min-h-dvh overflow-hidden bg-[#071019]"
      >
        <motion.div
          aria-hidden
          className="absolute inset-0 -z-20"
          style={{ y: reduceMotion ? 0 : heroY }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_35%,rgba(30,157,241,0.3),transparent_30%),radial-gradient(circle_at_15%_70%,rgba(72,206,255,0.12),transparent_34%),linear-gradient(145deg,#071019_10%,#0b2131_58%,#061018_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] bg-size-[64px_64px] opacity-25 mask-[linear-gradient(to_bottom,black,transparent_90%)]" />
        </motion.div>

        <motion.div
          aria-hidden
          className="absolute top-[18%] right-[8%] -z-10 size-72 rounded-full border border-cyan-300/15 sm:size-120"
          animate={
            reduceMotion
              ? undefined
              : { rotate: 360, scale: [1, 1.04, 1] }
          }
          transition={{
            rotate: { duration: 35, repeat: Infinity, ease: "linear" },
            scale: { duration: 7, repeat: Infinity, ease: "easeInOut" },
          }}
        >
          <div className="absolute top-1/2 left-1/2 size-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/10" />
          <div className="absolute top-1/2 left-0 size-2 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_24px_6px_rgba(103,232,249,.55)]" />
        </motion.div>

        <motion.div
          className="mx-auto grid min-h-dvh w-full max-w-6xl items-center gap-14 px-4 pt-28 pb-20 sm:px-6 lg:grid-cols-[1.1fr_.9fr]"
          style={{ opacity: reduceMotion ? 1 : heroOpacity }}
        >
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium tracking-wide text-cyan-100 backdrop-blur-md"
            >
              <Sparkles className="size-3.5 text-cyan-300" />
              Software for the people building what is next
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: reduceMotion ? 0 : 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.75, ease: "easeOut" }}
              className="font-heading text-5xl leading-[.94] font-semibold tracking-[-0.045em] text-white sm:text-7xl lg:text-[5.4rem]"
            >
              Build boldly.
              <span className="block bg-linear-to-r from-cyan-200 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                Ship confidently.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.65 }}
              className="mt-7 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {companyName} creates AI tools, open source infrastructure, and
              developer-first security that turn complex engineering into
              focused momentum.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <Button
                size="lg"
                render={<a href="#products" />}
                nativeButton={false}
                className="h-11 bg-white px-5 text-foreground shadow-[0_10px_35px_rgba(255,255,255,.12)] hover:bg-cyan-50"
              >
                Explore our work
                <ArrowDown className="ml-1 size-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                render={<Link to="/contact" />}
                nativeButton={false}
                className="h-11 border-white/15 bg-white/5 px-5 text-white backdrop-blur-md hover:bg-white/10 hover:text-white"
              >
                Talk to the team
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.48, duration: 0.7 }}
              className="mt-12 flex flex-wrap gap-x-6 gap-y-3"
            >
              {focusAreas.map(({ label, icon: Icon }) => (
                <span
                  key={label}
                  className="flex items-center gap-2 text-xs font-medium text-slate-400"
                >
                  <Icon className="size-3.5 text-cyan-300" />
                  {label}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: reduceMotion ? 0 : 40, rotateY: reduceMotion ? 0 : -8 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ delay: 0.25, duration: 0.9, ease: "easeOut" }}
            className="relative hidden perspective-distant lg:block"
          >
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#09131d]/85 shadow-[0_40px_100px_rgba(0,0,0,.45)] backdrop-blur-xl"
            >
              <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-rose-400/80" />
                  <span className="size-2.5 rounded-full bg-amber-300/80" />
                  <span className="size-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[10px] text-slate-500">
                  ~/delta/build
                </span>
              </div>
              <div className="space-y-5 p-6 font-mono text-xs leading-relaxed">
                <p className="text-slate-500">
                  <span className="text-cyan-300">$</span> delta inspect
                  --workspace
                </p>
                {[
                  ["AI context", "indexed", "text-sky-300"],
                  ["Open source", "ready", "text-violet-300"],
                  ["Security", "protected", "text-emerald-300"],
                ].map(([label, state, color], index) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: reduceMotion ? 0 : -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.75 + index * 0.18 }}
                    className="flex items-center justify-between rounded-lg border border-white/6 bg-white/[.035] px-4 py-3"
                  >
                    <span className="text-slate-300">{label}</span>
                    <span className={color}>● {state}</span>
                  </motion.div>
                ))}
                <p className="flex items-center gap-2 text-emerald-300">
                  <span>✓</span> Your stack is ready to ship.
                </p>
              </div>
            </motion.div>
            <div className="absolute -inset-10 -z-10 bg-cyan-400/10 blur-3xl" />
          </motion.div>
        </motion.div>
      </section>

      <section className="border-y border-border/70 bg-white">
        <div className="mx-auto flex w-full max-w-6xl items-center gap-5 overflow-hidden px-4 py-4 text-xs font-semibold tracking-[0.16em] text-foreground/45 uppercase sm:px-6">
          <Terminal className="size-4 shrink-0 text-primary" />
          <div className="flex min-w-max items-center gap-5">
            <span>Designed for developers</span>
            <span className="text-primary/40">◆</span>
            <span>Built in the open</span>
            <span className="text-primary/40">◆</span>
            <span>Secure by design</span>
            <span className="text-primary/40">◆</span>
            <span>Ready for production</span>
          </div>
        </div>
      </section>

      <section
        id="products"
        className="relative bg-[linear-gradient(180deg,#f8fbfd_0%,#eef5f9_100%)] py-24 sm:py-32"
      >
        <div className="absolute top-0 right-0 size-128 translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/5 blur-3xl" />
        <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
          <motion.div {...reveal} className="grid gap-6 md:grid-cols-[1fr_.7fr] md:items-end">
            <div>
              <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                What we build
              </p>
              <h2 className="font-heading max-w-2xl text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
                Two fronts.
                <span className="text-foreground/35"> One obsession.</span>
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground md:justify-self-end">
              Thoughtful software that clears obstacles from the professional,
              experience—from first prompt to production deploy.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-4 lg:grid-cols-2">
            {products.map((product, index) => {
              const Icon = productIcon(product.category);
              return (
                <motion.article
                  key={product.slug}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.1, duration: 0.65 }}
                  whileHover={reduceMotion ? undefined : { y: -8 }}
                  className="group relative flex min-h-100 flex-col overflow-hidden rounded-3xl border border-white/80 bg-white p-7 shadow-[0_18px_60px_rgba(15,40,60,.07)]"
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-transparent via-primary/70 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                  <div className="flex items-start justify-between">
                    <div className="grid size-12 place-items-center rounded-2xl bg-primary/8 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <span className="font-mono text-xs text-muted-foreground/60">
                      0{index + 1}
                    </span>
                  </div>
                  <div className="mt-12">
                    <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
                      {product.category}
                    </p>
                    <h3 className="mt-3 font-heading text-3xl font-semibold tracking-tight">
                      {product.name}
                    </h3>
                    <p className="mt-4 leading-relaxed text-muted-foreground">
                      {product.description}
                    </p>
                  </div>
                  <Link
                    to={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto flex items-center justify-between border-t border-border/70 pt-5 text-sm font-semibold after:absolute after:inset-0"
                  >
                    Explore product
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto grid w-full max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[.75fr_1.25fr] lg:items-center">
          <motion.div {...reveal}>
            <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Our point of view
            </p>
            <h2 className="mt-4 font-heading text-4xl font-semibold tracking-tight sm:text-5xl">
              Tools should amplify judgment—not replace it.
            </h2>
          </motion.div>
          <motion.div
            {...reveal}
            transition={{ ...reveal.transition, delay: 0.12 }}
            className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2"
          >
            {[
              ["Useful over flashy", "Every feature earns its place in a real workflow."],
              ["Composable over closed", "Use one piece or connect the whole ecosystem."],
              ["Trust over shortcuts", "Transparent behavior and secure defaults, always."],
              ["Developers first", "Fast to try, clear to understand, pleasant to keep."],
            ].map(([title, description], index) => (
              <motion.div
                key={title}
                whileHover={reduceMotion ? undefined : { backgroundColor: "#f5fbff" }}
                className="bg-white p-7"
              >
                <span className="font-mono text-xs text-primary/70">0{index + 1}</span>
                <h3 className="mt-8 font-heading text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="px-4 pb-4 sm:px-6 sm:pb-6">
        <motion.div
          {...reveal}
          className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 overflow-hidden rounded-[2rem] bg-[#081722] px-6 py-16 sm:px-12 sm:py-20 md:flex-row md:items-end md:justify-between"
        >
          <div className="absolute -top-32 -right-24 size-80 rounded-full bg-primary/25 blur-3xl" />
          <div className="relative max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-cyan-300 uppercase">
              Build with us
            </p>
            <h2 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Have a hard developer problem?
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-slate-400">
              We like those. Tell us where your team is getting stuck and let
              us explore what better software could look like.
            </p>
          </div>
          <Button
            size="lg"
            render={<Link to="/contact" />}
            nativeButton={false}
            className="relative h-11 shrink-0 bg-white px-5 text-foreground hover:bg-cyan-50"
          >
            Contact {companyName}
            <ArrowUpRight className="ml-1 size-4" />
          </Button>
        </motion.div>
      </section>
    </main>
  );
}
