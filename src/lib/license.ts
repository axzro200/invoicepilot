export interface StoredLicense {
  key: string;
  instanceId?: string;
}

export const LICENSE_STORAGE_KEY = "invoicepilot.pro.v1";
export const PRO_EVENT = "invoicepilot:pro-change";

export type LicenseResult =
  | { ok: true; instanceId?: string }
  | { ok: false; message: string };

export function readLicense(): StoredLicense | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(LICENSE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredLicense>;
    if (!parsed || typeof parsed.key !== "string" || !parsed.key.trim()) return null;
    return {
      key: parsed.key,
      instanceId: typeof parsed.instanceId === "string" ? parsed.instanceId : undefined,
    };
  } catch {
    return null;
  }
}

export function isProActive(): boolean {
  return readLicense() !== null;
}

function emitProChange(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(PRO_EVENT));
}

export function saveLicense(license: StoredLicense): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LICENSE_STORAGE_KEY, JSON.stringify(license));
  } catch {
    // ignore storage failures
  }
  emitProChange();
}

export function clearLicense(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(LICENSE_STORAGE_KEY);
  } catch {
    // ignore storage failures
  }
  emitProChange();
}

export function licenseProvider(): "lemonsqueezy" | "gumroad" | "static" | "" {
  const provider = (process.env.NEXT_PUBLIC_LICENSE_PROVIDER || "").trim().toLowerCase();
  if (provider === "lemonsqueezy" || provider === "gumroad" || provider === "static") {
    return provider;
  }
  return "";
}

async function verifyWithLemonSqueezy(key: string): Promise<LicenseResult> {
  try {
    const res = await fetch("https://api.lemonsqueezy.com/v1/licenses/activate", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        license_key: key,
        instance_name: "InvoicePilot Web",
      }),
    });
    const data = (await res.json()) as {
      activated?: boolean;
      valid?: boolean;
      error?: string | null;
      instance?: { id?: string };
    };
    if ((data.activated || data.valid) && !data.error) {
      return { ok: true, instanceId: data.instance?.id ? String(data.instance.id) : undefined };
    }
    return { ok: false, message: data.error || "That license key could not be verified." };
  } catch {
    return {
      ok: false,
      message:
        "We couldn't reach the license server. Check your connection and try again, or contact support.",
    };
  }
}

async function verifyWithGumroad(key: string): Promise<LicenseResult> {
  const productId = (process.env.NEXT_PUBLIC_GUMROAD_PRODUCT_ID || "").trim();
  if (!productId) {
    return { ok: false, message: "License verification is not configured for this store yet." };
  }
  try {
    const res = await fetch("https://api.gumroad.com/v2/licenses/verify", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        product_id: productId,
        license_key: key,
        increment_uses_count: "false",
      }),
    });
    const data = (await res.json()) as {
      success?: boolean;
      message?: string;
      purchase?: {
        refunded?: boolean;
        chargebacked?: boolean;
        subscription_cancelled_at?: string | null;
      };
    };
    const purchase = data.purchase;
    if (
      data.success &&
      purchase &&
      !purchase.refunded &&
      !purchase.chargebacked &&
      !purchase.subscription_cancelled_at
    ) {
      return { ok: true };
    }
    return { ok: false, message: data.message || "That license key is not valid for this product." };
  } catch {
    return {
      ok: false,
      message:
        "We couldn't reach the license server. Check your connection and try again, or contact support.",
    };
  }
}

async function verifyWithStaticCode(key: string): Promise<LicenseResult> {
  const code = (process.env.NEXT_PUBLIC_UNLOCK_CODE || "").trim();
  if (!code) {
    return { ok: false, message: "License activation is not configured yet." };
  }
  if (key.trim() === code) return { ok: true };
  return { ok: false, message: "That unlock code isn't right. Check for typos and try again." };
}

export async function activateLicense(rawKey: string): Promise<LicenseResult> {
  const key = rawKey.trim();
  if (!key) return { ok: false, message: "Enter the license key from your purchase receipt." };
  const provider = licenseProvider();
  if (!provider) {
    return { ok: false, message: "License activation is not configured yet." };
  }
  let result: LicenseResult;
  if (provider === "lemonsqueezy") result = await verifyWithLemonSqueezy(key);
  else if (provider === "gumroad") result = await verifyWithGumroad(key);
  else result = await verifyWithStaticCode(key);

  if (result.ok) {
    saveLicense({ key, instanceId: result.instanceId });
  }
  return result;
}
