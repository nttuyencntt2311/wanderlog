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
  const isEmpty = !value || !value.trim();

  useEffect(() => {
    if (ref.current && !focusedRef.current) {
      const display = value || (isEditable ? placeholder || "" : "");
      if (ref.current.textContent !== display) {
        ref.current.textContent = display;
      }
    }
  }, [value, placeholder, isEditable]);

  if (isEmpty && !isEditable) {
    return null;
  }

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
        if (ref.current && isEmpty && placeholder && ref.current.textContent === placeholder) {
          ref.current.textContent = "";
        }
      }}
      onBlur={(e: React.FocusEvent<HTMLElement>) => {
        focusedRef.current = false;
        const text = (e.currentTarget.textContent || "").trim();
        if (!text && ref.current && isEditable && placeholder) {
          ref.current.textContent = placeholder;
        }
        if (text !== value && handleCommit) {
          handleCommit(text);
        }
      }}
      className={`${isEditable ? "wb-editable cursor-text" : ""} ${
        isEmpty && isEditable
          ? "opacity-25 hover:opacity-75 focus:opacity-100 transition-opacity print:hidden"
          : ""
      } ${multiline ? "whitespace-pre-line" : ""} ${className}`}
    >
      {value || (isEditable ? placeholder || "" : "")}
    </Tag>
  );
}
