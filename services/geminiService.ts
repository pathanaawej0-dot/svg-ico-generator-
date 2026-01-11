import { GoogleGenAI } from "@google/genai";
import { LogoConfig } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing from environment variables");
}

const ai = new GoogleGenAI({ apiKey: apiKey || 'DUMMY_KEY_FOR_BUILD' });

export const generateLogoSvg = async (config: LogoConfig): Promise<string> => {
  const model = "gemini-3-pro-preview"; 
  
  const prompt = `
    You are a Senior Design Lead specializing in Google's Material Design language and high-contrast UI assets.
    
    TASK: Create a professional, iconic symbolic mark (logomark) for: "${config.prompt}"

    SPECIFIC DESIGN RULES:
    1. **High Contrast Optimization**: If the user mentions "white accent" or "dark mode," use pure white (#FFFFFF) or extremely light grays for the primary paths.
    2. **Friendly Geometry**: Use simple, recognizable geometric shapes with soft, approachable edges.
    3. **Purposeful Overlap**: Create depth through clean intersections and layering of shapes, similar to Google's app icons.
    4. **Mathematical Precision**: Adhere strictly to grid logic. Every line, arc, and vertex must be mathematically balanced.
    5. **Functional Symbolism**: The icon must be abstract. NO text, NO names, NO realistic imagery.

    TECHNICAL CONSTRAINTS:
    - ViewBox="0 0 512 512".
    - Output ONLY the raw <svg> code.
    - Centered with exactly 15% padding from edges.
    - STRICT TRANSPARENCY: No background rectangles or filler layers.
    
    Start immediately with: <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        temperature: 0.2, // Lowered for stricter adherence to geometric white-accent requests
      }
    });

    let svgText = response.text || "";
    svgText = svgText.replace(/```xml/gi, '').replace(/```svg/gi, '').replace(/```/g, '').trim();

    const svgStartIndex = svgText.indexOf('<svg');
    if (svgStartIndex === -1) {
      throw new Error("The Design Engine encountered a rendering error.");
    }
    svgText = svgText.substring(svgStartIndex);

    let svgEndIndex = svgText.indexOf('</svg>');
    if (svgEndIndex === -1) {
        svgText += "</svg>";
    } else {
       svgText = svgText.substring(0, svgEndIndex + 6);
    }

    return svgText;
  } catch (error) {
    console.error("Error generating logo:", error);
    throw error;
  }
};