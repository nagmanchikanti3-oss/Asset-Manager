import { Router, type IRouter } from "express";
import { desc, eq, sql } from "drizzle-orm";
import { db, cropAdvisoriesTable, diseaseDiagnosticsTable } from "@workspace/db";
import { GetDashboardParams } from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/dashboard/:userId", async (req, res): Promise<void> => {
  const params = GetDashboardParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const userId = params.data.userId;

  const [
    cropAdvisories,
    diagnoses,
    allCropAdvisories,
  ] = await Promise.all([
    db
      .select()
      .from(cropAdvisoriesTable)
      .where(eq(cropAdvisoriesTable.userId, userId))
      .orderBy(desc(cropAdvisoriesTable.createdAt))
      .limit(5),
    db
      .select()
      .from(diseaseDiagnosticsTable)
      .where(eq(diseaseDiagnosticsTable.userId, userId))
      .orderBy(desc(diseaseDiagnosticsTable.createdAt))
      .limit(5),
    db
      .select()
      .from(cropAdvisoriesTable)
      .where(eq(cropAdvisoriesTable.userId, userId)),
  ]);

  // Count total records
  const [cropCount] = await db
    .select({ count: sql<number>`count(*)` })
    .from(cropAdvisoriesTable)
    .where(eq(cropAdvisoriesTable.userId, userId));

  const [diagnosisCount] = await db
    .select({ count: sql<number>`count(*)` })
    .from(diseaseDiagnosticsTable)
    .where(eq(diseaseDiagnosticsTable.userId, userId));

  // Aggregate top recommended crops from AI results
  const cropCounts: Record<string, number> = {};
  for (const advisory of allCropAdvisories) {
    const rec = advisory.aiRecommendation as { recommended_crops?: Array<{ crop_name: string }> };
    if (rec?.recommended_crops) {
      for (const crop of rec.recommended_crops) {
        cropCounts[crop.crop_name] = (cropCounts[crop.crop_name] ?? 0) + 1;
      }
    }
  }

  const topCrops = Object.entries(cropCounts)
    .map(([cropName, count]) => ({ cropName, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  res.json({
    totalCropAdvisories: Number(cropCount?.count ?? 0),
    totalDiagnoses: Number(diagnosisCount?.count ?? 0),
    recentCropAdvisories: cropAdvisories.map((a) => ({
      ...a,
      phLevel: Number(a.phLevel),
      temperature: Number(a.temperature),
      createdAt: a.createdAt.toISOString(),
    })),
    recentDiagnoses: diagnoses.map((d) => ({
      ...d,
      createdAt: d.createdAt.toISOString(),
    })),
    topCrops,
  });
});

export default router;
