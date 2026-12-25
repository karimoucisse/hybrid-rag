import { API_URL } from "../config";

export const list = async (): Promise<Response> => {
	try {
		const response = await fetch(`${API_URL}/documents`);
		if (!response.ok) throw new Error(`Erreur ${response.status} du serveur`);
		return response;
	} catch (error) {
		console.error("Error fetching documents:", error);
		throw error;
	}
};

export const upload = async (file: File) => {
	try {
		const body = new FormData();
		body.append("file", file);
		const response = await fetch(`${API_URL}/documents`, {
			method: "POST",
			body,
		});
		if (!response.ok) throw new Error(`Erreur ${response.status} du serveur`);
		return response.json();
	} catch (error) {
		console.error("Error uploading document:", error);
		throw error;
	}

};

export const remove = async (name: string) => {
	try {
		await fetch(`${API_URL}/documents/${encodeURIComponent(name)}`, { method: "DELETE" });
	} catch (error) {
		console.error("Error removing document:", error);
		throw error;
	}
};
