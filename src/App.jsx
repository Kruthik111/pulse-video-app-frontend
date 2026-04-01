import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import Upload from './pages/Upload';
import Library from './pages/Library';
import VideoPlayer from './pages/VideoPlayer';
import Home from './pages/Home';
import History from './pages/History';
import Moderation from './pages/Moderation';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';
import Button from './components/common/Button';

const Unauthorized = () => (
  <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center text-white p-4">
    <div className="w-24 h-24 bg-red-500/10 rounded-[2rem] flex items-center justify-center text-red-500 mb-8 border border-red-500/20 shadow-2xl shadow-red-500/10">
      <span className="text-5xl font-black">!</span>
    </div>
    <h1 className="text-5xl font-black mb-4 tracking-tighter">Access Denied</h1>
    <p className="text-gray-400 mb-12 font-medium opacity-70">You do not have permission to access this restricted management area.</p>
    <Button onClick={() => window.history.back()} variant="primary" className="rounded-2xl px-12 py-4 font-black uppercase text-xs tracking-widest">Go Back</Button>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/unauthorized" element={<Unauthorized />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
            <Route path="/" element={<Home />} />
            <Route path="/library" element={<Library />} />
            <Route path="/watch/:id" element={<VideoPlayer />} />
            <Route path="/history" element={<History />} />
            
            {/* Editor/Admin Only */}
            <Route path="/upload" element={
              <ProtectedRoute allowedRoles={['Editor', 'Admin']}>
                <Upload />
              </ProtectedRoute>
            } />
            
            {/* Admin Only */}
            <Route path="/moderation" element={
              <ProtectedRoute allowedRoles={['Admin']}>
                <Moderation />
              </ProtectedRoute>
            } />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
