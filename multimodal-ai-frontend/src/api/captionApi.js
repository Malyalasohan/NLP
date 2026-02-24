import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

/**
 * Generate caption for an uploaded image
 * @param {File} imageFile - The image file to caption
 * @param {string} mode - Decoding mode: 'greedy' or 'beam'
 * @param {number} beamWidth - Beam width for beam search (default: 3)
 * @returns {Promise} - Caption response
 */
export const generateCaption = async (imageFile, mode = 'greedy', beamWidth = 3) => {
    const formData = new FormData();
    formData.append('image', imageFile);
    formData.append('mode', mode);
    formData.append('beam_width', beamWidth);

    try {
        const response = await api.post('/caption', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error) {
        console.error('Error generating caption:', error);
        throw error;
    }
};

/**
 * Get model metrics and evaluation results
 * @returns {Promise} - Metrics data
 */
export const getMetrics = async () => {
    try {
        const response = await api.get('/metrics');
        return response.data;
    } catch (error) {
        console.error('Error fetching metrics:', error);
        throw error;
    }
};

/**
 * Get gallery of generated captions
 * @param {number} limit - Number of results to fetch
 * @returns {Promise} - Gallery data
 */
export const getGallery = async (limit = 20) => {
    try {
        const response = await api.get(`/gallery?limit=${limit}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching gallery:', error);
        throw error;
    }
};

export default api;
