import axios from 'axios';

const API_URL = 'http://localhost:8000/v1';

export const memoryApi = {
    ingest: async (content: string, tenantId: string, type: 'fact' | 'event' | 'decision' | 'insight', metadata: any = {}) => {
        try {
            const response = await axios.post(`${API_URL}/memory`, {
                content,
                tenant_id: tenantId,
                memory_type: type,
                metadata
            });
            return response.data;
        } catch (error) {
            console.error('Error ingesting memory:', error);
            return null;
        }
    },

    recall: async (query: string, tenantId: string) => {
        try {
            const response = await axios.post(`${API_URL}/recall`, {
                query,
                tenant_id: tenantId,
                limit: 3
            });
            return response.data;
        } catch (error) {
            console.error('Error recalling context:', error);
            return null;
        }
    }
};
