import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import SceneLoader from "@/components/SceneLoader";
import { CHANNEL, CONTACT } from "./site";

const services = [
  { n: "01", t: "Telegram bots", d: "Group tools, force-join gates, study and revision bots, music and games. Clean button menus your members understand at once." },
  { n: "02", t: "WhatsApp automation", d: "Booking flows, order help and an AI assistant that answers customers 24/7 for local shops and service businesses." },
  { n: "03", t: "API services", d: "Simple APIs with key-based access, so you can offer your own product as a monthly subscription." },
];
const steps = [
  ["Talk", "Tell me what your business or community needs. We agree on one clear goal."],
  ["Build", "I build and test it, and you see it working before you pay for the next step."],
  ["Run", "I host it, watch it, and fix problems. You pay a simple recurring fee."],
];
const why = [
  ["One developer", "You talk to the person who writes the code. No account managers, no delays."],
  ["Made for local use", "Built around how shops and groups in India really work, with simple English inside every bot."],
  ["Runs on light hosting", "Bots are tuned to run on small servers, so running costs stay low."],
];

export default function Home() {
  return (
    <>
      <SceneLoader />
      <Header />
      <main id="top">
        <section className="mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-5 pt-24">
          <Reveal>
            <p className="mb-5 inline-flex items-center gap-2 text-sm text-mute"><span className="size-2 rounded-full bg-glow" /> Independent developer · Bhadohi, India</p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl">
              Bots that work <span className="text-glow">while you sleep.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-mute">Telegram bots, WhatsApp automation and API services for local businesses and online communities. Built, hosted and supported by one person.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={CONTACT} target="_blank" rel="noopener noreferrer" className="rounded-full bg-glow px-6 py-3 font-medium text-black transition hover:brightness-110">Start a project</a>
              <a href="#services" className="rounded-full border border-white/15 px-6 py-3 transition hover:bg-white/5">See what I build</a>
            </div>
          </Reveal>
        </section>

        <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-28">
          <Reveal><h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">What I build</h2></Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.1} className="h-full">
                <article className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur transition hover:border-glow/40">
                  <span className="text-sm text-ember">{s.n}</span>
                  <h3 className="mt-6 text-2xl font-medium">{s.t}</h3>
                  <p className="mt-3 text-mute">{s.d}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="process" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-28">
          <Reveal><h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">How it works</h2></Reveal>
          <ol className="mt-12 grid gap-10 md:grid-cols-3">
            {steps.map(([t, d], i) => (
              <li key={t}><Reveal delay={i * 0.1}>
                <div className="mb-4 flex size-12 items-center justify-center rounded-full border border-glow/40 text-glow">{i + 1}</div>
                <h3 className="text-xl font-medium">{t}</h3><p className="mt-2 text-mute">{d}</p>
              </Reveal></li>
            ))}
          </ol>
        </section>

        <section id="why" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-28">
          <Reveal><h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">Why work with me</h2></Reveal>
          <dl className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-3">
            {why.map(([t, d]) => (
              <div key={t} className="bg-void/80 p-7 backdrop-blur"><dt className="text-xl font-medium">{t}</dt><dd className="mt-2 text-mute">{d}</dd></div>
            ))}
          </dl>
        </section>

        <section id="contact" className="mx-auto max-w-6xl scroll-mt-20 px-5 pb-28 pt-12">
          <Reveal>
            <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-glow/10 to-ember/10 p-8 text-center sm:p-16">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">Have an idea? Let&apos;s build it.</h2>
              <p className="mx-auto mt-4 max-w-lg text-mute">Send a message on Telegram. I usually reply with a clear plan and a fair price.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a href={CONTACT} target="_blank" rel="noopener noreferrer" className="rounded-full bg-glow px-6 py-3 font-medium text-black transition hover:brightness-110">Message @fearlessanurag</a>
                <a href={CHANNEL} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/15 px-6 py-3 transition hover:bg-white/5">Join @aboutanuragxanu</a>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <footer className="border-t border-white/5 px-5 py-8 text-center text-sm text-mute">© {new Date().getFullYear()} ANURAGXNOTHING · Bhadohi, India</footer>
    </>
  );
}
