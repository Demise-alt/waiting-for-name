import { Toaster } from "@/components/ui/sonner";
import { Outlet } from "@tanstack/react-router";
import { Header } from "./Header";

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main
        className="flex-1 pb-16 md:pb-0"
        id="main-content"
        data-ocid="main_content"
      >
        <Outlet />
      </main>
      <footer
        className="hidden md:block bg-card border-t border-border py-4"
        data-ocid="footer"
      >
        <div className="max-w-screen-2xl mx-auto px-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline transition-smooth"
          >
            caffeine.ai
          </a>
        </div>
      </footer>
      <Toaster position="top-right" richColors />
    </div>
  );
}
