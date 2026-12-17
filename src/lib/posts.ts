import pool from "./db";

export type Post = {
  id: string;
  caption: string;
  climbName: string | null;
  grade: string | null;
  climbingStyle: string | null;
  location: string | null;
  createdAt: Date;
  displayName: string;
  username: string;
};

export async function getPosts() {
  const result = await pool.query<Post>(`
    SELECT
      posts.id,
      posts.caption,
      posts.climb_name AS "climbName",
      posts.grade,
      posts.climbing_style AS "climbingStyle",
      posts.location,
      posts.created_at AS "createdAt",
      users.display_name AS "displayName",
      users.username
    FROM posts
    JOIN users ON posts.author_id = users.id
    ORDER BY posts.created_at DESC
  `);

  return result.rows;
}

// TODO: author details should come from authenticated user session, not from the form data. This is just a placeholder for now.
export async function createPost(post: Post) {
  const result = await pool.query<Post>(
    `
    INSERT INTO posts (caption, climb_name, grade, climbing_style, location, author_id)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING id, caption, climb_name AS "climbName", grade, climbing_style AS "climbingStyle", location, created_at AS "createdAt"
  `,
    [
      post.caption,
      post.climbName,
      post.grade,
      post.climbingStyle,
      post.location,
      post.id, // Placeholder author ID
      post.displayName, // Placeholder display name
      post.username, // Placeholder username
      post.createdAt, // Placeholder created_at
    ],
  );
  return result.rows[0];
}
