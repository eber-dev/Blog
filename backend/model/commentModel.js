import pool from '../db/pool.js';

export async function createComment(
    post_id,
    content,
    author_id = null,
    author_name = null,
) {
    const result = await pool.query(
        'INSERT INTO comments (post_id, content, author_id, author_name) VALUES ($1, $2, $3, $4) RETURNING *;',
        [post_id, content, author_id, author_name],
    );
    return result.rows[0];
}

export async function getCommentsByPost(post_id) {
    const { rows } = await pool.query(
        'SELECT * FROM comments WHERE post_id = $1 ORDER BY created_at ASC;',
        [post_id],
    );
    return rows;
}

export async function deleteComment(id) {
    const result = await pool.query(
        'DELETE FROM comments WHERE id = $1 RETURNING *;',
        [id],
    );
    return result.rows[0];
}
