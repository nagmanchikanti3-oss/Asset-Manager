import { Router, type IRouter } from "express";
import { db, cropAdvisoriesTable, diseaseDiagnosticsTable } from "@workspace/db";
import { AdviseCropBody, AdviseDiagnoseBody } from "@workspace/api-zod";
import { getCropRecommendation, getDiseaseAnalysis } from "../../lib/gemini";

const router: IRouter = Router();

router.post("/advise/crop", async (req, res): Promise<void> => {
  const parsed = AdviseCropBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const data = parsed.data;

  try {
    const aiRecommendation = await getCropRecommendation({
      nitrogen: data.nitrogen,
      phosphorus: data.phosphorus,
      potassium: data.potassium,
      phLevel: data.phLevel,
      rainfall: data.rainfall,
      temperature: data.temperature,
      region: data.region,
      season: data.season,
      soilType: data.soilType,
    });

    const [advisory] = await db
      .insert(cropAdvisoriesTable)
      .values({
        userId: data.userId ?? null,
        nitrogen: Math.round(data.nitrogen),
        phosphorus: Math.round(data.phosphorus),
        potassium: Math.round(data.potassium),
        phLevel: String(data.phLevel),
        rainfall: Math.round(data.rainfall),
        temperature: String(data.temperature),
        region: data.region,
        season: data.season ?? null,
        soilType: data.soilType ?? null,
        aiRecommendation,
      })
      .returning();

    res.status(201).json({
      ...advisory,
      phLevel: Number(advisory.phLevel),
      temperature: Number(advisory.temperature),
      createdAt: advisory.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get crop recommendation");
    res.status(500).json({ error: "Failed to generate crop recommendation" });
  }
});

router.post("/advise/diagnose", async (req, res): Promise<void> => {
  const parsed = AdviseDiagnoseBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const data = parsed.data;

  try {
    const aiDiagnosis = await getDiseaseAnalysis({
      cropName: data.cropName,
      symptoms: data.symptoms,
      growthStage: data.growthStage,
      region: data.region,
    });

    const [diagnosis] = await db
      .insert(diseaseDiagnosticsTable)
      .values({
        userId: data.userId ?? null,
        cropName: data.cropName,
        symptoms: data.symptoms,
        growthStage: data.growthStage ?? null,
        region: data.region ?? null,
        aiDiagnosis,
      })
      .returning();

    res.status(201).json({
      ...diagnosis,
      createdAt: diagnosis.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get disease diagnosis");
    res.status(500).json({ error: "Failed to generate disease diagnosis" });
  }
});

export default router;
