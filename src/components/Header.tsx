import './Header.css'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import NewArticle from './NewArticle';

export default function Header () {
    const navigationLinks = [
        {path: '/', label: 'Все статьи', component: Home}, 
        {path: '/new-article', label: 'Добавить статью', component: NewArticle}
    ]
    
    return (
        <Router>
            <header className="header">
                <div className='wrapperHeader'>
                    <nav className="nav">
                        {navigationLinks.map(link => (
                            <Link 
                                key={link.path} 
                                to={link.path}
                                className="navLink"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </header>
            
            <main className="mainContent">
                <Routes>
                    {navigationLinks.map(link => (
                        <Route 
                            key={link.path} 
                            path={link.path} 
                            element={<link.component />} 
                        />
                    ))}
                </Routes>
            </main>
        </Router>
    )
}

const Home = () => (
    <div className="homePage">
        <h1>Все статьи</h1>
        <p>Здесь будут отображаться все ваши статьи</p>
    </div>
)