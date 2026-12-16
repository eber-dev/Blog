import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
    const token = localStorage.getItem('token');

    // Si no hay token, redirige a /login
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Si hay token, muestra el componente hijo (el Dashboard)
    return children;
}
