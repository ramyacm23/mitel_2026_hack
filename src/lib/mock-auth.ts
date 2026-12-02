/** Phase 1 only. Replace this module with Supabase Auth in Phase 2. */
export type DemoUser = { fullName: string; email: string };

const storageKey = "health-tech-a-thon-demo-user";
const sessionKey = "health-tech-a-thon-demo-session";
const demoUserChangedEvent = "health-tech-a-thon-demo-user-changed";
let cachedRaw: string | null | undefined;
let cachedUser: DemoUser | null = null;

function currentRaw() {
  return window.localStorage.getItem(storageKey) ?? window.sessionStorage.getItem(sessionKey);
}

function parseDemoUser(raw: string | null): DemoUser | null {
  if (!raw) return null;
  try {
    const value: unknown = JSON.parse(raw);
    if (
      typeof value === "object" && value !== null &&
      "fullName" in value && typeof value.fullName === "string" &&
      "email" in value && typeof value.email === "string"
    ) return { fullName: value.fullName, email: value.email };
  } catch {
    window.localStorage.removeItem(storageKey);
    window.sessionStorage.removeItem(sessionKey);
  }
  return null;
}

function notifyDemoUserChange() {
  cachedRaw = undefined;
  window.dispatchEvent(new Event(demoUserChangedEvent));
}

export function subscribeDemoUser(callback: () => void) {
  window.addEventListener(demoUserChangedEvent, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(demoUserChangedEvent, callback);
    window.removeEventListener("storage", callback);
  };
}

export function getDemoUserSnapshot(): DemoUser | null {
  if (typeof window === "undefined") return null;
  const raw = currentRaw();
  if (raw === cachedRaw) return cachedUser;
  cachedRaw = raw;
  cachedUser = parseDemoUser(raw);
  return cachedUser;
}

export function saveDemoUser(user: DemoUser, remember = true) {
  if (typeof window !== "undefined") {
    const target = remember ? window.localStorage : window.sessionStorage;
    const other = remember ? window.sessionStorage : window.localStorage;
    target.setItem(remember ? storageKey : sessionKey, JSON.stringify(user));
    other.removeItem(remember ? sessionKey : storageKey);
    notifyDemoUserChange();
  }
}

export function readDemoUser(): DemoUser | null {
  if (typeof window === "undefined") return null;
  return getDemoUserSnapshot();
}

export function clearDemoUser() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(storageKey);
    window.sessionStorage.removeItem(sessionKey);
    notifyDemoUserChange();
  }
}
