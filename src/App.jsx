
import { useState, useEffect } from "react";
//import { calculateMatch } from "./utils/matchJobs";
import CandidateProfile from "./pages/CandidateProfile";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import "./styles/global.css";
import SavedJobs from "./pages/SavedJobs";
import JobSearch from "./pages/JobSearch";
import JobDetails from "./pages/JobDetails";
import { checkBackend } from "./services/jobService";
function App() {
    const [selectedJob, setSelectedJob] = useState(null);
    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("");
    const [backendStatus, setBackendStatus] = useState("Comprobando...");
    const [savedJobs, setSavedJobs] = useState(() => {
    const saved = localStorage.getItem("savedJobs");

            return saved ? JSON.parse(saved) : [];
    });
    const [activePage, setActivePage] = useState("inicio");
    const [candidateProfile, setCandidateProfile] = useState(() => {
    const saved = localStorage.getItem("candidateProfile");

            return saved ? JSON.parse(saved) : null;
     });
    const saveCandidateProfile = (profile) => {
        setCandidateProfile(profile);

            localStorage.setItem(
                "candidateProfile",
                JSON.stringify(profile)
            );
        };
    const toggleSavedJob = (job) => {
    const alreadySaved = savedJobs.some(
                savedJob => savedJob.id === job.id
            );

            if (alreadySaved) {
                setSavedJobs(
                    savedJobs.filter(savedJob => savedJob.id !== job.id)
                );
            } else {
                setSavedJobs([...savedJobs, job]);
            }
        };
        const viewJobDetails = (job) => {
                setSelectedJob(job);
                setActivePage("detalle");
            };
        /*console.log(
        "Prueba de compatibilidad:",
        calculateMatch(
            ["Python", "SQL", "Power BI"],
            ["Python", "SQL", "AWS", "Excel"]
        ),
        "%"
    );*/
    useEffect(() => {
        checkBackend()
            .then(() => {
                setBackendStatus("Conectado");
            })
            .catch(() => {
                setBackendStatus("Desconectado");
            });
    }, []);
    useEffect(() => {
    localStorage.setItem(
        "savedJobs",
        JSON.stringify(savedJobs)
    );

}, [savedJobs]);
    return (
        <>
            <Navbar setActivePage={setActivePage} />
            <div style={{ padding: "10px", color: "#4ade80" }}>
                    Backend: {backendStatus}
                </div>

            {activePage === "inicio" && (
                <>
                   

                   <Home setActivePage={setActivePage} />
                </>
            )}
            
            {activePage === "empleos" && (
                    <>
                        <SearchBar
                            search={search}
                            setSearch={setSearch}
                            location={location}
                            setLocation={setLocation}
                        />

                        <JobSearch
                            search={search}
                            location={location}
                            candidateProfile={candidateProfile}
                            setActivePage={setActivePage}
                            savedJobs={savedJobs}
                            onToggleSaved={toggleSavedJob}
                            onViewDetails={viewJobDetails}
                        />
                    </>
                )}

            {activePage === "perfil" && (
                <CandidateProfile
                    onProfileSaved={saveCandidateProfile}
                    initialProfile={candidateProfile}
                />
                                    )}

            {activePage === "dashboard" && (
                <Dashboard candidateProfile={candidateProfile} />
            )}

            {activePage === "favoritos" && (
                <SavedJobs
                    savedJobs={savedJobs}
                    onToggleSaved={toggleSavedJob}
                />
            )}
            {activePage === "detalle" && (
                <JobDetails
                    job={selectedJob}
                    setActivePage={setActivePage}
                />
            )}
        </>
    );
}

export default App;
