
import {
    BriefcaseBusiness,
    LogIn,
    Bookmark
} from "lucide-react";

function Navbar({ setActivePage }) {
    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <BriefcaseBusiness size={25} />
                <span>TalentMatch AI</span>
            </div>

            <div className="navbar-links">
                <button onClick={() => setActivePage("inicio")}>
                    Inicio
                </button>

                <button onClick={() => setActivePage("empleos")}>
                    Buscar empleos
                </button>
                <button onClick={() => setActivePage("favoritos")}>
                    <Bookmark size={16} />
                    Favoritos
                </button>

                <button onClick={() => setActivePage("perfil")}>
                    Mi perfil
                </button>

                <button onClick={() => setActivePage("dashboard")}>
                    Dashboard
                </button>
            </div>

            <div className="navbar-actions">
                <button className="login-button">
                    <LogIn size={17} />
                    Iniciar sesión
                </button>

                <button className="register-button"
                    onClick={() => setActivePage("perfil")}>
                    Crear cuenta
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
