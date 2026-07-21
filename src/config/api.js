export const API_URL = (
    process.env.REACT_APP_API_URL || 'http://localhost:5000'
).replace(/\/$/, '');

export const getImageUrl = (imagePath = '') => {
    return `${API_URL}/${String(imagePath).replace(/^\//, '')}`;
};