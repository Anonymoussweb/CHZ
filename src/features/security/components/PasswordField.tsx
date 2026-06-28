import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

interface PasswordFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** Restrict input to digits (used for the numeric fund password). */
  numeric?: boolean;
  maxLength?: number;
}

/** Labelled password input with a show/hide toggle. */
export default function PasswordField({
  label,
  value,
  onChange,
  placeholder,
  numeric,
  maxLength,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="mt-5">
      <label className="mb-2 block text-xs text-gold/70">{label}</label>
      <div className="flex items-center gap-3 rounded-full bg-[#2a2206] px-5 py-3">
        <input
          value={value}
          onChange={(e) => {
            let next = e.target.value;
            if (numeric) next = next.replace(/\D/g, "");
            if (maxLength) next = next.slice(0, maxLength);
            onChange(next);
          }}
          type={visible ? "text" : "password"}
          inputMode={numeric ? "numeric" : "text"}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide" : "Show"}
          className="shrink-0 text-gray-400 active:opacity-60"
        >
          {visible ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}
