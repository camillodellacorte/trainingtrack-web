import { Container } from "@/components/shared/Container";

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/10">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-text-muted">
            Training Tracker · progetto scolastico · 2026
          </p>
          <div className="flex gap-6 text-sm text-text-muted">
            <a href="/docs" className="hover:text-white transition">
              Docs
            </a>
            <a href="https://github.com" className="hover:text-white transition">
              GitHub
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
