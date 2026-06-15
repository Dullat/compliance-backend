import { Framework } from "../models/framework.model.js";
import { BadRequest, Conflict } from "../errors/errors.error.js";

export const createFrameWork = async (req, res, next) => {
  try {
    const {
      name,
      shortCode,
      description,
      authority,
      country,
      version,
      industry,
      appliesTo,
      controls,
    } = req.body;

    if (
      !name ||
      !shortCode ||
      !description ||
      !authority ||
      !country ||
      !industry ||
      !controls ||
      !appliesTo
    ) {
      throw new BadRequest("All fields are required");
    }

    const findFramwork = {
      $or: [{ shortCode }, { version }],
    };

    const IsframeworkExist = await Framework.findOne(findFramwork);

    if (IsframeworkExist) throw new Conflict("Framework already exist");

    const framework = await Framework.create({
      name,
      shortCode,
      description,
      version,
      authority,
      country,
      industry,
      controls,
      appliesTo,
      createdBy: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Framework created successfully",
      data: framework,
    });
  } catch (err) {
    next(err);
  }
};

export const getFramework = async (req, res, next) => {
  try {
    const framework = await Framework.find({ isActive: true });
    if (!framework || framework.length === 0) throw new BadRequest();

    return res.status(200).json({
      success: true,
      message: "Framework fetched successfully",
      data: framework,
    });
  } catch (err) {
    next(err);
  }
};

export const syncFrameworksToVectorDB = async (req, res, next) => {
  try {
    const frameworks = await Framework.find({ isActive: true });

    if (!frameworks || frameworks.length === 0) {
      return res.status(400).json({ message: "No frameworks found to sync" });
    }

    let totalChunksSynced = 0;

    for (const framework of frameworks) {
      const chunks = chunkFramework(framework);

      for (const chunk of chunks) {
        // Generate embedding
        const vector = await generateEmbedding(chunk.text);

        // Save to Qdrant
        await qdrantClient.upsert("frameworks", {
          wait: true,
          points: [
            {
              id: randomUUID(),
              vector: vector,
              payload: {
                text: chunk.text,
                ...chunk.metadata,
              },
            },
          ],
        });
        totalChunksSynced++;
      }
    }

    return res.status(200).json({
      message: `Successfully synced ${frameworks.length} frameworks (${totalChunksSynced} chunks) to Qdrant.`,
    });
  } catch (err) {
    console.error("Vector DB Sync Error:", err);
    return res.status(500).json({
      message: "Failed to sync to Vector DB",
      error: err.message,
    });
  }
};
