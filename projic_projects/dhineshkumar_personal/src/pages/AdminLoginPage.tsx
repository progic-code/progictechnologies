import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState, type FormEvent } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword } from "firebase/auth";
import { ArrowLeft, KeyRound, Lock, LogIn } from "lucide-react";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase";
import {
  isLocalAdminAuthenticated,
  LOCAL_ADMIN_EMAIL,
  LOCAL_ADMIN_PASSWORD,
  loginLocalAdmin,
} from "@/lib/localDemo";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      if (isLocalAdminAuthenticated()) {
        navigate("/admin", { replace: true });
      }
      return;
    }
    const auth = getFirebaseAuth();
    if (!auth) return;
    return onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate("/admin", { replace: true });
      }
    });
  }, [navigate]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!isFirebaseConfigured) {
      const ok = loginLocalAdmin(email, password);
      if (ok) {
        navigate("/admin", { replace: true });
      } else {
        setError("Invalid local demo credentials. Use the credentials shown above.");
      }
      return;
    }

    const auth = getFirebaseAuth();
    if (!auth) {
      setError("Firebase Auth is not initialized.");
      return;
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message.replace("Firebase: ", "")
          : "Invalid credentials."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="hero-mesh flex min-h-screen items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-muted hover:text-saffron-deep"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>

        <div className="surface-card rounded-3xl p-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron-bright to-saffron-deep text-white shadow-sm">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-5 font-display text-3xl font-bold text-ink">
            Admin Panel
          </h1>
          <p className="mt-1.5 text-sm text-slate-muted">
            Sign in to upload photos, manage highlights, events, press items, and messages.
          </p>

          {!isFirebaseConfigured && (
            <div className="mt-5 rounded-2xl border border-saffron/30 bg-saffron-soft/80 p-4 text-xs leading-relaxed text-saffron-deep">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <KeyRound className="h-3.5 w-3.5" />
                  Local Demo Credentials Active
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setEmail(LOCAL_ADMIN_EMAIL);
                    setPassword(LOCAL_ADMIN_PASSWORD);
                  }}
                  className="rounded-full bg-saffron px-3 py-1 text-[11px] font-semibold text-white hover:bg-saffron-deep"
                >
                  Auto-fill
                </button>
              </div>
              <div className="mt-2 space-y-0.5 font-mono text-[11px] text-ink">
                <div>Email: {LOCAL_ADMIN_EMAIL}</div>
                <div>Password: {LOCAL_ADMIN_PASSWORD}</div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isFirebaseConfigured ? "admin@example.com" : LOCAL_ADMIN_EMAIL}
                className="glass-input mt-1.5 w-full rounded-xl px-4 py-3 text-sm text-ink outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-ink">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="glass-input mt-1.5 w-full rounded-xl px-4 py-3 text-sm text-ink outline-none"
              />
            </div>

            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-saffron to-saffron-deep px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg disabled:opacity-60"
            >
              <LogIn className="h-4 w-4" />
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
