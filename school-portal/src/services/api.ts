const API_BASE_URL = 'http://localhost:8000/api';

export const apiService = {
    fetchAnnouncements: async () => {
        const response = await fetch(`${API_BASE_URL}/announcements/`);
        if (!response.ok) throw new Error('Failed to fetch announcements');
        return response.json();
    },

    fetchSchoolInfo: async () => {
        const response = await fetch(`${API_BASE_URL}/school-info/`);
        if (!response.ok) throw new Error('Failed to fetch school info');
        const data = await response.json();
        return data[0] || null;
    }
};
