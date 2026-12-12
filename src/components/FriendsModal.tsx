"use client";

import { useEffect, useState } from "react";
import { X, UserPlus, Check, Trash2, Users, Loader2 } from "lucide-react";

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

interface FriendsModalProps {
  open: boolean;
  onClose: () => void;
  currentUsername: string;
}

export function FriendsModal({
  open,
  onClose,
  currentUsername,
}: FriendsModalProps) {
  const [usernameInput, setUsernameInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);
  const [accepted, setAccepted] = useState<FriendItem[]>([]);
  const [incoming, setIncoming] = useState<FriendItem[]>([]);
  const [outgoing, setOutgoing] = useState<FriendItem[]>([]);

  const loadFriends = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/friends");
      if (res.ok) {
        const data = await res.json();
        setAccepted(data.accepted || []);
        setIncoming(data.incoming || []);
        setOutgoing(data.outgoing || []);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      setMessage(null);
      loadFriends();
    }
  }, [open]);

  if (!open) return null;

  const handleAddFriend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!usernameInput.trim()) return;
    setSubmitting(true);
    setMessage(null);
    try {
      const res = await fetch("/api/friends", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: usernameInput }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage({
          type: "error",
          text: data.error || "Không thể gửi lời mời.",
        });
      } else {
        setMessage({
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#18181B]/45 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#E7E5E4] bg-[#FAF8F5] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E7E5E4] bg-white px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E05A47]/10 text-[#E05A47]">
              <Users className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-editorial text-lg font-semibold text-[#18181B]">
                Bạn bè du lịch
              </h2>
              <p className="font-mono-meta text-xs text-[#71717A]">
                Mã của bạn: @{currentUsername}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Đóng"
            className="rounded-full p-2 text-[#71717A] transition hover:bg-[#FAF8F5] hover:text-[#18181B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[70vh] space-y-5 overflow-y-auto p-6">
          {/* Form gửi lời mời */}
          <form onSubmit={handleAddFriend} className="space-y-2">
            <label className="text-xs font-medium uppercase tracking-wider text-[#71717A]">
              Kết bạn qua @username
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="@minhanh"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                className="flex-1 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2.5 text-sm text-[#18181B] outline-none transition focus:border-[#E05A47]"
              />
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#E05A47] px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#c94c3a] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <UserPlus className="h-4 w-4" />
                )}
                <span>Gửi</span>
              </button>
            </div>
            {message && (
              <p
                className={`text-xs ${
                  message.type === "error"
                    ? "text-red-600"
                    : "text-emerald-700"
                }`}
              >
                {message.text}
              </p>
            )}
          </form>

          {loading ? (
            <div className="flex justify-center py-8 text-[#71717A]">
              <Loader2 className="h-5 w-5 animate-spin" />
            </div>
          ) : (
            <>
              {/* Lời mời đến */}
              {incoming.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E05A47]">
                    Lời mời chờ duyệt ({incoming.length})
                  </h3>
                  <div className="space-y-2">
                    {incoming.map((item) => (
                      <div
                        key={item.friendshipId}
                        className="flex items-center justify-between rounded-2xl border border-[#E7E5E4] bg-white px-3.5 py-2.5"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#18181B]">
                            {item.user.displayName || item.user.username}
                          </p>
                          <p className="font-mono-meta text-xs text-[#71717A]">
                            @{item.user.username}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() =>
                              handleAction(item.friendshipId, "ACCEPT")
                            }
                            className="inline-flex items-center gap-1 rounded-full bg-[#18181B] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#27272A] cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" /> Chấp nhận
                          </button>
                          <button
                            onClick={() =>
                              handleAction(item.friendshipId, "DELETE")
                            }
                            className="rounded-full p-1.5 text-[#71717A] hover:bg-red-50 hover:text-red-600 cursor-pointer"
                            title="Từ chối"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Danh sách bạn bè */}
              <div className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
                  Bạn bè ({accepted.length})
                </h3>
                {accepted.length === 0 ? (
                  <p className="rounded-2xl border border-dashed border-[#E7E5E4] bg-white/60 p-4 text-center text-xs text-[#71717A]">
                    Chưa có bạn bè nào. Nhập @username ở trên để cùng chia sẻ
                    nhật ký chế độ &ldquo;Bạn bè&rdquo;.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {accepted.map((item) => (
                      <div
                        key={item.friendshipId}
                        className="flex items-center justify-between rounded-2xl border border-[#E7E5E4] bg-white px-3.5 py-2.5"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF8F5] border border-[#E7E5E4] text-xs font-semibold text-[#18181B]">
                            {(item.user.displayName || item.user.username)
                              .slice(0, 1)
                              .toUpperCase()}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-[#18181B]">
                              {item.user.displayName || item.user.username}
                            </p>
                            <p className="font-mono-meta text-xs text-[#71717A]">
                              @{item.user.username}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            handleAction(item.friendshipId, "DELETE")
                          }
                          className="rounded-full p-1.5 text-[#71717A] transition hover:bg-red-50 hover:text-red-600 cursor-pointer"
                          title="Hủy kết bạn"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Đã gửi */}
              {outgoing.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
                    Đã gửi lời mời ({outgoing.length})
                  </h3>
                  <div className="space-y-1.5">
                    {outgoing.map((item) => (
                      <div
                        key={item.friendshipId}
                        className="flex items-center justify-between rounded-xl border border-[#E7E5E4] bg-white/70 px-3 py-2 text-xs"
                      >
                        <span className="font-mono-meta text-[#71717A]">
                          @{item.user.username}
                        </span>
                        <button
                          onClick={() =>
                            handleAction(item.friendshipId, "DELETE")
                          }
                          className="text-[#71717A] underline hover:text-red-600 cursor-pointer"
                        >
                          Thu hồi
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
