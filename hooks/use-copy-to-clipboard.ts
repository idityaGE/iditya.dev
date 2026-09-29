"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useCopyToClipboard() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      clearTimeout(timerRef.current);
    },
    [],
  );

  const copy = useCallback(async (text: string, feedbackKey: string) => {
    clearTimeout(timerRef.current);
    timerRef.current = undefined;
    setCopiedKey(null);

    let succeeded = false;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        succeeded = true;
      } catch {
        succeeded = false;
      }
    }

    if (!succeeded) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();

      try {
        succeeded = document.execCommand("copy") === true;
      } catch {
        succeeded = false;
      } finally {
        textarea.remove();
      }
    }

    if (!succeeded) return false;

    setCopiedKey(feedbackKey);
    timerRef.current = window.setTimeout(() => {
      setCopiedKey(null);
      timerRef.current = undefined;
    }, 2000);
    return true;
  }, []);

  return { copy, copiedKey };
}
