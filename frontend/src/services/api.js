const API_URL = 'http://localhost:3000/api';

export const getPosts = async () => {
    const response = await fetch(`${API_URL}/posts`);

    if (!response.ok) {
        throw new Error('Error al obtener los posts');
    }

    return await response.json();
};

export const getPostById = async (id) => {
    const response = await fetch(`${API_URL}/posts/${id}`);
    if (!response.ok) throw new Error('Post no encontrado');
    return await response.json();
};

export const getComments = async (postId) => {
    const response = await fetch(`${API_URL}/posts/${postId}/comments`);
    if (!response.ok) throw new Error('Error al obtener comentarios');
    return await response.json();
};

export const createComment = async (postId, commentData) => {
    const response = await fetch(`${API_URL}/posts/${postId}/comments`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(commentData),
    });
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al crear el comentario');
    }
    return await response.json();
};
