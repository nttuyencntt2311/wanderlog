"use client";

import React, { useEffect, useRef } from "react";

export function InlineText({
  value,
  placeholder,
  canEdit,
  editable,
  onCommit,
  onChange,
  multiline = false,
  className = "",
  as = "span",
  style,
}: {
  value: string;
  placeholder?: string;
  canEdit?: boolean;
  editable?: boolean;
  onCommit?: (next: string) => void;
  onChange?: (next: string) => void;
  multiline?: boolean;
  className?: string;
  as?: "span" | "p" | "h1" | "h2" | "div" | "blockquote" | "figcaption";
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const focusedRef = useRef(false);
  const isEditable = Boolean(canEdit ?? editable);
  const handleCommit = onCommit ?? onChange;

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
      contentEditable={isEditable}
      suppressContentEditableWarning
      onFocus={() => {
        focusedRef.current = true;
      }}
      onBlur={(e: React.FocusEvent<HTMLElement>) => {
        focusedRef.current = false;
        const text = (e.currentTarget.textContent || "").trim();
        if (text !== value && handleCommit) {
          handleCommit(text);
        }
      }}
      className={`${isEditable ? "wb-editable cursor-text" : ""} ${
        multiline ? "whitespace-pre-line" : ""
      } ${className}`}
    >
      {value || placeholder || ""}
    </Tag>
  );
}
