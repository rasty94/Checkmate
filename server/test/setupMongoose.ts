import mongoose from "mongoose";

// Same setting as MongoDB.connect in src/db/db.mongo.ts.
mongoose.set("updatePipeline", true);
