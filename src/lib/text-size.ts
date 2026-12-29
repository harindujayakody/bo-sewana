import Storage from 'expo-sqlite/kv-store';
import { useState } from 'react';

const KEY = 'text-size';
const SCALES = [0.85, 1, 1.2, 1.4, 1.65];
const DEFAULT_STEP = 1;

function savedStep() {
  const saved = Storage.getItemSync(KEY);
  return saved !== null && Number(saved) in SCALES ? Number(saved) : DEFAULT_STEP;
}

/** The reader's text size, remembered between visits. It adds to the phone's own font setting. */
export function useTextSize() {
  const [step, setStep] = useState(savedStep);

  function change(by: 1 | -1) {
    const next = step + by;
    setStep(next);
    Storage.setItemSync(KEY, String(next));
  }

  return {
    scale: SCALES[step],
    smaller: step > 0 ? () => change(-1) : undefined,
    larger: step < SCALES.length - 1 ? () => change(1) : undefined,
  };
}

export const sized = (scale: number, fontSize: number, lineHeight: number) => ({
  fontSize: fontSize * scale,
  lineHeight: lineHeight * scale,
});
