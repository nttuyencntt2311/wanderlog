"use client";

import { useState } from "react";
import Link from "next/link";
import { Compass, Plus, Users, LogOut } from "lucide-react";
import { FriendsModal } from "./FriendsModal";
import { TripUploader } from "./TripUploader";

interface NavbarProps {
  user?: {
    username: string;
    displayName: string | null;
    avatarUrl: string | null;
  } | null;
  pendingFriendsCount?: number;
  signOutAction?: () => Promise<void>;
}

export function Navbar({
  user,
  pendingFriendsCount = 0,
  signOutAction,
}: NavbarProps) {
  const [uploadOpen, setUploadOpen] = useState(false);
  const [friendsOpen, setFriendsOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E7E5E4] bg-[#FAF8F5]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 text-[#18181B]"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E05A47] text-[#FAF8F5] shadow-xs transition group-hover:rotate-6">
              <Compass className="h-5 w-5" />
            </span>
            <span className="font-editorial text-xl font-bold tracking-tight">
              WanderLog
            </span>
          </Link>

          {/* Actions */}
          {user && (
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setUploadOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E05A47] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs transition hover:-translate-y-0.5 hover:bg-[#c94c3a] cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Tạo chuyến đi</span>
              </button>

              <button
                type="button"
                onClick={() => setFriendsOpen(true)}
                aria-label="Bạn bè"
                className="relative inline-flex items-center gap-1.5 rounded-full border border-[#E7E5E4] bg-white px-3 py-2 text-xs sm:text-sm font-medium text-[#18181B] transition hover:border-[#18181B]/30 cursor-pointer"
              >
                <Users className="h-4 w-4 text-[#71717A]" />
                <span className="hidden sm:inline">Bạn bè</span>
                {pendingFriendsCount > 0 && (
                  <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E05A47] px-1 text-[10px] font-bold text-white">
                    {pendingFriendsCount}
                  </span>
                )}
              </button>

              {/* Avatar Pill */}
              <div className="flex items-center gap-2 rounded-full border border-[#E7E5E4] bg-white py-1 pl-1.5 pr-3">
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.username}
                    className="h-7 w-7 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#18181B] text-xs font-bold text-[#FAF8F5]">
                    {(user.displayName || user.username)
                      .slice(0, 1)
                      .toUpperCase()}
                  </div>
                )}
                <span className="hidden md:inline font-mono-meta text-xs font-medium text-[#18181B]">
                  @{user.username}
                </span>
                {signOutAction && (
                  <form action={signOutAction}>
                    <button
                      type="submit"
                      title="Đăng xuất"
                      className="ml-0.5 rounded-full p-1 text-[#71717A] transition hover:bg-[#FAF8F5] hover:text-[#E05A47] cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {user && (
        <>
          <TripUploader
            mode="modal"
            open={uploadOpen}
            onClose={() => setUploadOpen(false)}
          />
          <FriendsModal
            open={friendsOpen}
            onClose={() => setFriendsOpen(false)}
            currentUsername={user.username}
          />
        </>
      )}
    </>
  );
}
