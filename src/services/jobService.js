
const API_URL = "http://127.0.0.1:8000";

export async function checkBackend() {
    try {
        const response = await fetch(`${API_URL}/health`);

        if (!response.ok) {
            throw new Error("Error al conectar con el backend");
        }

        return await response.json();

    } catch (error) {
        console.error("Error de conexión:", error);
        throw error;
    }
}

export async function getJobs() {
    try {
        const response = await fetch(`${API_URL}/jobs/`);

        if (!response.ok) {
            throw new Error("Error al obtener las vacantes");
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.error("Error obteniendo vacantes:", error);
        throw error;
    }
}
