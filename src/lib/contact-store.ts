import { randomUUID } from "crypto";
import { mkdir, readFile, rename, writeFile } from "fs/promises";
import path from "path";
import prisma from "@/lib/prisma";
import type { ContactInput } from "@/lib/contact";

export type StoredContact = ContactInput & {
  id: string;
  status: string;
  createdAt: string;
};

const FILE_PATH = path.join(process.cwd(), "data", "contact-messages.json");

let fileQueue: Promise<unknown> = Promise.resolve();

function withFileLock<T>(task: () => Promise<T>): Promise<T> {
  const run = fileQueue.then(task, task);
  fileQueue = run.catch(() => undefined);
  return run;
}

function databaseConfigured() {
  const databaseUrl = process.env.DATABASE_URL ?? "";
  if (!databaseUrl) return false;
  if (/localhost|127\.0\.0\.1/.test(databaseUrl)) {
    return false;
  }
  return true;
}

function redisConfig() {
  const url = (
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.KV_REST_API_URL ||
    ""
  ).replace(/\/$/, "");
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || "";
  return url && token ? { url, token } : null;
}

function canUseLocalFile() {
  return !process.env.VERCEL;
}

function newRecord(data: ContactInput): StoredContact {
  return {
    ...data,
    id: randomUUID(),
    status: "new",
    createdAt: new Date().toISOString(),
  };
}

async function readLocalFile(): Promise<StoredContact[]> {
  try {
    const raw = await readFile(FILE_PATH, "utf8");
    const parsed = JSON.parse(raw) as StoredContact[];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}

async function writeLocalFile(records: StoredContact[]) {
  await mkdir(path.dirname(FILE_PATH), { recursive: true });
  const temp = `${FILE_PATH}.${process.pid}.tmp`;
  await writeFile(temp, JSON.stringify(records, null, 2), "utf8");
  await rename(temp, FILE_PATH);
}

async function redisCommand(command: unknown[]) {
  const config = redisConfig();
  if (!config) throw new Error("redis-unconfigured");
  const response = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
  });
  if (!response.ok) throw new Error(`redis-${response.status}`);
  const payload = (await response.json()) as { result?: unknown; error?: string };
  if (payload.error) throw new Error(payload.error);
  return payload.result;
}

export async function saveContact(data: ContactInput): Promise<StoredContact> {
  if (databaseConfigured()) {
    const created = await prisma.contactSubmission.create({
      data: {
        name: data.name,
        email: data.email,
        company: data.company || null,
        subject: data.subject,
        message: data.message,
      },
    });
    return {
      ...data,
      id: created.id,
      status: created.status,
      createdAt: created.createdAt.toISOString(),
    };
  }

  const record = newRecord(data);

  if (redisConfig()) {
    await redisCommand(["LPUSH", "contact:messages", JSON.stringify(record)]);
    return record;
  }

  if (canUseLocalFile()) {
    await withFileLock(async () => {
      const records = await readLocalFile();
      records.unshift(record);
      await writeLocalFile(records);
    });
    return record;
  }

  throw new Error("contact-storage-unavailable");
}

export async function listContacts(): Promise<StoredContact[]> {
  if (databaseConfigured()) {
    const rows = await prisma.contactSubmission.findMany({
      orderBy: { createdAt: "desc" },
      take: 200,
    });
    return rows.map((row) => ({
      id: row.id,
      name: row.name,
      email: row.email,
      company: row.company ?? "",
      subject: row.subject,
      message: row.message,
      status: row.status,
      createdAt: row.createdAt.toISOString(),
    }));
  }

  if (redisConfig()) {
    const result = await redisCommand(["LRANGE", "contact:messages", 0, 199]);
    if (!Array.isArray(result)) return [];
    return result.map((item) => JSON.parse(String(item)) as StoredContact);
  }

  if (canUseLocalFile()) {
    return (await withFileLock(readLocalFile)).slice(0, 200);
  }

  throw new Error("contact-storage-unavailable");
}
