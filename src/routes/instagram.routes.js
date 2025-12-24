import express from "express";
import { getInstagramPosts } from "../controllers/instagram.controller.js";

const router = express.Router();

router.get("/posts", getInstagramPosts);

export default router;
