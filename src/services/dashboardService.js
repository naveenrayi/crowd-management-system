import api from './api';

export const dashboardService = {
    getDwellTime: async () => {
        const response = await api.post('/api/analytics/dwell');
        return response.data;
    },
    getFootfall: async () => {
        const response = await api.post('/api/analytics/footfall');
        return response.data;
    },
    getOccupancyHistory: async () => {
        const response = await api.post('/api/analytics/occupancy');
        return response.data;
    },
    getDemographics: async () => {
        const response = await api.post('/api/analytics/demographics');
        return response.data;
    },
    getEntries: async (page = 1, limit = 10) => {
        // Assuming backend takes page/limit in body or params. 
        // Docs say POST, so likely body.
        const response = await api.post('/api/analytics/entry-exit', { page, limit });
        return response.data;
    }
};
