import { promises as fs } from "fs";
import path from "path";
import type { StoredLead } from "./leadSchema";

const leadsFilePath = path.join(process.cwd(), "data", "leads.json");

async function readExistingLeads(): Promise<StoredLead[]> {
  try {
    const content = await fs.readFile(leadsFilePath, "utf8");
    const parsed = JSON.parse(content);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

export async function saveLeadToDemoStorage(lead: StoredLead) {
  await fs.mkdir(path.dirname(leadsFilePath), { recursive: true });
  const leads = await readExistingLeads();
  leads.unshift(lead);
  await fs.writeFile(leadsFilePath, `${JSON.stringify(leads, null, 2)}\n`, "utf8");
}
