import { metaApi } from "../config/meta.js";

export async function fetchInstagramPosts() {
  const { data } = await metaApi.get(
    `/${process.env.INSTAGRAM_ID}/media`,
    {
      params: {
        fields: "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp",
        access_token: process.env.INSTAGRAM_TOKEN,
      },
    }
  );

  return data.data;
}
