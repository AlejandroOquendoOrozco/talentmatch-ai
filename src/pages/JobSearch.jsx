
import { useState } from "react";
import JobCard from "../components/JobCard";
import { calculateMatch } from "../utils/matchJobs";
function JobSearch({
    search,
    location,
    candidateProfile,
    setActivePage,
    savedJobs,
    onToggleSaved
}) {
    const candidateSkills = candidateProfile
    ? candidateProfile.skills
        .split(",")
        .map(skill => skill.trim())
        .filter(skill => skill !== "")
    : [];
  
    const [minimumMatch, setMinimumMatch] = useState(0);

    const [jobs] = useState([
        {
            id: 1,
            company: "TechSolutions",
            title: "Analista de Datos Junior",
            location: "Medellín, Colombia",
            mode: "Híbrido",
            experience: "1 año",
            salary: "$3.000.000",
            match: 95,
            skills: ["SQL", "Python", "Power BI"]
        },
        {
            id: 2,
            company: "DataCorp",
            title: "Desarrollador Backend Python",
            location: "Remoto",
            mode: "Remoto",
            experience: "6 meses",
            salary: "$3.500.000",
            match: 88,
            skills: ["Python", "FastAPI", "PostgreSQL"]
        },
        {
            id: 3,
            company: "Analytics Group",
            title: "Desarrollador BI Junior",
            location: "Bogotá, Colombia",
            mode: "Presencial",
            experience: "1 año",
            salary: "$2.800.000",
            match: 82,
            skills: ["Power BI", "SQL", "Excel"]
        }
    ]);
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

                 {sortedJobs.length > 0 ? (
                    sortedJobs.map(job => (
                        <JobCard
                            key={job.id}
                            job={job}
                            isSaved={savedJobs.some(
                                savedJob => savedJob.id === job.id
                            )}
                            onToggleSaved={onToggleSaved}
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

export default JobSearch;;
