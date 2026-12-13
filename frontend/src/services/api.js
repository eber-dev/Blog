const API_URL = 'http://localhost:3000/api';

export const getPosts = async () => {
    const response = await fetch(`${API_URL}/posts`);

    if (!response.ok) {
        throw new Error('Error al obtener los posts');
    }

    return await response.json();
};
