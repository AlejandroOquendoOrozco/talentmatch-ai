
import {
    MapPin,
    BriefcaseBusiness,
    Clock,
    ArrowLeft,
    Building2,
    CheckCircle2
} from "lucide-react";

function JobDetails({ job, setActivePage }) {
    if (!job) {
        return (
            <main className="job-details-page">
                <h2>No se ha seleccionado ninguna oferta</h2>
                <button onClick={() => setActivePage("empleos")}>
                    Volver a empleos
                </button>
            </main>
        );
    }

    return (
        <main className="job-details-page">

            <button
                className="back-button"
                onClick={() => setActivePage("empleos")}
            >
                <ArrowLeft size={18} />
                Volver a empleos
            </button>

            <section className="job-details-header">
                <div className="company-icon">
                    <Building2 size={30} />
                </div>

                <h1>{job.title}</h1>
                <h2>{job.company}</h2>

                <div className="job-details-info">
                    <span><MapPin size={16} /> {job.location}</span>
                    <span><BriefcaseBusiness size={16} /> {job.mode}</span>
                    <span><Clock size={16} /> {job.experience}</span>
                </div>

                <h3>{job.salary}</h3>

                <span className="match-badge">
                    {job.match}% compatible
                </span>
            </section>

            <section className="job-description">
                <h2>Descripción del puesto</h2>
                <p>
                    Esta es una vacante de demostración de TalentMatch AI.
                    Aquí se mostrará la descripción detallada del cargo,
                    sus objetivos y las condiciones del empleo.
                </p>
            </section>

            <section className="job-description">
                <h2>Habilidades requeridas</h2>

                <div className="job-skills">
                    {job.skills.map((skill, index) => (
                        <span key={index}>
                            <CheckCircle2 size={14} />
                            {skill}
                        </span>
                    ))}
                </div>
            </section>

            <section className="job-description">
                <h2>Responsabilidades</h2>
                <p>
                    Las responsabilidades específicas se definirán
                    cuando incorporemos descripciones reales a las vacantes.
                </p>
            </section>

            <a
                href={job.url}
                target="_blank"
                rel="noopener noreferrer"
                className="apply-button"
            >
                Postularme
            </a>
        </main>
    );
}

export default JobDetails;
