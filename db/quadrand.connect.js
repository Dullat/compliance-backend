import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

const qClient = new QdrantClient({
  host: process.env.QUADRANT_CLUSTER_ENDPOINT,
  apiKey: process.env.QUADRANT_API_KEY,
  port: 443,
  https: true,
  checkCompatibility: false,
});

const initFrameworkCollection = async () => {
  const collectionName = "frameworks";
  try {
    const res = await qdrantClient.getCollections();
    const exists = res.collections.some((c) => c.name === collectionName);

    if (!exists) {
      await qdrantClient.createCollection(collectionName, {
        vectors: {
          size: 384,
          distance: "Cosine",
        },
      });
      await qdrantClient.createPayloadIndex(collectionName, {
        field_name: "frameworkId",
        field_schema: "keyword",
      });
      console.log(
        `Qdrant Collection '${collectionName}' created successfully.`,
      );
    } else {
      console.log(`ℹ️ Qdrant Collection '${collectionName}' already exists.`);
    }
  } catch (err) {
    console.error(
      `Error setting up Qdrant Collection '${collectionName}':`,
      err,
    );
  }
};

try {
  const res = await qClient.getCollections();
  console.log("Qudrant connected...", res.collections.length);
} catch (err) {
  console.log(err);
}

export default qClient;
