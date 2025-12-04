import { Link, NavLink, Outlet } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SignupDialogTrigger } from "@/components/shared/SignupDialog";
import { cn } from "@/lib/utils";

function Brand() {
  return (
    <Link to="/" className="inline-flex items-center gap-2">
      <div className="relative flex items-center justify-center h-8 w-8 rounded-md bg-primary/15 ring-1 ring-primary/30">
        <div className="h-3 w-3 rounded-sm bg-primary shadow-[0_0_20px_rgba(0,164,255,0.6)]" />
      </div>
      <span className="text-lg font-semibold tracking-tight">Promptlyfy.ai</span>
    </Link>
  );
}

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "text-sm transition-colors",
    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
  );

export default function SiteLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Brand />
          <nav className="hidden md:flex items-center gap-6">
            <NavLink to="/copilot" className={navLinkClass}>
              AI Co-pilot
            </NavLink>
            <NavLink to="/blog" className={navLinkClass}>
              Blog
            </NavLink>
            <NavLink to="/pricing" className={navLinkClass}>
              Pricing
            </NavLink>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="text-sm text-muted-foreground hover:text-foreground">
              Log In
            </Button>
            <SignupDialogTrigger>
              <Button className="text-sm bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_30px_rgba(0,164,255,0.3)]">
                Try for free
              </Button>
            </SignupDialogTrigger>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border/60">
        <div className="container mx-auto px-4 py-8 text-xs text-muted-foreground flex items-center justify-between">
          <span>© {new Date().getFullYear()} Promptlyfy.ai</span>
          <div className="hidden sm:flex items-center gap-4">
            <Link to="/privacy" className="hover:text-foreground">Privacy</Link>
            <Link to="/terms" className="hover:text-foreground">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
