export const VALID = ['low', 'medium', 'high'] as const;
export type Priority = (typeof VALID)[number];

export function normalizePriority(value: unknown): Priority {
  if (typeof value !== 'string') return 'medium';

  const text = value.trim().toLowerCase();
  return (VALID as readonly string[]).includes(text)
    ? (text as Priority)
    : 'medium';
}

export interface SuggestedPriority {
  priority: Priority;
  reason: string;
}

export function parseAiPriority(data: unknown): SuggestedPriority {
  const response = data as {
    choices?: { message?: { content?: unknown } }[];
  } | null;
  const content = response?.choices?.[0]?.message?.content;
  if (typeof content !== 'string') throw new Error('Respons AI kosong');

  let parsed: { priority?: unknown; reason?: unknown } | null;
  try {
    parsed = JSON.parse(content) as typeof parsed;
  } catch {
    throw new Error('Respons AI tidak valid');
  }

  const reason =
    typeof parsed?.reason === 'string'
      ? parsed.reason.trim().slice(0, 200)
      : '';

  return {
    priority: normalizePriority(parsed?.priority),
    reason: reason || 'Tidak ada alasan',
  };
}

const REASONS = new Map([
  ['deadline', 'Ada tenggat yang perlu diperhatikan.'],
  ['impact', 'Skill ini berpotensi berdampak pada kebutuhan utama.'],
  ['routine', 'Skill ini cocok dijadwalkan sebagai pekerjaan rutin.'],
]);
const FALLBACK_REASON =
  'Informasi belum cukup. Tinjau prioritas secara manual.';

export function normalizeAiSuggestion(data: unknown): SuggestedPriority {
  try {
    const { priority, reason } = parseAiPriority(data);
    return {
      priority,
      reason: REASONS.get(reason.toLowerCase()) ?? FALLBACK_REASON,
    };
  } catch {
    return { priority: 'medium', reason: FALLBACK_REASON };
  }
}
