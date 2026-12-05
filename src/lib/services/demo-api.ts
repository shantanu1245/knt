/**
 * Simulated network layer for Stage 1.
 *
 * Every "submission" in the frontend demo goes through these functions so
 * that Stage 2 can swap them for real API calls in one place. Nothing here
 * sends data anywhere: submissions are kept in this browser only.
 */

export type DemoResult<T> = { ok: true; data: T } | { ok: false; error: string };

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function reference(prefix: string): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  const random = Math.floor(Math.random() * 1296)
    .toString(36)
    .toUpperCase()
    .padStart(2, "0");
  return `${prefix}-${stamp}${random}`;
}

function remember(bucket: string, payload: unknown) {
  try {
    const key = `knt-demo-${bucket}`;
    const existing: unknown = JSON.parse(window.localStorage.getItem(key) ?? "[]");
    const list = Array.isArray(existing) ? existing : [];
    window.localStorage.setItem(key, JSON.stringify([...list, payload].slice(-50)));
  } catch {
    // Storage may be unavailable; the demo still reports success.
  }
}

/**
 * Simulates submitting a form. Emails containing "fail@" trigger the error
 * state so reviewers can see failure handling without a backend.
 */
export async function submitDemoForm<T extends object>(
  bucket: "enquiries" | "quotes" | "custom-projects" | "newsletter" | "returns" | "reviews",
  payload: T,
): Promise<DemoResult<{ reference: string }>> {
  await wait(900);
  const email = "email" in payload && typeof payload.email === "string" ? payload.email : "";
  if (email.startsWith("fail@")) {
    return { ok: false, error: "We couldn't send this right now. Please try again or call us directly." };
  }
  const ref = reference(bucket === "quotes" ? "QT" : bucket === "returns" ? "RR" : "EN");
  remember(bucket, { ...payload, reference: ref, submittedAt: new Date().toISOString() });
  return { ok: true, data: { reference: ref } };
}

export async function simulateLatency(ms = 700): Promise<void> {
  await wait(ms);
}

export function demoOrderReference(): string {
  return reference("KNT");
}
