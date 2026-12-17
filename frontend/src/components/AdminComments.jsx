import { useState, useEffect } from 'react';
import { getComments, deleteCommentAdmin } from '../services/api';

export default function AdminComments({ post, onClose }) {
    const [comments, setComments] = useState([]);
    const [error, setError] = useState('');

    // Cargar comentarios del post
    useEffect(() => {
        let ignore = false;

        const loadComments = async () => {
            try {
                setError('');

                const data = await getComments(post.id);

                // Solo actualizamos si el efecto sigue vigente
                if (!ignore) {
                    setComments(data);
                }
            } catch (err) {
                if (!ignore) {
                    setError(err.message);
                }
            }
        };

        loadComments();

        // Limpieza: invalida la petición anterior
        return () => {
            ignore = true;
        };
    }, [post.id]);

    // Eliminar comentario
    const handleDelete = async (commentId) => {
        if (!window.confirm('¿Eliminar este comentario?')) return;

        try {
            await deleteCommentAdmin(commentId);

            // Actualizamos la lista sin el comentario eliminado
            setComments((prevComments) =>
                prevComments.filter((c) => c.id !== commentId),
            );
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="admin-comments-panel">
            <div className="admin-comments-header">
                <h4>Comentarios de: "{post.title}"</h4>

                <button onClick={onClose} className="close-btn">
                    Cerrar
                </button>
            </div>

            {error && <p className="error-msg">{error}</p>}

            {comments.length === 0 ? (
                <p>Este post no tiene comentarios.</p>
            ) : (
                <ul className="admin-comments-list">
                    {comments.map((comment) => (
                        <li key={comment.id} className="admin-comment-item">
                            <div>
                                <strong>
                                    {comment.author_name ||
                                        `Usuario #${comment.author_id}`}
                                </strong>

                                <p>{comment.content}</p>
                            </div>

                            <button
                                onClick={() => handleDelete(comment.id)}
                                className="delete-btn"
                            >
                                Eliminar
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
