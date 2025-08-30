// Make TypeScript aware of the global tmImage object from the script tag in index.html
declare const tmImage: any;

import { AbacaResult } from '../types';

const modelURL = "https://teachablemachine.withgoogle.com/models/4QpZJrIp_/model.json";
const metadataURL = "https://teachablemachine.withgoogle.com/models/4QpZJrIp_/metadata.json";

let model: any = null;

// Static data for each grade, since the TM model only provides grade and confidence.
const gradeData: { [key: string]: Omit<AbacaResult, 'grade' | 'confidence'> } = {
    "s2": {
        description: "A superior grade of abaca fiber, characterized by its fine texture, excellent luster, and very light cream color. It has high tensile strength.",
        price: "$3.50 - $4.00 USD",
        uses: ["High-quality pulp and paper", "Textiles", "Cordage", "Specialty crafts"],
    },
    "g": {
        description: "A good grade of abaca fiber, with a slightly coarser texture than s2. It has good strength and a light ivory to cream color.",
        price: "$2.80 - $3.20 USD",
        uses: ["Pulp for specialty papers", "Cordage and ropes", "Handicrafts", "Automotive components"],
    },
    "s3": {
        description: "A standard grade of abaca fiber with decent strength but some discoloration and a coarser texture than higher grades.",
        price: "$2.40 - $2.80 USD",
        uses: ["General purpose ropes", "Twines", "Geotextiles", "Durable paper products"],
    },
    "m1": {
        description: "A lower grade of abaca fiber, typically darker in color and much coarser. It may contain more impurities.",
        price: "$1.80 - $2.10 USD",
        uses: ["Low-grade cordage", "Filling material", "Biodegradable plastics", "Composites"],
    },
    "Unclassified": {
        description: "The grade could not be determined. The fiber may be of a non-standard type, or the image quality is insufficient for analysis.",
        price: "N/A",
        uses: ["Further inspection required"],
    }
};

export async function loadModel() {
    if (model) return; // Model already loaded
    try {
        model = await tmImage.load(modelURL, metadataURL);
        console.log("Teachable Machine model loaded.");
    } catch (error) {
        console.error("Error loading Teachable Machine model:", error);
        throw new Error("Could not load the analysis model.");
    }
}

export async function analyzeAbacaImage(imageElement: HTMLImageElement): Promise<AbacaResult> {
    if (!model) {
        throw new Error("Analysis model is not loaded yet.");
    }
    try {
        const prediction = await model.predict(imageElement);

        if (!prediction || prediction.length === 0) {
            throw new Error("No prediction could be made from the image.");
        }

        const topPrediction = prediction.reduce((prev: any, current: any) => (prev.probability > current.probability) ? prev : current);
        
        const modelOutputGrade = topPrediction.className;
        const confidence = `${(topPrediction.probability * 100).toFixed(1)}%`;

        const gradeMapping: { [key: string]: string } = {
            "S2": "s2",
            "G": "g",
            "JK": "s3",
            "M1": "m1",
        };

        const grade = gradeMapping[modelOutputGrade] || "Unclassified";

        const staticData = gradeData[grade] || gradeData["Unclassified"];

        return {
            grade,
            confidence,
            ...staticData,
        };
    } catch (error) {
        console.error("Error during Teachable Machine prediction:", error);
        if (error instanceof Error) {
            throw new Error(`Prediction failed: ${error.message}`);
        }
        throw new Error("An unknown error occurred during prediction.");
    }
}