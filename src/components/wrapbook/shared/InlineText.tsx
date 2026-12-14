"use client";

import React, { useEffect, useRef } from "react";

export function InlineText({
  value,
  placeholder,
  canEdit,
  onCommit,
  className = "",
  as = "span",
  style,
}: {
  value: string;
  placeholder?: string;
  canEdit: boolean;
  onCommit: (next: string) => void;
  className?: string;
  as?: "span" | "p" | "h1" | "h2" | "div" | "blockquote" | "figcaption";
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const focusedRef = useRef(false);

  useEffect(() => {
    if (ref.current && !focusedRef.current) {
      const display = value || placeholder || "";
      if (ref.current.textContent !== display) {
        ref.current.textContent = display;
      }
    }
  }, [value, placeholder]);

  const Tag = as as "div";

  return (
    <Tag
      style={style}
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      contentEditable={canEdit}
      suppressContentEditableWarning
      onFocus={() => {
        focusedRef.current = true;
      }}
      onBlur={(e: React.FocusEvent<HTMLElement>) => {
        focusedRef.current = false;
        const text = (e.currentTarget.textContent || "").trim();
        if (text !== value) {
          onCommit(text);
        }
      }}
      className={`${canEdit ? "wb-editable cursor-text" : ""} ${className}`}
    >
      {value || placeholder || ""}
    </Tag>
  );
}
