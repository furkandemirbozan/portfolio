"use client";

import { useEffect, useRef } from "react";

/** A step matches a KeyboardEvent.key; letters are compared case-insensitively. */
export type KeyStep = string;

function normalize(key: string) {
  return key.length === 1 ? key.toLowerCase() : key;
}

const MODIFIER_KEYS = new Set(["Shift", "Control", "Alt", "Meta", "CapsLock", "AltGraph", "Fn", "OS"]);

function isEditable(target: EventTarget | null) {
  if (!(target instanceof Element)) return false;
  return Boolean(target.closest("input, textarea, select, [contenteditable]:not([contenteditable='false'])"));
}

/**
 * Calls `onMatch` when the exact key sequence is typed with no other keys in between and
 * at most `maxGapMs` between consecutive presses. Passive: never calls preventDefault, so
 * Space keeps scrolling. Ignored while typing in a field, while Ctrl/Alt/Meta is held,
 * during IME composition and on key auto-repeat. Pure modifier presses neither count nor
 * reset (so Shift+T works).
 */
export function useKeySequence(sequence: readonly KeyStep[], onMatch: () => void, maxGapMs = 1500) {
  const onMatchRef = useRef(onMatch);
  useEffect(() => {
    onMatchRef.current = onMatch;
  });

  const seqKey = sequence.map(normalize).join("\u0000");

  useEffect(() => {
    const seq = seqKey.split("\u0000");
    let buffer: { key: string; at: number }[] = [];

    function onKeyDown(e: KeyboardEvent) {
      if (e.repeat || e.isComposing || MODIFIER_KEYS.has(e.key)) return;
      if (e.ctrlKey || e.altKey || e.metaKey || isEditable(e.target)) {
        buffer = [];
        return;
      }
      const now = e.timeStamp || performance.now();
      const last = buffer[buffer.length - 1];
      if (last && now - last.at > maxGapMs) buffer = [];
      buffer.push({ key: normalize(e.key), at: now });
      if (buffer.length > seq.length) buffer = buffer.slice(-seq.length);
      if (buffer.length === seq.length && buffer.every((b, i) => b.key === seq[i])) {
        buffer = [];
        onMatchRef.current();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [seqKey, maxGapMs]);
}
