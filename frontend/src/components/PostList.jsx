import { useState, useEffect } from 'react';
import { getPosts } from '../services/api';

export default function PostList() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const data = await getPosts();
                setPosts(data); // Guardamos los datos en la memoria
            } catch (error) {
                console.error(error);
            }
        };
        fetchPosts();
    }, []);

    return (
        <div>
            <h2>Últimos artículos</h2>
            {posts.length === 0 ? (
                <p>No hay posts publicados aún.</p>
            ) : (
                <div className="post-grid">
                    {posts.map((post) => (
                        <article key={post.id} className="post-card">
                            <h3>{post.title}</h3>
                            <p>{post.content.substring(0, 150)}...</p>
                            <small>
                                Publicado el:{' '}
                                {new Date(
                                    post.published_at,
                                ).toLocaleDateString()}
                            </small>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}
