import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import SubPageHeader from "@/components/layout/SubPageHeader";
import { useToast } from "@/components/common/Toast";
import PasswordField from "./components/PasswordField";

export default function ChangePasswordPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = () => {
    if (submitting) return;
    if (!current) {
      showToast("Enter your current password");
      return;
    }
    if (next.length < 6) {
      showToast("New password must be at least 6 characters");
      return;
    }
    if (next === current) {
      showToast("New password must be different");
      return;
    }
    if (next !== confirm) {
      showToast("Passwords do not match");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      showToast("Password changed successfully");
      navigate(-1);
    }, 1000);
  };

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#241b08] via-ink to-ink">
      <SubPageHeader title="Change Password" transparent />

      <div className="flex-1 overflow-y-auto px-4 pb-10 pt-3">
        <PasswordField
          label="Current Password"
          value={current}
          onChange={setCurrent}
          placeholder="enter current password"
        />
        <PasswordField
          label="New Password"
          value={next}
          onChange={setNext}
          placeholder="enter new password"
        />
        <PasswordField
          label="Confirm New Password"
          value={confirm}
          onChange={setConfirm}
          placeholder="re-enter new password"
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
