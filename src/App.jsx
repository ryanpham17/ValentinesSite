// React Router swaps the two screens without reloading the HTML document.
import { Navigate, Route, Routes } from 'react-router';
import Invitation from './components/Invitation.jsx';
import Celebration from './components/Celebration.jsx';

export default function App() {
    return (
        <Routes>
            <Route path="/" element={<Invitation />} />
            <Route path="/yes" element={<Celebration />} />

            {/* Keep old bookmarks working without adding an extra history entry. */}
            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route path="/yes.html" element={<Navigate to="/yes" replace />} />
        </Routes>
    );
}
