import express from "express";
import cors from "cors";
import instagramRoutes from "./routes/instagram.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/instagram", instagramRoutes);

export default app;
