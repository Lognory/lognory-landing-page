import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

export interface WaitlistRecord {
  id: string;
  email: string;
  role: "business" | "developer" | "agency";
  businessType?: "cafe" | "salon" | "retail" | "repair" | "clinic" | "other";
  stack: "python" | "csharp" | "both" | "operations";
  sourcePage: "home" | "log-platform";
  note?: string;
  locale: "tr" | "en" | "de";
  createdAt: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const WAITLIST_FILE = path.join(DATA_DIR, "waitlist.json");

async function readAllRecords(): Promise<WaitlistRecord[]> {
  try {
    const raw = await fs.readFile(WAITLIST_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as WaitlistRecord[]) : [];
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code;
    if (code === "ENOENT") {
      return [];
    }
    throw error;
  }
}

async function writeAllRecords(records: WaitlistRecord[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tempFile = path.join(
    DATA_DIR,
    `.waitlist.${crypto.randomUUID()}.tmp.json`
  );
  await fs.writeFile(tempFile, JSON.stringify(records, null, 2), "utf8");
  await fs.rename(tempFile, WAITLIST_FILE);
}

export async function addWaitlistEntry(input: {
  email: string;
  role: "business" | "developer" | "agency";
  businessType?: "cafe" | "salon" | "retail" | "repair" | "clinic" | "other";
  stack: "python" | "csharp" | "both" | "operations";
  sourcePage: "home" | "log-platform";
  note?: string;
  locale: "tr" | "en" | "de";
}): Promise<{ alreadyRegistered: boolean; record: WaitlistRecord }> {
  const normalizedEmail = input.email.trim().toLowerCase();
  const records = await readAllRecords();

  const existing = records.find(
    (item) => item.email.toLowerCase() === normalizedEmail
  );
  if (existing) {
    return { alreadyRegistered: true, record: existing };
  }

  const record: WaitlistRecord = {
    id: crypto.randomUUID(),
    email: normalizedEmail,
    role: input.role,
    businessType: input.businessType,
    stack: input.stack,
    sourcePage: input.sourcePage,
    note: input.note?.trim() || undefined,
    locale: input.locale,
    createdAt: new Date().toISOString()
  };

  records.push(record);
  await writeAllRecords(records);

  return { alreadyRegistered: false, record };
}
