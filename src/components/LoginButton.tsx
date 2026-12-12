"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export function LoginButton({ className = "" }: { className?: string }) {
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    const supabase = createClient();
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
  };

  return (
    <button
      onClick={handleLogin}
      disabled={loading}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-[#18181B] px-6 py-3 text-sm font-medium text-[#FAF8F5] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#27272A] hover:shadow-md disabled:opacity-60 cursor-pointer ${className}`}
    >
      <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="#EA4335"
          d="M12 5.04c1.94 0 3.51.68 4.75 1.81l3.51-3.51C18.14 1.36 15.32 0 12 0 7.31 0 3.25 2.69 1.28 6.61l4.09 3.17C6.35 6.86 8.95 5.04 12 5.04z"
        />
        <path
          fill="#4285F4"
          d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.72 2.89c2.18-2.01 3.7-4.96 3.7-8.71z"
        />
        <path
          fill="#FBBC05"
          d="M5.37 14.22A7.12 7.12 0 0 1 4.98 12c0-.77.14-1.52.39-2.22L1.28 6.61A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.28 5.39l4.09-3.17z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.72-2.89c-1.08.72-2.45 1.16-4.21 1.16-3.05 0-5.65-1.82-6.63-4.74l-4.09 3.17C3.25 21.31 7.31 24 12 24z"
        />
      </svg>
      <span>{loading ? "Đang chuyển hướng..." : "Đăng nhập bằng Google"}</span>
    </button>
  );
}