import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Form, Link, useActionData, useNavigation } from "react-router";

import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Textarea } from "~/components/ui/textarea";
import { getCompanyName } from "~/lib/company";
import type { Route } from "./+types/contact";

export function meta({}: Route.MetaArgs) {
  const companyName = getCompanyName();
  return [
    { title: `Contact · ${companyName}` },
    {
      name: "description",
      content: `Contact ${companyName} about AI tools, open source, or developer security.`,
    },
  ];
}

type ActionData =
  | { ok: true }
  | { ok: false; error: string };

export async function action({
  request,
}: Route.ActionArgs): Promise<ActionData> {
  const formData = await request.formData();
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message) {
    return { ok: false, error: "Please fill in all fields." };
  }

  if (!email.includes("@")) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  // Hook up to email or CRM later.
  return { ok: true };
}

export default function Contact() {
  const companyName = getCompanyName();
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting";
  const reduceMotion = useReducedMotion();

  const reveal = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 22 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: "easeOut" as const },
  };

  return (
    <main className="relative overflow-hidden bg-[#f2f7fa]">
      <section className="relative overflow-hidden bg-[#07131d] text-white">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(30,157,241,.26),transparent_28%),radial-gradient(circle_at_8%_85%,rgba(34,211,238,.1),transparent_30%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] bg-size-[64px_64px] opacity-40 mask-[linear-gradient(to_bottom,black,transparent)]"
        />
        <motion.div
          aria-hidden
          animate={
            reduceMotion
              ? undefined
              : { rotate: 360, scale: [1, 1.04, 1] }
          }
          transition={{
            rotate: { duration: 32, repeat: Infinity, ease: "linear" },
            scale: { duration: 7, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute -top-32 -right-24 size-96 rounded-full border border-cyan-300/10"
        >
          <div className="absolute inset-14 rounded-full border border-cyan-300/10" />
          <div className="absolute top-1/2 left-0 size-2 rounded-full bg-cyan-300 shadow-[0_0_20px_5px_rgba(103,232,249,.5)]" />
        </motion.div>

        <div className="relative mx-auto w-full max-w-6xl px-4 pt-20 pb-28 sm:px-6 sm:pt-24 sm:pb-36">
          <motion.div {...reveal} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium tracking-wide text-cyan-100 backdrop-blur-md">
              <Sparkles className="size-3.5 text-cyan-300" />
              Start a conversation
            </span>
            <h1 className="mt-7 font-heading text-5xl leading-[1.02] font-semibold tracking-[-0.04em] sm:text-7xl">
              Let&apos;s build something
              <span className="block bg-linear-to-r from-cyan-200 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                worth shipping.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Tell {companyName} about the problem, the idea, or the stubborn
              piece of infrastructure slowing your team down. We are ready to
              listen.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-16 w-full max-w-6xl px-4 pb-24 sm:px-6 sm:pb-32">
        <div className="grid overflow-hidden rounded-3xl border border-white/70 bg-white shadow-[0_30px_90px_rgba(13,36,52,.12)] lg:grid-cols-[1.15fr_.85fr]">
          <motion.div
            initial={{ opacity: 0, x: reduceMotion ? 0 : -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15, duration: 0.7, ease: "easeOut" }}
            className="p-6 sm:p-10 lg:p-12"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-primary uppercase">
                Your project
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight">
                Tell us what you are working on.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                A few details are enough to get started. We usually reply
                within one business day.
              </p>
            </div>

            <Form method="post" className="mt-9 space-y-6">
              <fieldset className="space-y-3">
                <legend className="text-sm font-medium">
                  What can we help with?
                </legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {["AI tools", "Open source", "Security", "Something else"].map(
                    (topic, index) => (
                      <label key={topic} className="cursor-pointer">
                        <input
                          type="radio"
                          name="topic"
                          value={topic}
                          defaultChecked={index === 0}
                          className="peer sr-only"
                        />
                        <span className="flex min-h-11 items-center justify-center rounded-xl border px-3 text-center text-xs font-medium transition peer-checked:bg-primary/8 peer-checked:ring-1 peer-checked:ring-primary/60 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring/50">
                          {topic}
                        </span>
                      </label>
                    )
                  )}
                </div>
              </fieldset>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    required
                    autoComplete="name"
                    placeholder="Alex Rivera"
                    className="h-12 rounded-xl border-border/90 bg-[#f8fafb] px-4 shadow-none"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Work email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="alex@company.com"
                    className="h-12 rounded-xl border-border/90 bg-[#f8fafb] px-4 shadow-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="company">
                  Company
                  <span className="font-normal text-muted-foreground">
                    (optional)
                  </span>
                </Label>
                <Input
                  id="company"
                  name="company"
                  autoComplete="organization"
                  placeholder="Your company or project"
                  className="h-12 rounded-xl border-border/90 bg-[#f8fafb] px-4 shadow-none"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">How can we help?</Label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Share the problem, your current stack, or what a great outcome would look like…"
                  className="min-h-36 resize-none rounded-xl border-border/90 bg-[#f8fafb] px-4 py-3 shadow-none"
                />
              </div>

              {actionData?.ok === false ? (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl bg-destructive/8 px-4 py-3 text-sm text-destructive"
                  role="alert"
                >
                  {actionData.error}
                </motion.p>
              ) : null}
              {actionData?.ok === true ? (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
                  role="status"
                >
                  <CheckCircle2 className="size-4" />
                  Thanks — we received your message.
                </motion.p>
              ) : null}

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-muted-foreground">
                  By sending this form, you agree to be contacted about your
                  inquiry.
                </p>
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="h-11 shrink-0 px-5"
                >
                  {isSubmitting ? "Sending…" : "Send message"}
                  <Send className="ml-1 size-4" />
                </Button>
              </div>
            </Form>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, x: reduceMotion ? 0 : 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25, duration: 0.7, ease: "easeOut" }}
            className="flex flex-col bg-[#0a1a26] p-6 text-white sm:p-10 lg:p-12"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300 uppercase">
                Direct line
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight">
                Prefer another route?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                Reach us directly or stop by when you are in Istanbul.
              </p>
            </div>

            <div className="mt-9 space-y-3">
              <a
                href="mailto:hello@deltalabs.dev"
                className="group flex items-center gap-4 rounded-2xl border border-white/8 bg-white/4 p-4 transition hover:border-cyan-300/25 hover:bg-white/7"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cyan-300/10 text-cyan-300">
                  <Mail className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-slate-500">Email us</span>
                  <span className="mt-0.5 block truncate text-sm font-medium">
                    hello@deltalabs.dev
                  </span>
                </span>
                <ArrowUpRight className="ml-auto size-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-white/8 bg-white/4 p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cyan-300/10 text-cyan-300">
                  <Clock className="size-4" />
                </span>
                <span>
                  <span className="block text-xs text-slate-500">
                    Typical response
                  </span>
                  <span className="mt-0.5 block text-sm font-medium">
                    Within one business day
                  </span>
                </span>
              </div>
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
              <div className="relative">
                <iframe
                  title={`${companyName} office location`}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=28.968%2C41.008%2C28.992%2C41.022&layer=mapnik&marker=41.015%2C28.980"
                  className="h-64 w-full border-0 bg-muted opacity-75 grayscale contrast-125 sm:h-72"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <div className="pointer-events-none absolute inset-0 bg-cyan-950/15 mix-blend-color" />
              </div>
              <div className="flex items-start gap-3 border-t border-white/10 p-4">
                <MapPin className="mt-0.5 size-4 shrink-0 text-cyan-300" />
                <div>
                  <p className="text-sm font-medium">Istanbul, Türkiye</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Visits available by appointment
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-10">
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition hover:text-white"
              >
                See what {companyName} builds
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </motion.aside>
        </div>
      </section>
    </main>
  );
}
