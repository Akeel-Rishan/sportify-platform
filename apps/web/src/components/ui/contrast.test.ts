import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const tokens = new Map(
  [
    ...readFileSync(new URL('../../styles/tokens.css', import.meta.url), 'utf8').matchAll(
      /--([a-z-]+): #([a-f0-9]{6});/gi,
    ),
  ].map(([, name, color]) => [name, color]),
);

function luminance(token: string) {
  const color = tokens.get(token);
  if (!color) throw new Error(`Missing color token ${token}`);
  const values = [0, 2, 4].map((start) => Number.parseInt(color.slice(start, start + 2), 16) / 255);
  const [r, g, b] = values.map((value) =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

it('meets text and non-text contrast for the foundation token pairs', () => {
  const textPairs = [
    ['text', 'page'],
    ['text-secondary', 'surface'],
    ['text-muted', 'page'],
    ['text-muted', 'surface'],
    ['on-structure', 'structure'],
    ['on-action', 'action'],
    ['on-action', 'action-hover'],
    ['on-action', 'action-active'],
    ['secondary-text', 'secondary'],
    ['secondary-text', 'secondary-hover'],
    ['secondary-text', 'secondary-active'],
    ['on-destructive', 'destructive'],
    ['on-destructive', 'destructive-hover'],
    ['on-destructive', 'destructive-active'],
    ['success-text', 'success-surface'],
    ['warning-text', 'warning-surface'],
    ['danger-text', 'danger-surface'],
    ['info-text', 'info-surface'],
    ['disabled-text', 'disabled-surface'],
  ];
  const nonTextPairs = [
    ['focus-ring', 'page'],
    ['focus-ring', 'surface'],
    ['control-border', 'surface'],
  ];
  for (const [pairs, minimum] of [
    [textPairs, 4.5],
    [nonTextPairs, 3],
  ] as const) {
    for (const [foreground, background] of pairs) {
      const first = luminance(foreground!);
      const second = luminance(background!);
      const ratio = (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
      expect(ratio, `${foreground} on ${background}`).toBeGreaterThanOrEqual(minimum);
    }
  }
});
