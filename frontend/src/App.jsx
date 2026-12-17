import { Routes, Route, Link } from 'react-router-dom';
import PostList from './components/PostList';
import PostDetail from './components/PostDetail';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
        <>
            <header className="header">
                <h1>
                    <Link to="/" className="header-link">
                        Mi Blog Increíble
                    </Link>
                </h1>
                <nav className="header-nav">
                    <Link to="/" className="nav-link">
                        Inicio
                    </Link>
                    <Link to="/login" className="nav-link">
                        Admin
                    </Link>
                </nav>
            </header>

            <main>
                <Routes>
                    <Route path="/" element={<PostList />} />
                    <Route path="/post/:id" element={<PostDetail />} />
                    <Route path="/login" element={<Login />} />
                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute>
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </main>
        </>
    );
}

export default App;
