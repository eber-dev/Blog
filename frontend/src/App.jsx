import { Routes, Route, Link } from 'react-router-dom';
import PostList from './components/PostList';
import PostDetail from './components/PostDetail';

function App() {
    return (
        <>
            <header className="header">
                <h1>
                    <Link to="/" className="header-link">
                        Mi Blog Increíble
                    </Link>
                </h1>
            </header>

            <main>
                <Routes>
                    <Route path="/" element={<PostList />} />
                    <Route path="/post/:id" element={<PostDetail />} />
                </Routes>
            </main>
        </>
    );
}

export default App;
