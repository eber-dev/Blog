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

export const loginUser = async (email, password) => {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
    });

    const data = await response.json();
    if (!response.ok) {
        throw new Error(data.error || 'Error al iniciar sesión');
    }
    return data;
};

export const getAllPostsAdmin = async () => {
    const token = localStorage.getItem('token'); // Leemos el JWT guardado
    const response = await fetch(`${API_URL}/posts/admin`, {
        headers: {
            Authorization: `Bearer ${token}`, // Lo enviamos como espera el backend
        },
    });
    if (!response.ok) throw new Error('No autorizado o error al cargar posts');
    return await response.json();
};

export const createPost = async (title, content) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, content }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Error al crear post');
    return data;
};

export const updatePostStatus = async (id, status) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/posts/${id}/status`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
    });
    const data = await response.json();
    if (!response.ok)
        throw new Error(data.message || 'Error al actualizar estado');
    return data;
};

export const deletePost = async (id) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/posts/${id}`, {
        method: 'DELETE',
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
    if (!response.ok) throw new Error('Error al eliminar post');
    return await response.json();
};

export const deleteCommentAdmin = async (commentId) => {
    const token = localStorage.getItem('token');
    const response = await fetch(`${API_URL}/posts/comments/${commentId}`, {
        method: 'DELETE',
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || 'Error al eliminar comentario');
    }
    return await response.json();
};
