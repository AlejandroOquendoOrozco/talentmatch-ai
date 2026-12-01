
function removeDuplicateJobs(jobs) {
    const uniqueJobs = [];
    const seenJobs = new Set();

    for (const job of jobs) {
        const company = job.company?.trim().toLowerCase();
        const title = job.title?.trim().toLowerCase();
        const location = job.location?.trim().toLowerCase();

        const jobKey = `${company}-${title}-${location}`;

        if (!seenJobs.has(jobKey)) {
            seenJobs.add(jobKey);
            uniqueJobs.push(job);
        }
    }

    return uniqueJobs;
}

export default removeDuplicateJobs;
