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

type CreatePostInput = {
  authorId: string;
  caption: string;
  climbName: string | null;
  grade: string | null;
  climbingStyle: string | null;
  location: string | null;
};

export async function createPost(post: CreatePostInput) {
  await pool.query(
    `INSERT INTO posts
      (author_id, caption, climb_name, grade, climbing_style, location)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [
      post.authorId,
      post.caption,
      post.climbName,
      post.grade,
      post.climbingStyle,
      post.location,
    ],
  );
}
