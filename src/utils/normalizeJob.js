
export function normalizeJob(job) {
    return {
        id: job.id,
        company: job.company || "Empresa no especificada",
        title: job.title || "Cargo no especificado",
        location: job.location || "Ubicación no especificada",
        mode: job.mode || "No especificada",
        experience: job.experience || "No especificada",
        salary: job.salary || "Salario no especificado",
        skills: job.skills || [],
        source: job.source || "Fuente desconocida",
        url: job.url || null,
        publishedAt: job.publishedAt || null
    };
}
