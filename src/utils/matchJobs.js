
export function calculateMatch(candidateSkills, jobSkills) {
    if (!candidateSkills || !jobSkills) {
        return 0;
    }

    const candidate = candidateSkills.map(skill =>
        skill.trim().toLowerCase()
    );

    const required = jobSkills.map(skill =>
        skill.trim().toLowerCase()
    );

    if (required.length === 0) {
        return 0;
    }

    const matchedSkills = required.filter(skill =>
        candidate.includes(skill)
    );

    const percentage = (matchedSkills.length / required.length) * 100;

    return Math.round(percentage);
}
/*const candidateSkills = [
    "Python",
    "SQL",
    "Power BI"
];

const jobSkills = [
    "Python",
    "SQL",
    "AWS",
    "Excel"
];

console.log(
    "Compatibilidad:",
    calculateMatch(candidateSkills, jobSkills),
    "%"
);*/