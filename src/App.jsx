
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
function App() {
    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("");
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
        /*console.log(
        "Prueba de compatibilidad:",
        calculateMatch(
            ["Python", "SQL", "Power BI"],
            ["Python", "SQL", "AWS", "Excel"]
        ),
        "%"
    );*/
    useEffect(() => {
    localStorage.setItem(
        "savedJobs",
        JSON.stringify(savedJobs)
    );
}, [savedJobs]);
    return (
        <>
            <Navbar setActivePage={setActivePage} />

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
        </>
    );
}

export default App;
