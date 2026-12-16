import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPostById } from '../services/api';
import CommentSection from './CommentSection';

export default function PostDetail() {
    const [post, setPost] = useState(null);

    const { id } = useParams();

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const data = await getPostById(id);
                setPost(data);
            } catch (error) {
                console.error('Hubo un error al traer el post:', error);
            }
        };

        fetchPost();
    }, [id]);

    if (!post) return <p>Cargando...</p>;

    return (
        <article className="post-detail">
            <Link to="/" className="back-link">
                ← Volver al inicio
            </Link>

            <h1>{post.title}</h1>

            <p className="post-meta">
                Publicado el: {new Date(post.published_at).toLocaleDateString()}
            </p>

            <div className="post-content">{post.content}</div>

            <CommentSection postId={post.id} />
        </article>
    );
}
