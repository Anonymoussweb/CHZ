import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import SubPageHeader from "@/components/layout/SubPageHeader";
import { useToast } from "@/components/common/Toast";
import PasswordField from "./components/PasswordField";

export default function FundPasswordPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [login, setLogin] = useState("");
  const [fund, setFund] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    if (submitting) return;
    if (!login) {
      showToast("Enter your login password");
      return;
    }
    if (!/^\d{6}$/.test(fund)) {
      showToast("Fund password must be 6 digits");
      return;
    }
    if (fund !== confirm) {
      showToast("Fund passwords do not match");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      showToast("Fund password set successfully");
      navigate(-1);
    }, 1000);
  };

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#241b08] via-ink to-ink">
      <SubPageHeader title="Fund Password" transparent />

      <div className="flex-1 overflow-y-auto px-4 pb-10 pt-3">
        <p className="mt-2 text-xs text-gray-400">
          The fund password is a 6-digit code used to authorize withdrawals and transfers.
        </p>

        <PasswordField
          label="Login Password"
          value={login}
          onChange={setLogin}
          placeholder="enter login password"
        />
        <PasswordField
          label="Fund Password"
          value={fund}
          onChange={setFund}
          placeholder="set a 6-digit fund password"
          numeric
          maxLength={6}
        />
        <PasswordField
          label="Confirm Fund Password"
          value={confirm}
          onChange={setConfirm}
          placeholder="re-enter fund password"
          numeric
          maxLength={6}
        />

        <button
          onClick={handleSubmit}
          disabled={submitting}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-gold py-3.5 text-sm font-bold text-black transition-opacity active:opacity-80 disabled:opacity-70"
        >
          {submitting && <Loader2 size={16} className="animate-spin" />}
          {submitting ? "Saving..." : "Confirm"}
        </button>
      </div>
    </div>
  );
}
