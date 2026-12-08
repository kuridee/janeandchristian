"use server";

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

const listFilePath = path.join(process.cwd(), "app/rsvp/list.json");
const adminFilePath = path.join(process.cwd(), "app/rsvp/admin.json");

// Trims leading/trailing spaces and collapses multiple spaces into one
function cleanText(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

// Case-insensitive comparison after whitespace normalization
function isDuplicateName(list: RsvpGuest[], name: string, excludeId?: number): boolean {
  const normalizedTarget = cleanText(name).toLowerCase();
  return list.some(
    (item) =>
      item.id !== excludeId &&
      cleanText(item.guestName).toLowerCase() === normalizedTarget
  );
}

async function readGuestFile(): Promise<RsvpGuest[]> {
  try {
    const content = await fs.readFile(listFilePath, "utf-8");
    if (!content.trim()) return [];
    const parsed: unknown = JSON.parse(content);
    return Array.isArray(parsed) ? (parsed as RsvpGuest[]) : [];
  } catch (error: unknown) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      await fs.mkdir(path.dirname(listFilePath), { recursive: true });
      await fs.writeFile(listFilePath, "[]", "utf-8");
      return [];
    }
    console.error("Failed to read list.json:", error);
    return [];
  }
}

async function writeGuestFile(list: RsvpGuest[]): Promise<void> {
  await fs.mkdir(path.dirname(listFilePath), { recursive: true });
  await fs.writeFile(listFilePath, JSON.stringify(list, null, 2), "utf-8");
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

// Public action: Trims whitespace & blocks duplicates before saving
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

    const currentList = await readGuestFile();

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

    await writeGuestFile([...currentList, newGuest]);
    return { ok: true };
  } catch (error) {
    console.error("Failed to submit RSVP:", error);
    return { ok: false, error: "Failed to save RSVP. Please try again." };
  }
}

// Protected action: Authenticates against admin.json and returns guest list
export async function loginAndGetRsvpList(
  username: string,
  password: string
): Promise<{ ok: boolean; guests?: RsvpGuest[]; error?: string }> {
  const isValid = await verifyAdminCredentials(username, password);
  if (!isValid) {
    return { ok: false, error: "Invalid username or password." };
  }

  const guests = await readGuestFile();
  return { ok: true, guests };
}

// Protected action: Adds a guest manually with duplicate & whitespace checks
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
    const currentList = await readGuestFile();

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
    await writeGuestFile(updatedList);
    return { ok: true, guests: updatedList };
  } catch (error) {
    console.error("Failed to add guest:", error);
    return { ok: false, error: "Failed to add guest." };
  }
}

// Protected action: Saves status updates or deletions (also sanitizes strings)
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

    await writeGuestFile(sanitizedList);
    return { ok: true };
  } catch (error) {
    console.error("Failed to update list.json:", error);
    return { ok: false, error: "Failed to save changes." };
  }
}