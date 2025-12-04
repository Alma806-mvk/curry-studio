import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function SignupDialogTrigger({ children }: { children: React.ReactNode }) {
  const [email, setEmail] = useState("");
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:rounded-xl border-border/80 bg-gradient-to-b from-background to-[hsl(0_0%_6%)]">
        <DialogHeader>
          <DialogTitle className="text-xl">Create your free account</DialogTitle>
          <DialogDescription>
            20 generations free. No credit card required.
          </DialogDescription>
        </DialogHeader>
        <form
          className="mt-2 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!email) return;
            setOpen(false);
          }}
        >
          <div className="space-y-2">
            <label className="text-sm text-muted-foreground">Work email</label>
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              type="email"
              required
              className="h-11 rounded-lg border-border bg-background/60 placeholder:text-muted-foreground focus-visible:ring-primary/60"
            />
          </div>
          <Button type="submit" className="w-full h-11 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_40px_rgba(0,164,255,0.35)]">
            Continue
          </Button>
          <p className="text-[11px] text-muted-foreground text-center">
            By continuing you agree to our Terms and Privacy Policy.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
