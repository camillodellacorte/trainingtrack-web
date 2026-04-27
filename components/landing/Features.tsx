"use client";

import { motion } from "framer-motion";
import { Hand, Mic, Cloud, BarChart3 } from "lucide-react";
import { Container } from "@/components/shared/Container";

const items = [
  {
    icon: Hand,
    title: "Gesture intuitive",
    body: "Long-press 5s per avviare, swipe per passare alla serie successiva, tap per correggere errori.",
  },
  {
    icon: Mic,
    title: "Voce offline",
    body: "Porcupine wake-word riconosce \"start\" e \"stop\" senza connessione. Latenza quasi-zero.",
  },
  {
    icon: Cloud,
    title: "Sync cloud",
    body: "Supabase salva ogni sessione con autenticazione e row-level security.",
  },
  {
    icon: BarChart3,
    title: "Resoconti chiari",
    body: "Volume totale, serie completate, skip con motivo. Storico consultabile.",
  },
];

export function Features() {
  return (
    <section className="py-24 border-t border-white/10">
      <Container>
        <div className="grid md:grid-cols-4 gap-6">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="rounded-2xl bg-surface p-6"
            >
              <it.icon className="text-positive" size={28} />
              <h3 className="mt-5 text-lg font-extrabold">{it.title}</h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">
                {it.body}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
