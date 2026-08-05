import { Router, type IRouter } from "express";
import { desc, eq } from "drizzle-orm";
import { db, cropAdvisoriesTable, diseaseDiagnosticsTable } from "@workspace/db";
import { GetHistoryParams, GetCropHistoryParams, GetDiagnosisHistoryParams } from "@workspace/api-zod";

const router: IRouter = Router();

function formatCropAdvisory(row: typeof cropAdvisoriesTable.$inferSelect) {
  return {
    ...row,
    phLevel: Number(row.phLevel),
    temperature: Number(row.temperature),
    createdAt: row.createdAt.toISOString(),
  };
}

function formatDiagnosis(row: typeof diseaseDiagnosticsTable.$inferSelect) {
  return {
    ...row,
    createdAt: row.createdAt.toISOString(),
  };
}

router.get("/history/:userId", async (req, res): Promise<void> => {
  const params = GetHistoryParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const userId = params.data.userId;

  const [cropAdvisories, diagnoses] = await Promise.all([
    db
      .select()
      .from(cropAdvisoriesTable)
      .where(eq(cropAdvisoriesTable.userId, userId))
      .orderBy(desc(cropAdvisoriesTable.createdAt))
      .limit(50),
    db
      .select()
      .from(diseaseDiagnosticsTable)
      .where(eq(diseaseDiagnosticsTable.userId, userId))
      .orderBy(desc(diseaseDiagnosticsTable.createdAt))
      .limit(50),
  ]);

  res.json({
    cropAdvisories: cropAdvisories.map(formatCropAdvisory),
    diagnoses: diagnoses.map(formatDiagnosis),
  });
});

router.get("/history/crops/:userId", async (req, res): Promise<void> => {
  const params = GetCropHistoryParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const advisories = await db
    .select()
    .from(cropAdvisoriesTable)
    .where(eq(cropAdvisoriesTable.userId, params.data.userId))
    .orderBy(desc(cropAdvisoriesTable.createdAt))
    .limit(50);

  res.json(advisories.map(formatCropAdvisory));
});

router.get("/history/diagnoses/:userId", async (req, res): Promise<void> => {
  const params = GetDiagnosisHistoryParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const diagnoses = await db
    .select()
    .from(diseaseDiagnosticsTable)
    .where(eq(diseaseDiagnosticsTable.userId, params.data.userId))
    .orderBy(desc(diseaseDiagnosticsTable.createdAt))
    .limit(50);

  res.json(diagnoses.map(formatDiagnosis));
});

export default router;
