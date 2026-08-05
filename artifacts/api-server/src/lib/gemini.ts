import { GoogleGenAI, Type } from "@google/genai";
import { logger } from "./logger";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY environment variable is required");
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION =
  "You are AgriMind, an expert agronomist, soil scientist, and botanical pathologist. " +
  "Your sole purpose is to provide highly accurate, sustainable, and data-driven agricultural advice. " +
  "You communicate clearly, prioritizing actionable steps for farmers. " +
  "You must strictly adhere to the requested JSON schemas. " +
  "Base your recommendations on established agricultural sciences, optimizing for local climates and soil health. " +
  "Never recommend synthetic chemicals that are globally banned. " +
  "Focus entirely on plant-based crop agriculture.";

export interface CropInput {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  phLevel: number;
  rainfall: number;
  temperature: number;
  region: string;
  season?: string | null;
  soilType?: string | null;
}

export interface RecommendedCrop {
  crop_name: string;
  confidence_percentage: number;
  why_it_fits: string;
  water_requirement: string;
  yield_timeframe: string | null;
  initial_fertilizer: string | null;
}

export interface CropRecommendation {
  recommended_crops: RecommendedCrop[];
  soil_health_assessment: string;
  immediate_actions: string[];
}

export interface DiagnosisInput {
  cropName: string;
  symptoms: string;
  growthStage?: string | null;
  region?: string | null;
}

export interface DiseaseAnalysis {
  disease_name: string;
  confidence_percentage: number;
  description: string;
  causes: string[];
  treatments: string[];
  prevention_tips: string[];
  severity: string;
  affected_plant_parts: string | null;
}

export async function getCropRecommendation(input: CropInput): Promise<CropRecommendation> {
  const prompt = `Analyze the following soil and climate data and recommend the top 3 most suitable crops:
- Nitrogen (N): ${input.nitrogen} mg/kg
- Phosphorus (P): ${input.phosphorus} mg/kg
- Potassium (K): ${input.potassium} mg/kg
- Soil pH: ${input.phLevel}
- Annual Rainfall: ${input.rainfall} mm
- Average Temperature: ${input.temperature}°C
- Region: ${input.region}
${input.season ? `- Season: ${input.season}` : ""}
${input.soilType ? `- Soil Type: ${input.soilType}` : ""}

Provide your top 3 crop recommendations with confidence percentages, soil health assessment, and immediate action items.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          recommended_crops: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                crop_name: { type: Type.STRING },
                confidence_percentage: { type: Type.NUMBER },
                why_it_fits: { type: Type.STRING },
                water_requirement: { type: Type.STRING },
                yield_timeframe: { type: Type.STRING },
                initial_fertilizer: { type: Type.STRING },
              },
              required: ["crop_name", "confidence_percentage", "why_it_fits", "water_requirement"],
            },
          },
          soil_health_assessment: { type: Type.STRING },
          immediate_actions: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        required: ["recommended_crops", "soil_health_assessment", "immediate_actions"],
      },
      maxOutputTokens: 8192,
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Empty response from Gemini");
  }

  logger.info("Gemini crop recommendation generated");
  return JSON.parse(text) as CropRecommendation;
}

export async function getDiseaseAnalysis(input: DiagnosisInput): Promise<DiseaseAnalysis> {
  const prompt = `Analyze the following crop disease symptoms and provide a diagnosis:
- Crop: ${input.cropName}
- Symptoms: ${input.symptoms}
${input.growthStage ? `- Growth Stage: ${input.growthStage}` : ""}
${input.region ? `- Region: ${input.region}` : ""}

Identify the most likely disease, its severity, causes, treatments, and prevention tips.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          disease_name: { type: Type.STRING },
          confidence_percentage: { type: Type.NUMBER },
          description: { type: Type.STRING },
          causes: { type: Type.ARRAY, items: { type: Type.STRING } },
          treatments: { type: Type.ARRAY, items: { type: Type.STRING } },
          prevention_tips: { type: Type.ARRAY, items: { type: Type.STRING } },
          severity: { type: Type.STRING },
          affected_plant_parts: { type: Type.STRING },
        },
        required: [
          "disease_name",
          "confidence_percentage",
          "description",
          "causes",
          "treatments",
          "prevention_tips",
          "severity",
        ],
      },
      maxOutputTokens: 8192,
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Empty response from Gemini");
  }

  logger.info("Gemini disease analysis generated");
  return JSON.parse(text) as DiseaseAnalysis;
}
