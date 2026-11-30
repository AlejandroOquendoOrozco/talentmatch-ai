
function SavedJobs({ savedJobs, onToggleSaved }) {
    return (
        <main className="saved-jobs-page">
            <div className="saved-jobs-header">
                <h1>Mis ofertas guardadas</h1>
                <p>
                    Aquí encontrarás las oportunidades laborales
                    que has guardado.
                </p>
            </div>

            {savedJobs.length > 0 ? (
                <div className="jobs-container">
                    {savedJobs.map(job => (
                        <div className="job-card" key={job.id}>
                            <div className="job-header">
                                <div>
                                    <h3>{job.title}</h3>
                                    <p>{job.company}</p>
                                </div>
                            </div>

                            <div className="job-footer">
                                <button
                                    className="save-job-button"
                                    onClick={() => onToggleSaved(job)}
                                >
                                    Quitar de favoritos
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="no-jobs">
                    <h3>Aún no tienes ofertas guardadas</h3>
                    <p>
                        Explora las ofertas de empleo y guarda
                        las que te interesen.
                    </p>
                </div>
            )}
        </main>
    );
}

export default SavedJobs;
