
import { Search, MapPin, Sparkles } from "lucide-react";

function SearchBar({ search, setSearch, location, setLocation }) {
    return (
        <section className="hero">

            <div className="hero-content">

                <div className="hero-badge">
                    <Sparkles size={16} />
                    Búsqueda inteligente con IA
                </div>

                <h1>
                    Encuentra el trabajo que
                    <span> conecta contigo.</span>
                </h1>

                <p className="hero-description">
                    Descubre oportunidades laborales que coinciden
                    con tus habilidades, experiencia y objetivos profesionales.
                </p>

                <div className="search-container">

                    <div className="search-field">
                        <Search size={20} />
                        <input
                            type="text"
                            placeholder="Cargo, habilidad o empresa"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="search-field">
                        <MapPin size={20} />
                        <input
                            type="text"
                            placeholder="Ciudad o trabajo remoto"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />
                    </div>

                    <button className="search-button">
                        Buscar empleos
                    </button>

                </div>

                <div className="popular-searches">
                    <span>Popular:</span>
                    <a href="#empleos" onClick={() => setSearch("Python")}>Python</a>
                    <a href="#empleos" onClick={() => setSearch("Analista de datos")}>Analista de datos</a>
                    <a href="#empleos" onClick={() => setLocation("Remoto")}>Trabajo remoto</a>
                </div>

            </div>

        </section>
    );
}

export default SearchBar;
