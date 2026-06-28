import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useToast } from "@/components/common/Toast";

type Method = "mail" | "phone";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [method, setMethod] = useState<Method>("mail");
  const [account, setAccount] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [invite, setInvite] = useState("");
  const [countdown, setCountdown] = useState(0);

  const isMail = method === "mail";

  // Verification-code resend countdown.
  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const isValidAccount = (value: string) =>
    isMail ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) : /^\d{7,15}$/.test(value);

  const handleSend = () => {
    if (countdown > 0) return;
    const value = account.trim();
    if (!value) {
      showToast(isMail ? "Enter your email first" : "Enter your phone first");
      return;
    }
    if (!isValidAccount(value)) {
      showToast(isMail ? "Please enter a valid email address" : "Please enter a valid phone number");
      return;
    }
    setCountdown(60);
    showToast("Verification code sent");
  };

  const handleSubmit = () => {
    const value = account.trim();
    if (!value) {
      showToast(isMail ? "Please enter your email" : "Please enter your phone number");
      return;
    }
    if (!isValidAccount(value)) {
      showToast(isMail ? "Please enter a valid email address" : "Please enter a valid phone number");
      return;
    }
    if (!code.trim()) {
      showToast("Please enter the verification code");
      return;
    }
    if (!password) {
      showToast("Please enter a password");
      return;
    }
    if (password.length < 6) {
      showToast("Password must be at least 6 characters");
      return;
    }
    if (password !== confirm) {
      showToast("Passwords do not match");
      return;
    }
    if (!invite.trim()) {
      showToast("Invitation code is required");
      return;
    }
    showToast("Account created");
    navigate("/login");
  };

  return (
    <div className="flex h-full flex-col overflow-y-auto bg-gradient-to-b from-[#2a2008] via-ink to-ink px-6 pb-10">
      {/* Top bar — back only */}
      <div className="flex items-center pt-5">
        <button onClick={() => navigate(-1)} aria-label="Go back" className="text-white active:opacity-60">
          <ArrowLeft size={22} />
        </button>
      </div>

      <h1 className="mt-6 text-2xl font-bold text-white">Register</h1>

      {/* Method tabs */}
      <div className="mt-6 flex rounded-full border border-gold/70 p-1">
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
      <label className="mt-7 block text-xs text-gold/70">
        {isMail ? "Your Mailbox" : "Your Phone"}
      </label>
      <input
        value={account}
        onChange={(e) => setAccount(e.target.value)}
        type={isMail ? "email" : "tel"}
        placeholder={isMail ? "mail" : "phone"}
        className="mt-2 w-full rounded-full bg-[#2a2206] px-5 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:ring-1 focus:ring-gold/50"
      />

      {/* Verification code */}
      <label className="mt-5 block text-xs text-gold/70">Verification Code</label>
      <div className="mt-2 flex items-center gap-3">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="please enter verification code"
          className="min-w-0 flex-1 rounded-full bg-[#2a2206] px-5 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:ring-1 focus:ring-gold/50"
        />
        <button
          onClick={handleSend}
          disabled={countdown > 0}
          className="shrink-0 rounded-full bg-gold/80 px-5 py-3 text-sm font-bold text-black transition-opacity active:opacity-80 disabled:opacity-50"
        >
          {countdown > 0 ? `${countdown}s` : "send"}
        </button>
      </div>

      {/* Password */}
      <label className="mt-5 block text-xs text-gold/70">Password</label>
      <input
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        type="password"
        placeholder="password"
        className="mt-2 w-full rounded-full bg-[#2a2206] px-5 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:ring-1 focus:ring-gold/50"
      />

      {/* Confirm password */}
      <label className="mt-5 block text-xs text-gold/70">Confirm Password</label>
      <input
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        type="password"
        placeholder="confirm password"
        className="mt-2 w-full rounded-full bg-[#2a2206] px-5 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:ring-1 focus:ring-gold/50"
      />

      {/* Invitation code */}
      <label className="mt-5 block text-xs text-gold/70">Invitation Code (Need)</label>
      <input
        value={invite}
        onChange={(e) => setInvite(e.target.value)}
        placeholder="please enter your invitation code"
        className="mt-2 w-full rounded-full bg-[#2a2206] px-5 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:ring-1 focus:ring-gold/50"
      />

      {/* Submit */}
      <button
        onClick={handleSubmit}
        className="mt-7 w-full rounded-full bg-gold py-3.5 text-sm font-bold text-black transition-opacity active:opacity-80"
      >
        Submit
      </button>

      {/* Already have an account */}
      <button
        onClick={() => navigate("/login")}
        className="mt-4 w-full text-center text-xs font-semibold text-gold active:opacity-70"
      >
        Already have an account? Login
      </button>
    </div>
  );
}
