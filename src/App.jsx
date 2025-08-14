import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WalletProvider } from './contexts/WalletContext.jsx';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home/Home';
import Donate from './pages/Donate/Donate';
import Projects from './pages/Projects/Projects';
import Project from './pages/Project/Project';
import Blog from './pages/Blog/Blog';

function App() {
  return (
    <WalletProvider>
      <Router>
        <div className="min-h-screen bg-earth-50">
          <Header />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/donate" element={<Donate />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/project/:id" element={<Project />} />
              <Route path="/blog" element={<Blog />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </WalletProvider>
  );
}

export default App;
