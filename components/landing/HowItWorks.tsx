"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";

const steps = [
  {
    kicker: "Step 1",
    title: "Tieni premuto 5s",
    body: "Un long-press anti-tocco accidentale avvia l'allenamento. Anello radiale con haptic a ogni secondo.",
  },
  {
    kicker: "Step 2",
    title: "Esegui con gesture",
    body: "Swipe su per procedere, giù per fermarti, destra→sinistra per saltare, tap a sinistra per tornare indietro.",
  },
  {
    kicker: "Step 3",
    title: "Vedi il resoconto",
    body: "Stats animate: serie completate, volume, skip, durata. Tutto salvato su Supabase.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 border-t border-white/10">
      <Container>
        <div className="mb-16">
          <p className="text-xs font-extrabold uppercase tracking-caps text-positive">
            Come funziona
          </p>
          <h2 className="mt-3 text-3xl md:text-5xl font-black tracking-tight">
            Tre passaggi.
            <br />
            Zero pulsanti da premere mentre ansimi.
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl bg-surface p-8"
            >
              <div className="text-xs font-extrabold uppercase tracking-caps text-danger">
                {s.kicker}
              </div>
              <h3 className="mt-4 text-2xl font-black">{s.title}</h3>
              <p className="mt-3 text-text-muted leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
