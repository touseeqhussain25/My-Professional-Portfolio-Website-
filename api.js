// api.js - API Service Layer

class ApiService {
    constructor() {
        this.useMock = true; // Set to false to use real fetch URLs
        this.cache = new Map();
        this.baseUrl = 'https://your-api.com';
    }

    async request(endpoint) {
        // Cache logic (30s TTL)
        if (this.cache.has(endpoint)) {
            const cached = this.cache.get(endpoint);
            if (Date.now() - cached.timestamp < 30000) {
                return cached.data;
            }
        }

        try {
            let data;
            if (this.useMock) {
                // Simulate Network Delay
                await new Promise(resolve => setTimeout(resolve, 500));
                data = await this.getMockData(endpoint);
            } else {
                const response = await fetch(`${this.baseUrl}${endpoint}`);
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                data = await response.json();
            }
            
            this.cache.set(endpoint, { data, timestamp: Date.now() });
            return data;
        } catch (error) {
            console.error(`API Error [${endpoint}]:`, error);
            throw error;
        }
    }

    // Universal Mock Data handler
    getMockData(endpoint) {
        // Map endpoints to MockData object keys
        const endpointMap = {
            '/profile': 'fetchProfile',
            '/skills': 'fetchSkills',
            '/projects': 'fetchProjects',
            '/services': 'fetchServices',
            '/contact': 'fetchContact'
        };

        // Check exact match
        if (endpointMap[endpoint]) {
            return MockData[endpointMap[endpoint]]();
        }

        // Handle specific project ID lookup
        if (endpoint.startsWith('/projects/')) {
            return MockData.fetchProjects().then(result => {
                const id = parseInt(endpoint.split('/').pop(), 10);
                const project = result.data.find(p => p.id === id) || null;
                return { data: project };
            });
        }

        throw new Error(`Unknown endpoint: ${endpoint}`);
    }

    // Specific API Methods
    async getProfile() { const res = await this.request('/profile'); return res.data; }
    async getSkills() { const res = await this.request('/skills'); return res.data; }
    async getProjects() { const res = await this.request('/projects'); return res.data; }
    async getServices() { const res = await this.request('/services'); return res.data; }
    async getContact() { const res = await this.request('/contact'); return res.data; }
    
    async sendMessage(formData) {
        if (this.useMock) return MockData.sendMessage(formData);
        const response = await fetch(`${this.baseUrl}/contact`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        return response.json();
    }
}

const API = new ApiService();