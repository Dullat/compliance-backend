# Compliance Analysis - Backend

Express REST API that powers the Compliance Analysis platform. It handles authentication, data management (MongoDB), document and image uploads (Cloudinary), vector search indexing (Qdrant), and LLM analysis (Groq SDK).

## Core Technologies
- **Runtime:** Node.js (ES Modules)
- **Framework:** Express (v5.x)
- **Primary Database:** MongoDB + Mongoose
- **Vector Database:** Qdrant (`@qdrant/js-client-rest`)
- **Embeddings:** Hugging Face Inference API (`sentence-transformers/all-MiniLM-L6-v2`)
- **LLM Engine:** Groq SDK (`llama-3.1-8b-instant`)
- **Storage:** Cloudinary (`multer` and `multer-storage-cloudinary`)
- **Authentication:** JSON Web Tokens (JWT) saved in HTTP-only cookies

## Variables

`.env`

```env
MONGO_URI=kalksdfladslf
JWT_ACCESS_SECRET=qwawk qwak
CLOUDINARY_SECRET=idkidkdikdik
CLOUDINARY_NAME=new ver made my code go faaaaaa....
CLOUDINARY_KEY=ladjfnvdka
NODE_ENV=development
QUADRANT_API_KEY=it auto sleeps
QUADRANT_CLUSTER_ENDPOINT=lkajdljf
HUGGING_FACE_TOKEN=access_token
GROQ_API_KEY=groq not grok
CLIENT_URL=http://localhost:5173
```

## Setup

1. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Seed the database (MongoDB):**
   This populates the core compliance frameworks like FDA etc:
   ```bash
   node seed/seedFrameworks.js
   ```

3. **Initialize the Qdrant index:**
   This creates the required vector collection in Qdrant:
   ```bash
   node seed/create_index.js
   ```

4. **Start the API server:**
   ```bash
   node server.js
   ```
   The backend runs on `http://localhost:5000`.

## Directory Overview
- `config/`: Configuration files (Cloudinary connection).
- `controllers/`: Request handler logic (Auth, Compliance, Products, Organizations, Frameworks).
- `db/`: Database connections (MongoDB connection and Qdrant client initialization).
- `errors/`: Custom API exception classes (`BadRequest`, `Conflict`, `NotFound`).
- `middleware/`: Express middlewares for JWT validation, file uploads (Multer), and error handling.
- `models/`: Mongoose schemas (Auth, Framework, Organization, Product, Report).
- `routes/`: Express endpoint route definitions.
- `seed/`: Seeding scripts for MongoDB and Qdrant setup.
- `utils/`: Core utilities (JWT generation, Hugging Face embedding generator).
