
import { useState } from "react";
import { UserRound, Briefcase, MapPin, Code, FileText } from "lucide-react";

function CandidateProfile({ onProfileSaved, initialProfile })  {

    const [profile, setProfile] = useState(() => initialProfile || {
        name: "",
        email: "",
        position: "",
        experience: "",
        location: "",
        skills: "",
        description: ""
    });
    const [savedProfile, setSavedProfile] = useState(initialProfile);
    const handleChange = (e) => {
        const { name, value } = e.target;

        setProfile({
            ...profile,
            [name]: value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        setSavedProfile(profile);
        onProfileSaved(profile);

        alert("Perfil registrado correctamente");
     };
    const handleEdit = () => {
        setProfile(savedProfile);
        setSavedProfile(null);
     };
    return (
        <section className="profile-section">

            <div className="profile-heading">
                <span className="profile-badge">
                    <UserRound size={16} />
                    Perfil profesional
                </span>

                <h2>Construye tu perfil laboral</h2>

                <p>
                    Cuéntanos sobre tu experiencia y habilidades
                    para encontrar mejores oportunidades.
                </p>
            </div>

            <form className="profile-form" onSubmit={handleSubmit}>

                <div className="form-group">
                    <label>Nombre completo</label>
                    <input
                        name="name"
                        value={profile.name}
                        onChange={handleChange}
                        placeholder="Tu nombre"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Correo electrónico</label>
                    <input
                        type="email"
                        name="email"
                        value={profile.email}
                        onChange={handleChange}
                        placeholder="correo@ejemplo.com"
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Cargo deseado</label>
                    <div className="input-icon">
                        <Briefcase size={18} />
                        <input
                            name="position"
                            value={profile.position}
                            onChange={handleChange}
                            placeholder="Ej. Analista de datos"
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label>Nivel de experiencia</label>
                    <select
                        name="experience"
                        value={profile.experience}
                        onChange={handleChange}
                    >
                        <option value="">Seleccionar experiencia</option>
                        <option value="Sin experiencia">Sin experiencia</option>
                        <option value="Junior">Junior</option>
                        <option value="Intermedio">Intermedio</option>
                        <option value="Senior">Senior</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Ubicación</label>
                    <div className="input-icon">
                        <MapPin size={18} />
                        <input
                            name="location"
                            value={profile.location}
                            onChange={handleChange}
                            placeholder="Ej. Medellín"
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label>Habilidades y tecnologías</label>
                    <div className="input-icon">
                        <Code size={18} />
                        <input
                            name="skills"
                            value={profile.skills}
                            onChange={handleChange}
                            placeholder="Python, SQL, Power BI, Excel"
                        />
                    </div>
                    <small>Separa tus habilidades con comas.</small>
                </div>

                <div className="form-group full-width">
                    <label>Descripción profesional</label>
                    <textarea
                        name="description"
                        value={profile.description}
                        onChange={handleChange}
                        placeholder="Describe tu experiencia y conocimientos..."
                        rows="5"
                    />
                </div>

                <button type="submit" className="profile-submit">
                    Guardar perfil
                </button>

            </form>
            {savedProfile && (
                <div className="saved-profile">
                    <h3>Perfil registrado</h3>

                    <p><strong>Nombre:</strong> {savedProfile.name}</p>
                    <p><strong>Correo:</strong> {savedProfile.email}</p>
                    <p><strong>Cargo:</strong> {savedProfile.position}</p>
                    <p><strong>Experiencia:</strong> {savedProfile.experience}</p>
                    <p><strong>Ubicación:</strong> {savedProfile.location}</p>
                    <div className="saved-skills">
                        <strong>Habilidades:</strong>

                        <div className="saved-skills-list">
                            {savedProfile.skills
                                .split(",")
                                .map((skill, index) => (
                                    <span key={index}>
                                        {skill.trim()}
                                    </span>
                                ))}
                        </div>
                    </div>
                    <p><strong>Descripción:</strong> {savedProfile.description}</p>
                    <button
                        type="button"
                        className="edit-profile-button"
                        onClick={handleEdit}
                    >
                        Editar perfil
                    </button>
                </div>
            )}
        </section>
    );
}

export default CandidateProfile;
