import { Container } from "@/components/shared/Container";

export function CTADownload() {
  const apkUrl = "https://example.com/training-tracker.apk";

  return (
    <section id="download" className="py-24 border-t border-white/10">
      <Container>
        <div className="rounded-3xl bg-surface p-10 md:p-14 text-center">
          <h2 className="text-3xl md:text-5xl font-black">Provalo ora</h2>
          <p className="mt-4 text-text-muted max-w-xl mx-auto">
            APK firmato pronto per Android 8+. Richiede permesso microfono per
            i comandi vocali.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <a
              href={apkUrl}
              className="px-10 py-4 rounded-full bg-positive text-black font-extrabold hover:brightness-95 transition"
            >
              Scarica APK
            </a>
            <a
              href="/docs"
              className="px-10 py-4 rounded-full border border-white/10 font-semibold hover:border-white/30 transition"
            >
              Leggi la documentazione
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
