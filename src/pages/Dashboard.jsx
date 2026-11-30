

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";
import {
    PieChart,
    Pie,
    Cell,
    Legend
} from "recharts";
import {
    statistics,
    skillsData,
    jobsModeData
} from "../data/dashboardData";
import {
    Users,
    BriefcaseBusiness,
    TrendingUp,
    ChartNoAxesCombined
} from "lucide-react";
    function Dashboard({ candidateProfile }) {
    const statisticIcons = [
        Users,
        BriefcaseBusiness,
        TrendingUp,
        ChartNoAxesCombined
    ];
    const candidateCount = candidateProfile ? 1 : 0;

    const skillsCount = candidateProfile
        ? candidateProfile.skills
            .split(",")
            .filter(skill => skill.trim() !== "")
            .length
        : 0;
    const candidateSkills = candidateProfile
    ? candidateProfile.skills
        .split(",")
        .map(skill => skill.trim())
        .filter(skill => skill !== "")
    : [];
    return (
        <section className="candidate-skills-section">
        <h2>Habilidades de tu perfil</h2>

        {candidateSkills.length > 0 ? (
            <div className="saved-skills-list">
                {candidateSkills.map((skill, index) => (
                    <span key={index}>
                        {skill}
                    </span>
                ))}
            </div>
        ) : (
            <p>Aún no has registrado habilidades.</p>
            )}
    </section>,
        <section className="dashboard-section">
            <div className="dashboard-heading">
                <span>Panel de análisis</span>
                <h1>Dashboard</h1>
                <p>
                    Resumen general de la actividad de TalentMatch AI.
                </p>
            </div>

            <div className="dashboard-grid">
                {statistics.map((item, index) => {
                    const Icon = statisticIcons[index];

                    return (
                        <article className="stat-card" key={index}>
                            <div className="stat-icon">
                                <Icon size={23} />
                            </div>

                            <p>{item.title}</p>
                            <h2>
                                {item.title === "Candidatos registrados"
                                    ? candidateCount
                                    : item.title === "Habilidades identificadas"
                                        ? skillsCount
                                        : item.value}
                            </h2>
                            <small>{item.description}</small>
                        </article>
                    );
                })}
            </div>
            <div className="chart-card">
            <div className="chart-heading">
                <h2>Habilidades más demandadas</h2>
                <p>Distribución demostrativa por tecnología</p>
            </div>

            <ResponsiveContainer width="100%" height={320}>
                <BarChart data={skillsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="skill" />
                    <YAxis />
                    <Tooltip />
                    <Bar
                        dataKey="demand"
                        fill="#304fbd"
                        radius={[6, 6, 0, 0]}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
        <div className="chart-card">
        <div className="chart-heading">
            <h2>Vacantes por modalidad</h2>
            <p>Distribución porcentual de las oportunidades</p>
        </div>

        <ResponsiveContainer width="100%" height={320}>
            <PieChart>
                <Pie
                    data={jobsModeData}
                    dataKey="value"
                    nameKey="mode"
                    cx="50%"
                    cy="50%"
                    outerRadius={105}
                    label
                >
                    <Cell fill="#304fbd" />
                    <Cell fill="#818cf8" />
                    <Cell fill="#c7d2fe" />
                </Pie>

                <Tooltip />
                <Legend />
            </PieChart>
        </ResponsiveContainer>
    </div>
        </section>
    
    );
}

export default Dashboard;
