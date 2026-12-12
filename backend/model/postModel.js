import pool from '../db/pool.js';

export async function createPost(title, content, author_id) {
    const result = await pool.query(
        'INSERT INTO posts (title, content, author_id) VALUES ($1, $2, $3) RETURNING *;',
        [title, content, author_id],
    );
    return result.rows[0];
}

export async function getPublishedPosts() {
    const { rows } = await pool.query(
        "SELECT * FROM posts WHERE status = 'published' ORDER BY published_at DESC;",
    );
    return rows;
}

export async function getAllPosts() {
    const { rows } = await pool.query(
        'SELECT * FROM posts ORDER BY created_at DESC;',
    );
    return rows;
}

export async function getPostById(id) {
    const { rows } = await pool.query('SELECT * FROM posts WHERE id = $1', [
        id,
    ]);
    return rows[0];
}

export async function updatePostStatus(id, status) {
    const result = await pool.query(
        `UPDATE posts
         SET status = $1::varchar,
             published_at = CASE
                 WHEN $1::varchar = 'published' THEN NOW()
                 ELSE NULL
             END
         WHERE id = $2
         RETURNING *;`,
        [status, id],
    );

    return result.rows[0];
}

export async function deletePost(id) {
    const result = await pool.query(
        'DELETE FROM posts WHERE id = $1 RETURNING *;',
        [id],
    );
    return result.rows[0];
}
