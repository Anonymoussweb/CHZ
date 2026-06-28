import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Check, Loader2, Download } from "lucide-react";
import { useToast } from "@/components/common/Toast";
import { USER_PROFILE } from "@/features/personal-center/data";
import useInstallPrompt from "@/hooks/useInstallPrompt";

type Method = "mail" | "phone";

/** The only credentials allowed to sign in to this demo app. */
const ALLOWED_EMAIL = USER_PROFILE.email;
const ALLOWED_PASSWORD = "Azhar123.@dbs";

export default function LoginPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { installed, promptInstall } = useInstallPrompt();

  const [method, setMethod] = useState<Method>("mail");
  const [account, setAccount] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);

  const isMail = method === "mail";

  const handleInstall = async () => {
    const result = await promptInstall();
    if (result === "unavailable") {
      showToast("Open browser menu → Add to Home Screen");
    } else if (result === "accepted") {
      showToast("Installing app...");
    }
  };

  const handleLogin = () => {
    if (loading) return;

    const value = account.trim();

    // Basic field checks before "submitting" to the API.
    if (!isMail) {
      showToast("Please log in with your email");
      return;
    }
    if (!value) {
      showToast("Please enter your email");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      showToast("Please enter a valid email address");
      return;
    }
    if (!password) {
      showToast("Please enter your password");
      return;
    }

    // Spinner runs while we "wait for the server" to verify the credentials,
    // so the result comes back like an API response rather than an instant check.
    setLoading(true);
    setTimeout(() => {
      const ok =
        value.toLowerCase() === ALLOWED_EMAIL.toLowerCase() && password === ALLOWED_PASSWORD;

      if (!ok) {
        setLoading(false);
        showToast("Incorrect email or password");
        return;
      }

      localStorage.setItem("chz_logged_in", "true");
      localStorage.setItem(
        "chz_user",
        JSON.stringify({ method, account: value, remember, loggedInAt: Date.now() })
      );
      showToast("Logged in");
      navigate("/");
    }, 1200);
  };

  return (
    <div className="flex h-full flex-col overflow-y-auto bg-gradient-to-b from-[#2a2008] via-ink to-ink px-6 pb-10">
      {/* Top bar — back only (no right icon) */}
      <div className="flex items-center pt-5">
        <button onClick={() => navigate(-1)} aria-label="Go back" className="text-white active:opacity-60">
          <ArrowLeft size={22} />
        </button>
      </div>

      <h1 className="mt-6 text-2xl font-bold text-white">Log In</h1>

      {/* Method tabs */}
      <div className="mt-8 flex rounded-full border border-gold/70 p-1">
        {(["mail", "phone"] as Method[]).map((m) => (
          <button
            key={m}
            onClick={() => setMethod(m)}
            className={[
              "flex-1 rounded-full py-2.5 text-xs font-bold capitalize transition-colors",
              method === m ? "bg-gold text-black" : "text-white",
            ].join(" ")}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Account */}
      <label className="mt-8 block text-xs text-gold/70">
        {isMail ? "Your Mailbox" : "Your Phone"}
      </label>
      <input
        value={account}
        onChange={(e) => setAccount(e.target.value)}
        type={isMail ? "email" : "tel"}
        placeholder={isMail ? "mail" : "phone"}
        className="mt-2 w-full rounded-full bg-[#2a2206] px-5 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:ring-1 focus:ring-gold/50"
      />

      {/* Password */}
      <label className="mt-6 block text-xs text-gold/70">Your Password</label>
      <input
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        type="password"
        placeholder="password"
        className="mt-2 w-full rounded-full bg-[#2a2206] px-5 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:ring-1 focus:ring-gold/50"
      />

      {/* Remember */}
      <button
        onClick={() => setRemember((v) => !v)}
        className="mt-6 flex items-center gap-2.5 text-left"
      >
        <span
          className={[
            "grid h-4 w-4 place-items-center rounded-full border transition-colors",
            remember ? "border-gold bg-gold text-black" : "border-gray-500 text-transparent",
          ].join(" ")}
        >
          <Check size={12} />
        </span>
        <span className="text-xs font-semibold text-white">Remember My Password</span>
      </button>

      {/* Actions */}
      <button
        onClick={handleLogin}
        disabled={loading}
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-gold py-3.5 text-sm font-bold text-black transition-opacity active:opacity-80 disabled:opacity-70"
      >
        {loading && <Loader2 size={16} className="animate-spin" />}
        {loading ? "logging in..." : "log in"}
      </button>
      <button
        onClick={() => navigate("/register")}
        disabled={loading}
        className="mt-4 w-full rounded-full bg-gray-100 py-3.5 text-sm font-bold text-black transition-opacity active:opacity-80 disabled:opacity-70"
      >
        Sign Up Now
      </button>

      {!installed && (
        <button
          onClick={handleInstall}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-gold/60 py-3.5 text-sm font-bold text-gold transition-colors active:bg-gold/10"
        >
          <Download size={16} />
          Download App
        </button>
      )}
    </div>
  );
}
