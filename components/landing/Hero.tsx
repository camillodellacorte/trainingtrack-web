"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/shared/Container";

export function Hero() {
  return (
    <section className="relative pt-24 pb-32 overflow-hidden">
      <Container>
        <div className="grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-positive text-xs font-extrabold uppercase tracking-caps"
            >
              Training Tracker
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-4 text-display"
            >
              L&apos;allenamento che
              <br />
              <span className="text-positive">ti ascolta.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-6 max-w-lg text-text-muted text-lg leading-relaxed"
            >
              Gestisci ogni serie senza toccare lo schermo. Gesture fluide,
              comandi vocali offline, sync cloud e resoconti chiari. Pensato
              per la palestra, non per il salotto.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <a
                href="#download"
                className="px-8 py-4 rounded-full bg-surface text-positive font-bold hover:brightness-110 transition"
              >
                Scarica APK
              </a>
              <a
                href="/docs"
                className="px-8 py-4 rounded-full border border-white/10 text-white font-semibold hover:border-white/30 transition"
              >
                Documentazione
              </a>
            </motion.div>
          </div>
          <div className="md:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative mx-auto h-[560px] w-[270px] rounded-[48px] border border-white/10 bg-bg p-4 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]"
            >
              <div className="absolute inset-x-0 top-0 mx-auto mt-3 h-6 w-24 rounded-full bg-black/60" />
              <div className="h-full w-full rounded-[36px] bg-gradient-to-b from-[#0a0a0a] to-black p-6 flex flex-col">
                <div className="text-[10px] font-extrabold uppercase tracking-caps text-positive">
                  Petto
                </div>
                <div className="h-[2px] w-full bg-positive/80 mt-2 rounded-full" />
                <div className="mt-6 text-xl font-extrabold">Panca Piana</div>
                <div className="text-sm text-text-muted">
                  Serie 3 di 5 · Allenante
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-[96px] font-black leading-none tabular-nums tracking-tighter">
                      00:08
                    </div>
                    <div className="mt-2 text-[10px] font-extrabold uppercase tracking-caps">
                      Tempo in esecuzione
                    </div>
                  </div>
                </div>
                <div className="mt-auto text-center text-[11px] font-extrabold uppercase tracking-caps text-text-muted">
                  <span className="text-positive text-2xl">↑</span>
                  <br />
                  Swipe o di&apos; STOP
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
