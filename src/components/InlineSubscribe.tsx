import { useState } from "react";
import { Mail, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { subscribeToNewsletter } from "@/lib/newsletter";

/** Compact one-field newsletter signup for use inside pages. */
const InlineSubscribe = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    const result = await subscribeToNewsletter(email.trim());
    setStatus(result.success ? "done" : "error");
    setMessage(result.message);
    if (result.success) setEmail("");
  };

  return (
    <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-primary/10 via-card to-card p-6 md:p-8">
      <div className="flex flex-col md:flex-row md:items-center gap-6 justify-between">
        <div className="max-w-md">
          <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-2">
            One practical Power BI or Fabric trick, straight to your inbox
          </h2>
          <p className="text-muted-foreground">
            An email only when a new post goes live. No spam, unsubscribe anytime.
          </p>
        </div>

        {status === "done" ? (
          <p className="flex items-center gap-2 text-primary font-medium">
            <CheckCircle2 className="h-5 w-5" /> {message || "You're subscribed. Thanks!"}
          </p>
        ) : (
          <form onSubmit={onSubmit} className="flex w-full md:w-auto flex-col sm:flex-row gap-3">
            <label htmlFor="inline-subscribe-email" className="sr-only">Email address</label>
            <Input
              id="inline-subscribe-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-11 sm:w-72 bg-background"
            />
            <Button type="submit" className="h-11 gap-2" disabled={status === "loading"}>
              {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
              Subscribe
            </Button>
          </form>
        )}
      </div>
      {status === "error" && <p className="mt-3 text-sm text-destructive">{message}</p>}
    </div>
  );
};

export default InlineSubscribe;
