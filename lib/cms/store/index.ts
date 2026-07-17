import { promises as fs } from "fs";
import path from "path";
import type { CMSStore } from "../types";
import { getDefaultStore } from "./seed";
import { isDatabaseConfigured, readStoreFromDb } from "@/lib/db/repositories/cms-store";
import { prisma } from "@/lib/db/client";

const DATA_DIR = path.join(process.cwd(), "data", "cms");
const STORE_FILE = path.join(DATA_DIR, "store.json");

let memoryStore: CMSStore | null = null;

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readStoreFromFile(): Promise<CMSStore> {
  if (memoryStore) return structuredClone(memoryStore);
  try {
    await ensureDataDir();
    const raw = await fs.readFile(STORE_FILE, "utf-8");
    memoryStore = JSON.parse(raw) as CMSStore;
    return structuredClone(memoryStore);
  } catch {
    memoryStore = getDefaultStore();
    await writeStoreToFile(memoryStore);
    return structuredClone(memoryStore);
  }
}

async function writeStoreToFile(store: CMSStore): Promise<void> {
  await ensureDataDir();
  memoryStore = store;
  await fs.writeFile(STORE_FILE, JSON.stringify(store, null, 2), "utf-8");
}

export async function readStore(): Promise<CMSStore> {
  if (isDatabaseConfigured()) {
    try {
      const count = await prisma.user.count();
      if (count > 0) return readStoreFromDb();
    } catch (error) {
      console.warn("[CMS Store] Database read failed, falling back to file store:", error);
    }
  }
  return readStoreFromFile();
}

export async function writeStore(store: CMSStore): Promise<void> {
  await writeStoreToFile(store);
}

export async function updateStore(
  updater: (store: CMSStore) => CMSStore | void,
): Promise<CMSStore> {
  const store = await readStore();
  const result = updater(store);
  const updated = (result ?? store) as CMSStore;
  updated.settings = { ...updated.settings, updatedAt: new Date().toISOString() };
  await writeStore(updated);
  return updated;
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export { isDatabaseConfigured };
