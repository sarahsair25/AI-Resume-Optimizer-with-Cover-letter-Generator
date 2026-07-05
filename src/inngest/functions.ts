import { inngest } from "@/lib/inngest-client";
import { eventType } from "inngest";
import { generatePdf, generateDocx } from "@/lib/export-resume";
import { redis } from "@/lib/redis";
export const processPdfExport = inngest.createFunction(
  { id: "process-pdf-export", triggers: eventType("app/export.pdf.requested") },
  async ({ event, step }) => {
    const { data, jobId } = event.data as { data: any; jobId: string };
    await step.run("generate-pdf", async () => generatePdf(data));
    await step.run("update-status", async () => {
      await redis.set(`export:${jobId}`, { status: "completed", type: "pdf", timestamp: Date.now() });
    });
    return { jobId, status: "success" };
  }
);
export const processDocxExport = inngest.createFunction(
  { id: "process-docx-export", triggers: eventType("app/export.docx.requested") },
  async ({ event, step }) => {
    const { data, jobId } = event.data as { data: any; jobId: string };
    await step.run("generate-docx", async () => generateDocx(data));
    await step.run("update-status", async () => {
      await redis.set(`export:${jobId}`, { status: "completed", type: "docx", timestamp: Date.now() });
    });
    return { jobId, status: "success" };
  }
);
