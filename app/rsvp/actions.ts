"use server";

import { Redis } from "@upstash/redis";
import fs from "fs/promises";
import path from "path";

export interface RsvpGuest {
  id: number;
  guestName: string;
  attending: "Attending" | "Declined" | "Pending";
  guestCount: number;
  dietaryNotes: string;
  submittedAt: string;
}

interface AdminAccount {
  username: string;
  password: string;
}

// Automatically reads UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN from env
const redis = Redis.fromEnv();
const REDIS_GUEST_KEY = "wedding:rsvp:guests";

// admin.json is read-only, so reading it from the bundle works fine on Vercel
const adminFilePath = path.join(process.cwd(), "app/rsvp/admin.json");

function cleanText(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

function isDuplicateName(
  list: RsvpGuest[],
  name: string,
  excludeId?: number
): boolean {
  const normalizedTarget = cleanText(name).toLowerCase();
  return list.some(
    (item) =>
      item.id !== excludeId &&
      cleanText(item.guestName).toLowerCase() === normalizedTarget
  );
}

async function readGuestList(): Promise<RsvpGuest[]> {
  try {
    const data = await redis.get<RsvpGuest[]>(REDIS_GUEST_KEY);
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Failed to read from Redis:", error);
    return [];
  }
}

async function writeGuestList(list: RsvpGuest[]): Promise<void> {
  await redis.set(REDIS_GUEST_KEY, list);
}

async function verifyAdminCredentials(
  username: string,
  password: string
): Promise<boolean> {
  try {
    const content = await fs.readFile(adminFilePath, "utf-8");
    const parsed: unknown = JSON.parse(content);
    if (!Array.isArray(parsed)) return false;

    const cleanUser = cleanText(username).toLowerCase();
    return (parsed as AdminAccount[]).some(
      (acc) =>
        cleanText(acc.username).toLowerCase() === cleanUser &&
        acc.password === password
    );
  } catch (error) {
    console.error("Failed to read admin.json:", error);
    return false;
  }
}

export async function submitGuestRsvp(input: {
  guestName: string;
  attending: "Attending" | "Declined";
  guestCount: number;
  dietaryNotes: string;
}): Promise<{ ok: boolean; error?: string }> {
  try {
    const cleanedName = cleanText(input.guestName);
    const cleanedNotes = cleanText(input.dietaryNotes);

    if (!cleanedName) {
      return { ok: false, error: "Please enter your name." };
    }

    const currentList = await readGuestList();

    if (isDuplicateName(currentList, cleanedName)) {
      return {
        ok: false,
        error: `An RSVP for "${cleanedName}" has already been submitted.`,
      };
    }

    const newGuest: RsvpGuest = {
      id: Date.now(),
      guestName: cleanedName,
      attending: input.attending,
      guestCount:
        input.attending === "Declined" ? 0 : Math.max(1, input.guestCount),
      dietaryNotes: cleanedNotes,
      submittedAt: new Date().toISOString(),
    };

    await writeGuestList([...currentList, newGuest]);
    return { ok: true };
  } catch (error) {
    console.error("Failed to submit RSVP:", error);
    return { ok: false, error: "Failed to save RSVP. Please try again." };
  }
}

export async function loginAndGetRsvpList(
  username: string,
  password: string
): Promise<{ ok: boolean; guests?: RsvpGuest[]; error?: string }> {
  const isValid = await verifyAdminCredentials(username, password);
  if (!isValid) {
    return { ok: false, error: "Invalid username or password." };
  }

  const guests = await readGuestList();
  return { ok: true, guests };
}

export async function addAdminGuest(
  username: string,
  password: string,
  input: {
    guestName: string;
    attending: RsvpGuest["attending"];
    guestCount: number;
    dietaryNotes: string;
  }
): Promise<{ ok: boolean; guests?: RsvpGuest[]; error?: string }> {
  const isValid = await verifyAdminCredentials(username, password);
  if (!isValid) {
    return { ok: false, error: "Unauthorized." };
  }

  const cleanedName = cleanText(input.guestName);
  const cleanedNotes = cleanText(input.dietaryNotes);

  if (!cleanedName) {
    return { ok: false, error: "Guest name cannot be empty." };
  }

  try {
    const currentList = await readGuestList();

    if (isDuplicateName(currentList, cleanedName)) {
      return {
        ok: false,
        error: `"${cleanedName}" is already in the guest list.`,
      };
    }

    const newEntry: RsvpGuest = {
      id: Date.now(),
      guestName: cleanedName,
      attending: input.attending,
      guestCount:
        input.attending === "Declined" ? 0 : Math.max(1, input.guestCount),
      dietaryNotes: cleanedNotes,
      submittedAt: new Date().toISOString(),
    };

    const updatedList = [...currentList, newEntry];
    await writeGuestList(updatedList);
    return { ok: true, guests: updatedList };
  } catch (error) {
    console.error("Failed to add guest:", error);
    return { ok: false, error: "Failed to add guest." };
  }
}

export async function saveAdminRsvpList(
  username: string,
  password: string,
  list: RsvpGuest[]
): Promise<{ ok: boolean; error?: string }> {
  const isValid = await verifyAdminCredentials(username, password);
  if (!isValid) {
    return { ok: false, error: "Unauthorized." };
  }

  try {
    const sanitizedList = list.map((g) => ({
      ...g,
      guestName: cleanText(g.guestName),
      dietaryNotes: cleanText(g.dietaryNotes),
    }));

    await writeGuestList(sanitizedList);
    return { ok: true };
  } catch (error) {
    console.error("Failed to update guest list:", error);
    return { ok: false, error: "Failed to save changes." };
  }
}