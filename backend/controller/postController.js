import * as postModel from '../model/postModel.js';

export const createPost = async (req, res) => {
    try {
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({
                message: 'El título y el contenido son obligatorios',
            });
        }

        const author_id = req.user.id;

        const newPost = await postModel.createPost(title, content, author_id);

        return res.status(201).json({
            message: 'Post creado correctamente',
            post: newPost,
        });
    } catch (error) {
        console.error('Error al crear el post:', error);

        return res.status(500).json({
            message: 'Error interno del servidor',
        });
    }
};

export const getPublishedPosts = async (req, res) => {
    try {
        const posts = await postModel.getPublishedPosts();

        return res.status(200).json(posts);
    } catch (error) {
        console.error('Error al obtener los posts publicados:', error);

        return res.status(500).json({
            message: 'Error interno del servidor',
        });
    }
};

export const getAllPosts = async (req, res) => {
    try {
        const posts = await postModel.getAllPosts();

        return res.status(200).json(posts);
    } catch (error) {
        console.error('Error al obtener todos los posts:', error);

        return res.status(500).json({
            message: 'Error interno del servidor',
        });
    }
};

export const getPostById = async (req, res) => {
    try {
        const { id } = req.params;

        const post = await postModel.getPostById(id);

        if (!post) {
            return res.status(404).json({
                message: 'Post no encontrado',
            });
        }

        return res.status(200).json(post);
    } catch (error) {
        console.error('Error al obtener el post:', error);

        return res.status(500).json({
            message: 'Error interno del servidor',
        });
    }
};

export const togglePostStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!['draft', 'published'].includes(status)) {
            return res.status(400).json({
                message: "El estado debe ser 'draft' o 'published'",
            });
        }

        const updatedPost = await postModel.updatePostStatus(id, status);

        if (!updatedPost) {
            return res.status(404).json({
                message: 'Post no encontrado',
            });
        }

        return res.status(200).json({
            message: 'Estado del post actualizado correctamente',
            post: updatedPost,
        });
    } catch (error) {
        console.error('Error al actualizar el estado:', error);

        return res.status(500).json({
            message: 'Error interno del servidor',
        });
    }
};

export const deletePost = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedPost = await postModel.deletePost(id);

        if (!deletedPost) {
            return res.status(404).json({
                message: 'Post no encontrado',
            });
        }

        return res.status(200).json({
            message: 'Post eliminado correctamente',
        });
    } catch (error) {
        console.error('Error al eliminar el post:', error);

        return res.status(500).json({
            message: 'Error interno del servidor',
        });
    }
};
