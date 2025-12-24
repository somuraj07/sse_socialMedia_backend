import { fetchInstagramPosts } from "../services/instagram.service.js";

export async function getInstagramPosts(req, res) {
  try {
    const posts = await fetchInstagramPosts();
    res.json(posts);
  } catch (error) {
    res.status(500).json({
      error: "Failed to fetch Instagram posts",
      details: error.response?.data || error.message,
    });
  }
}
