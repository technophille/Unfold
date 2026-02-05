import axios from 'axios';

const API_URL = 'http://localhost:3000';

export const api = {
    createProfile: async (data: any) => {
        const response = await axios.post(`${API_URL}/profile`, data);
        return response.data;
    },

    getRecommendations: async (data: any) => {
        const response = await axios.post(`${API_URL}/recommendations`, data);
        return response.data;
    },

    getGapAnalysis: async (data: any) => {
        const response = await axios.post(`${API_URL}/gap-analysis`, data);
        return response.data;
    },

    getRoadmap: async (target_career: string) => {
        const response = await axios.post(`${API_URL}/roadmap`, { target_career });
        return response.data;
    },

    updateRoadmap: async (data: any) => {
        const response = await axios.post(`${API_URL}/roadmap-update`, data);
        return response.data;
    },

    getCareerIntelligence: async (data: any) => {
        const response = await axios.post(`${API_URL}/career-intelligence`, data);
        return response.data;
    }
};
