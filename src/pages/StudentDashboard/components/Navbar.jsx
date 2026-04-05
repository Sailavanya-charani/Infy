import React, { useState, useEffect } from "react";
import "./Navbar.css";
import logoimage from "../../../assets/infycode-final-logo4-1.png";
import logoimage1 from "../../../assets/color-logo-3.jpeg";
import { Link, NavLink, useLocation } from "react-router-dom";
import { 
  Home, 
  BookOpen, 
  GraduationCap, 
  FileText, 
  Phone, 
  Users, 
  LogIn, 
  Flame, 
  TrendingUp, 
  Layers, 
  Building2, 
  School, 
  Newspaper, 
  Book 
} from "lucide-react";

function Navbar() {
  const [sticky, setSticky] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={sticky ? "header sticky" : "header"}>
      <nav className="navbar">
        {/* CLICKABLE LOGO */}
        <Link to="/" className="logo">   
          <img src={logoimage} alt="Infycode logo"/>
          <div className="logo-text">
            <img src={logoimage1} alt="Infycode logo"/>
          </div>
        </Link>

        <ul className="nav-links">
          <div className="nav-center">
            <li>
              <NavLink 
                to="/" 
                className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
              >
                <Home size={18} />
                <span>Home</span>
              </NavLink>
            </li>

            <li className="dropdown">
              <NavLink 
                to="/courses"
                className={location.pathname.startsWith("/courses") ? "nav-link active-link" : "nav-link"}
              >
                <BookOpen size={18} />
                <span>Courses ▾</span>
              </NavLink>
              <ul className="dropdown-menu">
                <li><NavLink to="/courses/popular" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}><Flame size={16} /> Popular</NavLink></li>
                <li><NavLink to="/courses/trending" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}><TrendingUp size={16} /> Trending</NavLink></li>
                <li><NavLink to="/courses" end className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}><Layers size={16} /> All Courses</NavLink></li>
              </ul>
            </li>

            <li className="dropdown">
              <NavLink 
                to="/trainings"
                className={location.pathname.startsWith("/trainings") ? "nav-link active-link" : "nav-link"}
              >
                <GraduationCap size={18} />
                <span>Trainings ▾</span>
              </NavLink>
              <ul className="dropdown-menu">
                <li><NavLink to="/trainings/corporate" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}><Building2 size={16} /> Corporate</NavLink></li>
                <li><NavLink to="/trainings/institutional" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}><School size={16} /> Institutional</NavLink></li>
              </ul>
            </li>

            <li className="dropdown">
              <NavLink 
                to="/resources"
                className={location.pathname.startsWith("/resources") ? "nav-link active-link" : "nav-link"}
              >
                <FileText size={18} />
                <span>Resources ▾</span>
              </NavLink>
              <ul className="dropdown-menu">
                <li><NavLink to="/resources/articles" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}><Newspaper size={16} /> Articles</NavLink></li>
                <li><NavLink to="/resources/ebooks" className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}><Book size={16} /> eBooks</NavLink></li>
              </ul>
            </li>

            <li>
              <NavLink 
                to="/contact" 
                className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
              >
                <Phone size={18} />
                <span>Contact</span>
              </NavLink>
            </li>
          </div>

          <li className="nav-right">
            <div className="right-group">
              <NavLink 
                to="/become-trainer" 
                className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
              >
                <Users size={18} />
                <span>Become a Trainer</span>
              </NavLink>

              <NavLink 
                to="/login" 
                className={({ isActive }) => isActive ? "nav-link active-link" : "nav-link"}
              >
                <LogIn size={18} />
                <span>Login</span>
              </NavLink>
            </div>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;