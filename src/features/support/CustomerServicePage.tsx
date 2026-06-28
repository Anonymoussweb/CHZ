import { useEffect, useRef, useState } from "react";
import { Image as ImageIcon, SendHorizontal } from "lucide-react";
import SubPageHeader from "@/components/layout/SubPageHeader";
import botAvatar from "@/assets/images/avatar.png";

interface ChatMessage {
  id: number;
  sender: "user";
  /** Present for text messages. */
  text?: string;
  /** Data URL present for image messages. */
  image?: string;
}

const STORAGE_KEY = "chz_customer_service_messages";

const WELCOME_MESSAGE =
  "Dear distinguished guests, welcome to CHZBIT [7*24] online customer service. We are happy to serve you. How can I help you?";

/** Reads any previously stored chat messages from localStorage. */
function loadMessages(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ChatMessage[]) : [];
  } catch {
    return [];
  }
}

export default function CustomerServicePage() {
  const [messages, setMessages] = useState<ChatMessage[]>(loadMessages);
  const [draft, setDraft] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // Persist the conversation so it survives navigation / reloads.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((prev) => [...prev, { id: Date.now(), text, sender: "user" }]);
    setDraft("");
  };

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // allow re-selecting the same file
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = () => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), image: reader.result as string, sender: "user" },
      ]);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex h-full flex-col bg-ink">
      <SubPageHeader title="customer service" />

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
        {/* Bot welcome message */}
        <div className="flex items-start gap-2.5">
          <img
            src={botAvatar}
            alt="Agent"
            className="h-9 w-9 shrink-0 rounded-full object-cover"
          />
          <div className="max-w-[75%] rounded-2xl rounded-tl-sm bg-gradient-to-br from-[#3a2e08] to-[#2a2206] px-3.5 py-2.5 text-sm font-medium leading-relaxed text-gold">
            {WELCOME_MESSAGE}
          </div>
        </div>

        {/* User messages */}
        {messages.map((m) =>
          m.image ? (
            <div key={m.id} className="flex justify-end">
              <img
                src={m.image}
                alt="Uploaded"
                className="max-h-60 max-w-[75%] rounded-2xl rounded-tr-sm object-cover"
              />
            </div>
          ) : (
            <div key={m.id} className="flex justify-end">
              <div className="max-w-[75%] whitespace-pre-wrap break-words rounded-2xl rounded-tr-sm bg-gold px-3.5 py-2.5 text-sm font-medium leading-relaxed text-black">
                {m.text}
              </div>
            </div>
          )
        )}

        <div ref={endRef} />
      </div>

      {/* Composer */}
      <div className="flex items-center gap-3 border-t border-white/10 bg-ink px-4 py-3">
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImage}
        />
        <button
          onClick={() => fileRef.current?.click()}
          aria-label="Send image"
          className="shrink-0 text-gold active:opacity-60"
        >
          <ImageIcon size={22} />
        </button>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") send();
          }}
          placeholder="please enter content"
          className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
        />
        <button
          onClick={send}
          aria-label="Send"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold text-black transition-transform active:scale-90"
        >
          <SendHorizontal size={16} />
        </button>
      </div>
    </div>
  );
}
