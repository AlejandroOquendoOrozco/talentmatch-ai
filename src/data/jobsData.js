import { normalizeJob } from "../utils/normalizeJob";
import removeDuplicateJobs from "../utils/removeDuplicateJobs";
const jobs = [
    {
        id: 1,
        company: "TechSolutions",
        title: "Analista de Datos Junior",
        location: "Medellín, Colombia",
        mode: "Híbrido",
        experience: "1 año",
        salary: "$3.000.000",
        skills: ["SQL", "Python", "Power BI"],
        source: "Computrabajo",
        url: "https://www.computrabajo.com.co/"
    },
    {
        id: 2,
        company: "DataCorp",
        title: "Desarrollador Backend Python",
        location: "Remoto",
        mode: "Remoto",
        experience: "6 meses",
        salary: "$3.500.000",
        skills: ["Python", "FastAPI", "PostgreSQL"],
        source: "LinkedIn",
        url: "https://www.linkedin.com/jobs/"
    },
    {
        id: 3,
        company: "Analytics Group",
        title: "Desarrollador BI Junior",
        location: "Bogotá, Colombia",
        mode: "Presencial",
        experience: "1 año",
        salary: "$2.800.000",
        skills: ["Power BI", "SQL", "Excel"],
        source: "Magneto",
        url: "https://www.magneto365.com/"
    }
];

const normalizedJobs = jobs.map(normalizeJob);

const uniqueJobs = removeDuplicateJobs(normalizedJobs);

export default uniqueJobs;