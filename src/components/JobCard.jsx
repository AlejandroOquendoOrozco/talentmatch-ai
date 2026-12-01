
import { MapPin, BriefcaseBusiness, Clock } from "lucide-react";

function JobCard({ job, isSaved, onToggleSaved, onViewDetails }) {
    return (
        <article className="job-card">

            <div className="job-header">
                <div className="company-logo">
                    {job.company.charAt(0)}
                </div>

                <span className="match-badge">
                    {job.match}% compatible
                </span>
            </div>

            <h3>{job.title}</h3>

            <p className="company-name">{job.company}</p>

            <div className="job-details">
                <span>
                    <MapPin size={15} />
                    {job.location}
                </span>

                <span>
                    <BriefcaseBusiness size={15} />
                    {job.mode}
                </span>

                <span>
                    <Clock size={15} />
                    {job.experience}
                </span>
            </div>

            <div className="job-skills">
                {job.skills.map((skill, index) => (
                    <span key={index}>{skill}</span>
                ))}
            </div>
            <button
                className="save-job-button"
                onClick={() => onToggleSaved(job)}
            >
                {isSaved ? "★ Guardada" : "☆ Guardar oferta"}
            </button>
            <div className="job-footer">
                <strong>{job.salary}</strong>
                <button onClick={() => onViewDetails(job)}>
                    Ver vacante
            </button>
        </div>

        </article>
    );
}

export default JobCard;
