"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";

// wa.me needs the full international format: country code 91 + 9130155533
const WHATSAPP_URL =
  "https://wa.me/919130155533?text=Hello%20Shreetej%20Properties%2C%20I%20am%20interested%20in%20your%20properties.";
const DISMISS_KEY = "shreetej-wa-pill-dismissed";

export default function WhatsAppFloat() {
  const pathname = usePathname();
  const [showPill, setShowPill] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(DISMISS_KEY)) return;
    } catch {
      // storage unavailable (e.g. private mode) - still show the pill
    }
    const timer = setTimeout(() => setShowPill(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (pathname?.startsWith("/admin")) return null;

  const dismiss = () => {
    setShowPill(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="fixed z-50 bottom-[calc(5.25rem_+_env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-[5.75rem] sm:right-6 flex items-center gap-2.5">
      {/* "We are Online!" bubble - click opens WhatsApp chat, X dismisses it */}
      <div
        className={`relative transition-all duration-500 ${
          showPill
            ? "opacity-100 translate-x-0 pointer-events-auto"
            : "opacity-0 translate-x-3 pointer-events-none"
        }`}
      >
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Shreetej Properties on WhatsApp"
          className="flex items-center gap-2 bg-white text-slate-800 text-[15px] sm:text-base font-medium pl-3.5 pr-5 py-3 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.25)] border border-black/5 whitespace-nowrap hover:shadow-[0_14px_36px_rgba(0,0,0,0.3)] transition-shadow"
        >
          <span aria-hidden="true" className="text-xl leading-none">
            🙋‍♀️
          </span>
          We are Online!
        </a>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss WhatsApp message"
          className="absolute -top-3 -left-3 w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center shadow-md hover:bg-red-500 active:scale-95 transition"
        >
          <X className="w-4 h-4" strokeWidth={3} />
        </button>
      </div>

      {/* WhatsApp button */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Shreetej Properties on WhatsApp - 9130155533"
        className="relative flex items-center justify-center w-14 h-14 shrink-0 rounded-full bg-[#25D366] text-white shadow-[0_10px_25px_rgba(37,211,102,0.45)] hover:scale-105 active:scale-95 transition-transform"
      >
        <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-red-600 text-white text-[11px] font-bold flex items-center justify-center shadow">
          1
        </span>
        <svg fill="currentColor" viewBox="0 0 24 24" className="w-7 h-7" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.435 5.613 1.436h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}
