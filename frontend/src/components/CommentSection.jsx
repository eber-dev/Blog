import { useState, useEffect } from 'react';
import { getComments, createComment } from '../services/api';

export default function CommentSection({ postId }) {
    const [comments, setComments] = useState([]);

    const [authorName, setAuthorName] = useState('');
    const [content, setContent] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchComments = async () => {
            try {
                const data = await getComments(postId);
                setComments(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchComments();
    }, [postId]);

    const handleSubmit = async (e) => {
        e.preventDefault(); // Evita que la página se recargue al enviar el form
        setError('');

        if (!content.trim()) {
            setError('El comentario no puede estar vacío');
            return;
        }

        try {
            const newComment = await createComment(postId, {
                author_name: authorName.trim() || 'Anónimo',
                content: content.trim(),
            });

            setComments([...comments, newComment.comment]);

            setAuthorName('');
            setContent('');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <section className="comments-section">
            <h3>Comentarios ({comments.length})</h3>

            {comments.length === 0 ? (
                <p className="no-comments">Sé el primero en comentar.</p>
            ) : (
                <ul className="comments-list">
                    {comments.map((comment) => (
                        <li key={comment.id} className="comment-item">
                            <div className="comment-header">
                                <strong>
                                    {comment.author_name ||
                                        `Usuario #${comment.author_id}`}
                                </strong>
                                <small>
                                    {new Date(
                                        comment.created_at,
                                    ).toLocaleString()}
                                </small>
                            </div>
                            <p>{comment.content}</p>
                        </li>
                    ))}
                </ul>
            )}

            <form onSubmit={handleSubmit} className="comment-form">
                <h4>Deja un comentario</h4>

                {error && <p className="error-msg">{error}</p>}

                <input
                    type="text"
                    placeholder="Tu nombre (opcional)"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                />

                <textarea
                    placeholder="Escribe tu comentario..."
                    rows="3"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                />

                <button type="submit">Publicar comentario</button>
            </form>
        </section>
    );
}
