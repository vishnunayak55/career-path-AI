import { GoogleGenAI, Type } from "@google/genai";
import { CareerRoadmap, CareerPreview } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Helper to generate a unique ID
const generateId = () => Math.random().toString(36).substr(2, 9);

export const getPopularCareers = async (): Promise<CareerPreview[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: 'Generate a list of 6 trending modern careers in technology, design, and science.',
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              icon: { type: Type.STRING, description: "A single emoji representing the career" },
              popularity: { type: Type.STRING, description: "e.g., 'Very High', 'Growing'" }
            },
            required: ['title', 'description', 'icon', 'popularity']
          }
        }
      }
    });
    
    return JSON.parse(response.text) as CareerPreview[];
  } catch (error) {
    console.error("Error fetching careers:", error);
    // Fallback data
    return [
      { title: "Full Stack Developer", description: "Build web applications from front to back.", icon: "💻", popularity: "High" },
      { title: "Data Scientist", description: "Analyze complex data to drive decisions.", icon: "📊", popularity: "Very High" },
      { title: "UX/UI Designer", description: "Design intuitive and beautiful user interfaces.", icon: "🎨", popularity: "Growing" },
      { title: "AI Engineer", description: "Develop machine learning models and AI systems.", icon: "🤖", popularity: "Exploding" },
      { title: "Cybersecurity Analyst", description: "Protect systems and networks from threats.", icon: "🔒", popularity: "High" },
      { title: "Product Manager", description: "Guide the success of a product and lead teams.", icon: "🚀", popularity: "Stable" },
    ];
  }
};

export const generateRoadmap = async (careerTitle: string): Promise<CareerRoadmap> => {
  const systemInstruction = `You are an expert career counselor and curriculum designer. 
  Create a detailed step-by-step learning roadmap for the requested career. 
  Break it down into 3 distinct phases (e.g., Foundations, Proficiency, Mastery).
  For each skill, suggest REAL, high-quality learning resources (specific course names, book titles, or reputable website names).
  Do NOT use generic placeholders like 'Online Course'. Be specific.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Create a roadmap for becoming a ${careerTitle}.`,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            careerName: { type: Type.STRING },
            description: { type: Type.STRING },
            phases: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Name of the phase, e.g., 'Phase 1: The Basics'" },
                  description: { type: Type.STRING },
                  skills: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        name: { type: Type.STRING },
                        description: { type: Type.STRING },
                        resources: {
                          type: Type.ARRAY,
                          items: {
                            type: Type.OBJECT,
                            properties: {
                              name: { type: Type.STRING },
                              url: { type: Type.STRING, description: "A valid search URL or direct link if known, otherwise a search query URL" },
                              type: { type: Type.STRING, enum: ['Course', 'Video', 'Article', 'Book', 'Project'] }
                            },
                            required: ['name', 'url', 'type']
                          }
                        }
                      },
                      required: ['name', 'description', 'resources']
                    }
                  }
                },
                required: ['title', 'description', 'skills']
              }
            }
          },
          required: ['careerName', 'description', 'phases']
        }
      }
    });

    const data = JSON.parse(response.text);
    
    // Enrich with IDs for React keys
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    data.phases.forEach((phase: any) => {
      phase.id = generateId();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      phase.skills.forEach((skill: any) => {
        skill.id = generateId();
      });
    });

    return data as CareerRoadmap;
  } catch (error) {
    console.error("Error generating roadmap:", error);
    throw new Error("Failed to generate roadmap. Please try again.");
  }
};
