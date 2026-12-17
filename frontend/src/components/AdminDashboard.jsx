import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    getAllPostsAdmin,
    createPost,
    updatePostStatus,
    deletePost,
} from '../services/api';
import AdminComments from './AdminComments';

export default function AdminDashboard() {
    const [posts, setPosts] = useState([]);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [error, setError] = useState('');
    const [selectedPost, setSelectedPost] = useState(null);
    const navigate = useNavigate();

    // Función reutilizable para recargar la lista (la usan los botones)
    const fetchPosts = async () => {
        try {
            const data = await getAllPostsAdmin();
            setPosts(data);
        } catch (err) {
            setError(err.message);
        }
    };

    // Cargar todos los posts al entrar
    useEffect(() => {
        let ignore = false;

        const loadInitialPosts = async () => {
            try {
                const data = await getAllPostsAdmin();
                // Solo actualizamos el estado si el componente sigue montado
                if (!ignore) setPosts(data);
            } catch (err) {
                if (!ignore) setError(err.message);
            }
        };

        loadInitialPosts();

        // Función de limpieza: se ejecuta si el usuario sale del panel antes de que termine la petición
        return () => {
            ignore = true;
        };
    }, []);

    // Crear nuevo post (draft)
    const handleCreate = async (e) => {
        e.preventDefault();
        setError('');

        if (!title.trim() || !content.trim()) {
            setError('Título y contenido son obligatorios');
            return;
        }

        try {
            await createPost(title, content);
            setTitle('');
            setContent('');
            fetchPosts();
        } catch (err) {
            setError(err.message);
        }
    };

    // Cambiar estado draft <-> published
    const handleToggleStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === 'published' ? 'draft' : 'published';
        try {
            await updatePostStatus(id, newStatus);
            fetchPosts();
        } catch (err) {
            setError(err.message);
        }
    };

    // Borrar post
    const handleDelete = async (id) => {
        if (!window.confirm('¿Seguro que quieres eliminar este post?')) return;
        try {
            await deletePost(id);
            fetchPosts();
        } catch (err) {
            setError(err.message);
        }
    };

    // Cerrar sesión
    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
    };

    return (
        <div className="admin-dashboard">
            <div className="admin-header">
                <h2>Panel de Administración</h2>
                <button onClick={handleLogout} className="logout-btn">
                    Cerrar sesión
                </button>
            </div>

            {error && <p className="error-msg">{error}</p>}

            <form onSubmit={handleCreate} className="admin-form">
                <h3>Crear nuevo post</h3>
                <input
                    type="text"
                    placeholder="Título"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <textarea
                    placeholder="Contenido..."
                    rows="4"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />
                <button type="submit">Crear borrador</button>
            </form>

            <div className="admin-posts">
                <h3>Todos los posts ({posts.length})</h3>
                {posts.map((post) => (
                    <div key={post.id} className="admin-post-item">
                        <div>
                            <strong>{post.title}</strong>
                            <span className={`status-badge ${post.status}`}>
                                {post.status === 'published'
                                    ? 'Publicado'
                                    : 'Borrador'}
                            </span>
                        </div>
                        <div className="admin-actions">
                            <button
                                onClick={() => setSelectedPost(post)}
                                className="comments-btn"
                            >
                                Comentarios
                            </button>
                            <button
                                onClick={() =>
                                    handleToggleStatus(post.id, post.status)
                                }
                            >
                                {post.status === 'published'
                                    ? 'Despublicar'
                                    : 'Publicar'}
                            </button>
                            <button
                                onClick={() => handleDelete(post.id)}
                                className="delete-btn"
                            >
                                Eliminar
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {selectedPost && (
                <AdminComments
                    post={selectedPost}
                    onClose={() => setSelectedPost(null)}
                />
            )}
        </div>
    );
}
