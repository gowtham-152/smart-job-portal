import api from './api';

const applicationService = {
    applyForJob: async (jobId, formData) => {
        const response = await api.post(`/applications/${jobId}`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data;
    },

    getMyApplications: async () => {
        const response = await api.get('/applications/my');
        return response.data;
    },

    getJobApplications: async (jobId) => {
        const response = await api.get(`/applications/job/${jobId}`);
        return response.data;
    },

    updateApplicationStatus: async (applicationId, status) => {
        const response = await api.put(`/applications/${applicationId}/status?status=${status}`);
        return response.data;
    },

    getResumeUrl: (fileName) => {
        return `${api.defaults.baseURL}/applications/resume/${fileName}`;
    }
};

export default applicationService;
