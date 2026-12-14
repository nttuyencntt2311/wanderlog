"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  X,
  Search,
  ArrowUpRight,
  Loader2,
  Trash2,
} from "lucide-react";

interface FriendUser {
  id: string;
  username: string;
  displayName: string | null;
  avatarUrl: string | null;
}

interface FriendItem {
  friendshipId: string;
  user: FriendUser;
}

interface FriendTrip {
  id: string;
  title: string;
  slug: string;
  user: FriendUser;
  photos: { id: string; imageUrl: string }[];
  _count: { photos: number };
}

interface FriendsDrawerProps {
  open: boolean;
  onClose: () => void;
  currentUsername: string;
  onPendingChange?: (count: number) => void;
}

export function FriendsDrawer({
  open,
  onClose,
  currentUsername,
  onPendingChange,
}: FriendsDrawerProps) {
  const [usernameInput, setUsernameInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);
  const [accepted, setAccepted] = useState<FriendItem[]>([]);
  const [incoming, setIncoming] = useState<FriendItem[]>([]);
  const [friendTrips, setFriendTrips] = useState<FriendTrip[]>([]);

  const loadFriends = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/friends");
      if (res.ok) {
        const data = await res.json();
        setAccepted(data.accepted || []);
        setIncoming(data.incoming || []);
        setFriendTrips(data.friendTrips || []);
        onPendingChange?.((data.incoming || []).length);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      setNotice(null);
      loadFriends();
    }
  }, [open]);

  if (!open) return null;

  const handleAddFriend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameInput.trim()) return;
    setSubmitting(true);
    setNotice(null);
    try {
      const res = await fetch("/api/friends", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: usernameInput }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNotice({
          type: "error",
          text: data.error || "Không thể gửi lời mời.",
        });
      } else {
        setNotice({
          type: "success",
          text: `Đã gửi lời mời kết bạn tới @${usernameInput.replace(/^@/, "")}!`,
        });
        setUsernameInput("");
        loadFriends();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleAction = async (
    friendshipId: string,
    action: "ACCEPT" | "DELETE"
  ) => {
    await fetch("/api/friends", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ friendshipId, action }),
    });
    loadFriends();
  };

  return (
    <>
      <div
        onClick={onClose}
        className="fixed inset-0 z-[760] bg-black/30 backdrop-blur-[1px]"
      />
      <aside
        aria-labelledby="friends-drawer-title"
        className="fixed top-0 right-0 z-[770] flex h-full w-full max-w-md flex-col border-l border-[#EAE2D9] bg-white text-[#1B1C1A] shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-[#EAE2D9]/70 px-6 py-4">
          <div>
            <h2
              id="friends-drawer-title"
              className="font-headline text-[22px] font-semibold text-[#1B1C1A]"
            >
              Bạn bè
            </h2>
            <p className="text-[13px] text-[#56423D]">
              Mã của bạn:{" "}
              <span className="font-mono-meta font-medium text-[#A9472F]">
                @{currentUsername}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng bạn bè"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#56423D] transition hover:bg-[#F5F3F0] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-6">
          {/* Tìm bạn qua @username */}
          <form onSubmit={handleAddFriend} className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#56423D]" />
                <input
                  type="text"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  placeholder="Tìm bạn qua @username..."
                  className="w-full rounded-full border border-[#EAE2D9] bg-[#F5F3F0] py-2 pl-9 pr-3 text-[13px] text-[#1B1C1A] placeholder:text-[#56423D] outline-none focus:border-[#A9472F]"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-full bg-[#A9472F] px-4 py-2 text-[12px] font-medium text-white transition hover:bg-[#BD553B] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? "..." : "Thêm"}
              </button>
            </div>
            {notice && (
              <p
                className={`text-xs ${
                  notice.type === "error"
                    ? "text-[#BA1A1A]"
                    : "text-[#4C6544]"
                }`}
              >
                {notice.text}
              </p>
            )}
          </form>

          {loading ? (
            <div className="flex justify-center py-8 text-[#56423D]">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
          ) : (
            <>
              {/* Lời mời kết bạn */}
              {incoming.length > 0 && (
                <section aria-label="Lời mời kết bạn">
                  <h3 className="mb-2.5 text-[11px] font-medium uppercase tracking-wider text-[#56423D]">
                    Lời mời kết bạn ({incoming.length})
                  </h3>
                  <div className="space-y-2.5">
                    {incoming.map((item) => (
                      <article
                        key={item.friendshipId}
                        className="rounded-[14px] border border-[#EAE2D9] bg-[#F5F3F0] p-4"
                      >
                        <div className="flex items-center gap-3">
                          {item.user.avatarUrl ? (
                            <img
                              src={item.user.avatarUrl}
                              alt={`@${item.user.username}`}
                              className="h-10 w-10 shrink-0 rounded-full object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#A9472F] text-sm font-semibold text-white">
                              {(item.user.displayName || item.user.username)
                                .slice(0, 1)
                                .toUpperCase()}
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <h4 className="truncate text-[14px] font-semibold text-[#1B1C1A]">
                              @{item.user.username}
                            </h4>
                            <p className="text-[12px] text-[#56423D]">
                              Muốn kết nối để xem nhật ký du lịch
                            </p>
                          </div>
                        </div>
                        <footer className="mt-3 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              handleAction(item.friendshipId, "ACCEPT")
                            }
                            className="rounded-full bg-[#A9472F] px-3.5 py-1.5 text-[11px] font-medium text-white transition hover:bg-[#BD553B] cursor-pointer"
                          >
                            Chấp nhận
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleAction(item.friendshipId, "DELETE")
                            }
                            className="rounded-full border border-[#EAE2D9] bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#1B1C1A] transition hover:bg-[#EFEEEB] cursor-pointer"
                          >
                            Từ chối
                          </button>
                        </footer>
                      </article>
                    ))}
                  </div>
                </section>
              )}

              {/* Nhật ký mới từ bạn bè */}
              <section aria-label="Nhật ký mới từ bạn bè">
                <h3 className="mb-2.5 text-[11px] font-medium uppercase tracking-wider text-[#56423D]">
                  Nhật ký mới từ bạn bè
                </h3>
                {friendTrips.length === 0 ? (
                  <p className="rounded-[14px] border border-dashed border-[#EAE2D9] bg-[#FAF8F5] p-4 text-center text-xs text-[#56423D]">
                    Chưa có nhật ký nào từ bạn bè. Khi bạn bè tạo chuyến đi chế
                    độ &ldquo;Bạn bè&rdquo; hoặc &ldquo;Công khai&rdquo;, sổ của
                    họ sẽ hiện ở đây.
                  </p>
                ) : (
                  <div className="flex flex-col gap-3">
                    {friendTrips.map((t) => (
                      <Link
                        key={t.id}
                        href={`/trips/${t.slug}`}
                        onClick={onClose}
                        className="block rounded-[14px] border border-[#EAE2D9] bg-[#F5F3F0] p-4 transition hover:border-[#A9472F]"
                      >
                        <div className="flex items-center gap-3">
                          {t.user.avatarUrl ? (
                            <img
                              src={t.user.avatarUrl}
                              alt={`@${t.user.username}`}
                              className="h-10 w-10 shrink-0 rounded-full object-cover"
                            />
                          ) : (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#4C6544] text-sm font-semibold text-white">
                              {t.user.username.slice(0, 1).toUpperCase()}
                            </div>
                          )}
                          <div className="min-w-0 flex-1">
                            <h4 className="truncate text-[14px] font-semibold text-[#1B1C1A]">
                              {t.title}
                            </h4>
                            <p className="text-[11px] font-medium text-[#56423D]">
                              @{t.user.username} · {t._count.photos} ảnh · Ghé
                              thăm
                            </p>
                          </div>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A9472F]" />
                        </div>

                        {t.photos.length > 0 && (
                          <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                            {t.photos.map((p) => (
                              <img
                                key={p.id}
                                src={p.imageUrl}
                                alt=""
                                className="h-14 w-full rounded-[4px] object-cover"
                              />
                            ))}
                          </div>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </section>

              {/* Danh sách bạn bè đã kết nối */}
              {accepted.length > 0 && (
                <section aria-label="Danh sách bạn bè">
                  <h3 className="mb-2.5 text-[11px] font-medium uppercase tracking-wider text-[#56423D]">
                    Đã kết bạn ({accepted.length})
                  </h3>
                  <div className="space-y-2">
                    {accepted.map((item) => (
                      <div
                        key={item.friendshipId}
                        className="flex items-center justify-between rounded-[12px] border border-[#EAE2D9]/70 bg-white px-3.5 py-2.5"
                      >
                        <div>
                          <p className="text-[13px] font-medium text-[#1B1C1A]">
                            {item.user.displayName || item.user.username}
                          </p>
                          <p className="font-mono-meta text-[11px] text-[#56423D]">
                            @{item.user.username}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleAction(item.friendshipId, "DELETE")
                          }
                          title="Hủy kết bạn"
                          className="rounded-full p-1.5 text-[#56423D] hover:bg-[#FFDAD6] hover:text-[#BA1A1A] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </aside>
    </>
  );
}
