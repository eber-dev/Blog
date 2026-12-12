import * as commentModel from '../model/commentModel.js';

export const getComments = async (req, res) => {
    try {
        const { post_id } = req.params;
        const comments = await commentModel.getCommentsByPost(post_id);
        return res.status(200).json(comments);
    } catch (error) {
        console.error('Error al obtener comentarios:', error);
        return res.status(500).json({ message: 'Error interno del servidor' });
    }
};

export const createComment = async (req, res) => {
    try {
        const { post_id } = req.params;
        const { content, author_name } = req.body;

        if (!content) {
            return res
                .status(400)
                .json({ message: 'El contenido es obligatorio' });
        }

        // Lógica de autor:
        let author_id = null;
        let final_author_name = author_name;

        // Si el middleware de auth le puso datos a req.user, es un usuario logueado
        if (req.user) {
            author_id = req.user.id;
            final_author_name = null; // El nombre ya viene en la tabla users
        } else if (!final_author_name) {
            // Si no está logueado y no puso nombre, le pedimos el nombre
            return res
                .status(400)
                .json({
                    message:
                        'Debes proporcionar un nombre si no estás logueado',
                });
        }

        const newComment = await commentModel.createComment(
            post_id,
            content,
            author_id,
            final_author_name,
        );

        return res
            .status(201)
            .json({ message: 'Comentario creado', comment: newComment });
    } catch (error) {
        console.error('Error al crear comentario:', error);
        return res.status(500).json({ message: 'Error interno del servidor' });
    }
};

export const deleteComment = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await commentModel.deleteComment(id);

        if (!deleted) {
            return res
                .status(404)
                .json({ message: 'Comentario no encontrado' });
        }

        return res.status(200).json({ message: 'Comentario eliminado' });
    } catch (error) {
        console.error('Error al eliminar comentario:', error);
        return res.status(500).json({ message: 'Error interno del servidor' });
    }
};
