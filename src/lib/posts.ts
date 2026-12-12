import pool from "./db";

export async function getPosts() {
  const result = await pool.query(`
    SELECT
      posts.id,
      posts.caption,
      posts.climb_name,
      posts.grade,
      posts.climbing_style,
      posts.location,
      posts.created_at,
      users.display_name,
      users.username
    FROM posts
    JOIN users ON posts.author_id = users.id
    ORDER BY posts.created_at DESC
  `);

  return result.rows;
}
