// seed/create_index.js
import qdrantClient from "../db/quadrand.connect.js";

const createIndex = async () => {
  try {
    // Step 1: create collection if it doesn't exist
    const res = await qdrantClient.getCollections();
    const exists = res.collections.some((c) => c.name === "frameworks");

    if (!exists) {
      console.log("Creating collection...");
      await qdrantClient.createCollection("frameworks", {
        vectors: {
          size: 384,
          distance: "Cosine",
        },
      });
      console.log("Collection created!");
    } else {
      console.log("Collection already exists, skipping...");
    }

    // Step 2: create the index
    console.log("Creating payload index for frameworkId...");
    await qdrantClient.createPayloadIndex("frameworks", {
      field_name: "frameworkId",
      field_schema: "keyword",
    });
    console.log("Index created successfully!");
  } catch (error) {
    console.error("Error:", error.message);
  }
};

createIndex();
