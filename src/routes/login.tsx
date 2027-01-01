import { pageSeo } from "@/lib/nfm/seo";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { GROK_PROVIDERS, authClient, authEnabled, signIn } from "@/lib/auth/client";

export const Route = createFileRoute("/login")({
  head: () => pageSeo("/login"),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"in" | "up">("in");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const result =
      mode === "up"
        ? await authClient.signUp.email({ email, password, name: name || email, callbackURL: "/" })
        : await authClient.signIn.email({ email, password, callbackURL: "/" });
    setBusy(false);
    if (result.error) {
      setError(result.error.message || "That account did not open.");
      return;
    }
    void navigate({ to: "/" });
  }

  return (
    <div className="stack" style={{ maxWidth: 440 }}>
      <div>
        <div className="eyebrow">Account</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          {mode === "in" ? "Sign in" : "Open an account"}
        </h1>
        <p className="muted">Use one of the available sign-in methods below. You do not need an account to read public records or use the free tools.</p>
      </div>
      {authEnabled ? (
        <>
          <div className="stack">
            {GROK_PROVIDERS.map((p) => (
              <button key={p.providerId} type="button" className="btn" onClick={() => signIn(p.providerId, { callbackURL: "/" })}>
                Continue with {p.label}
              </button>
            ))}
          </div>
          <form className="panel stack" onSubmit={onSubmit}>
            {mode === "up" && (
              <label>
                <span className="field-label">Name</span>
                <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required />
              </label>
            )}
            <label>
              <span className="field-label">Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required />
            </label>
            <label>
              <span className="field-label">Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={mode === "up" ? "new-password" : "current-password"}
                minLength={8}
                required
              />
            </label>
            {error && <p className="muted" style={{ color: "var(--color-crimson)" }}>{error}</p>}
            <button type="submit" className="btn btn-amber" disabled={busy}>
              {busy ? "Working" : mode === "in" ? "Sign in" : "Create account"}
            </button>
            <button type="button" className="btn btn-sm" onClick={() => setMode(mode === "in" ? "up" : "in")}>
              {mode === "in" ? "Need an account" : "I already have one"}
            </button>
          </form>
        </>
      ) : (
        <p>Sign-in is off.</p>
      )}
      <Link to="/">Back to the homepage</Link>
    </div>
  );
}
