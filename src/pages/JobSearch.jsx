
import { useState, useEffect } from "react";
import JobCard from "../components/JobCard";
import { calculateMatch } from "../utils/matchJobs";
import { getJobs } from "../services/jobService";

function JobSearch({
    search,
    location,
    candidateProfile,
    setActivePage,
    savedJobs,
    onToggleSaved,
    onViewDetails
}) {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [minimumMatch, setMinimumMatch] = useState(0);

    useEffect(() => {
        async function loadJobs() {
            try {
                const data = await getJobs();
                setJobs(data);
                setError(false);
            } catch (error) {
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        loadJobs();
    }, []);

    const candidateSkills = candidateProfile
        ? candidateProfile.skills
            .split(",")
            .map(skill => skill.trim())
            .filter(skill => skill !== "")
        : [];

    const jobsWithMatch = jobs.map(job => ({
        ...job,
        match: calculateMatch(
            candidateSkills,
            job.skills
        )
    }));

    const filteredJobs = jobsWithMatch.filter(job => {

        const searchText = search.toLowerCase().trim();
        const locationText = location.toLowerCase().trim();

        const matchesSearch =
            job.title.toLowerCase().includes(searchText) ||
            job.company.toLowerCase().includes(searchText) ||
            job.skills.some(skill =>
                skill.toLowerCase().includes(searchText)
            );

        const matchesLocation =
            job.location.toLowerCase().includes(locationText) ||
            job.mode.toLowerCase().includes(locationText);

        return matchesSearch && matchesLocation;
    });

    const matchFilteredJobs = filteredJobs.filter(
        job => job.match >= minimumMatch
    );

    const sortedJobs = [...matchFilteredJobs].sort(
        (a, b) => b.match - a.match
    );

    return (
        <section className="jobs-section" id="empleos">

            <div className="match-filter">
                <label htmlFor="minimumMatch">
                    Compatibilidad mínima
                </label>

                <select
                    id="minimumMatch"
                    value={minimumMatch}
                    onChange={(e) => setMinimumMatch(Number(e.target.value))}
                >
                    <option value={0}>Todas las ofertas</option>
                    <option value={50}>50 % o más</option>
                    <option value={70}>70 % o más</option>
                    <option value={90}>90 % o más</option>
                </select>
            </div>

            <div className="jobs-heading">
                <div>
                    <h2>Oportunidades para ti</h2>
                    <p>Vacantes que podrían coincidir con tu perfil.</p>
                </div>

                <span>{sortedJobs.length} ofertas encontradas</span>
            </div>

            <div className="jobs-grid">

                {!candidateProfile && (
                    <button
                        className="profile-warning-button"
                        onClick={() => setActivePage("perfil")}
                    >
                        Crear mi perfil
                    </button>
                )}

                {loading ? (
                    <p>Cargando vacantes...</p>
                ) : error ? (
                    <div className="no-jobs">
                        <h3>No pudimos cargar las vacantes</h3>
                        <p>Comprueba que el backend esté funcionando.</p>
                    </div>
                ) : sortedJobs.length > 0 ? (
                    sortedJobs.map(job => (
                        <JobCard
                            key={job.id}
                            job={job}
                            isSaved={savedJobs.some(
                                savedJob => savedJob.id === job.id
                            )}
                            onToggleSaved={onToggleSaved}
                            onViewDetails={onViewDetails}
                        />
                    ))
                ) : (
                    <div className="no-jobs">
                        <h3>No encontramos ofertas con ese filtro</h3>
                        <p>
                            Prueba con un porcentaje de compatibilidad más bajo
                            o modifica tus habilidades.
                        </p>
                    </div>
                )}

            </div>

        </section>
    );
}

export default JobSearch;
