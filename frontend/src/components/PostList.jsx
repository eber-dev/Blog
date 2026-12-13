import { useState, useEffect } from 'react';
import { getPosts } from '../services/api';

export default function PostList() {
    // 1. Memoria: creamos un estado para guardar los posts. Empieza como un arreglo vacío.
    const [posts, setPosts] = useState([]);

    // 2. Disparador: cuando el componente aparezca en pantalla, pedimos los datos.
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
    }, []); // El arreglo vacío [] significa "hazlo solo una vez al cargar"

    // 3. Renderizado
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
