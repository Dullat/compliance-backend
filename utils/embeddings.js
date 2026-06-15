import { HfInference } from "@huggingface/inference";
import "dotenv/config";

const hf = new HfInference(process.env.HUGGING_FACE_TOKEN);

/**
 * Generate a vector embedding for a given text chenk using a free hugging face model
 * @param {string} text - the text to vectorize
 * @returns {Promise<number[]>} - the vector embedding (array of numbers)
 */

export const generateEmbedding = async (text) => {
  try {
    const response = await hf.featureExtraction({
      model: "sentence-transformers/all-MiniLM-L6-v2",
      inputs: text,
    });

    return response;
  } catch (err) {
    console.error("Error generation embedding:", error);
    throw error;
  }
};
