import api from './api';

const jobService = {
    getAllJobs: async (searchQuery = '') => {
        const response = await api.get(`/jobs${searchQuery ? `?search=${searchQuery}` : ''}`);
        return response.data;
    },

    getMyPostedJobs: async () => {
        const response = await api.get('/jobs/my-posts');
        return response.data;
    },

    createJob: async (jobData) => {
        const response = await api.post('/jobs', jobData);
        return response.data;
    }
};

export default jobService;
