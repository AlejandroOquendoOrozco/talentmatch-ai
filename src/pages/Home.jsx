

function Home({ setActivePage }) {
    return (
        <main className="home-page">
            <section className="hero-section">
                <div className="hero-content">
                    <h1>
                        Encuentra oportunidades
                        laborales que conecten contigo
                    </h1>

                    <p>
                        Descubre empleos que coincidan con tus
                        habilidades, experiencia y objetivos
                        profesionales.
                    </p>

                    <button
                        onClick={() => setActivePage("empleos")}
                    >
                        Explorar empleos
                    </button>
                </div>
            </section>
        </main>
    );
}

export default Home;

