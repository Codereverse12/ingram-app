const BASE_API_URL = import.meta.env.VITE_BASE_API_URL;

export default class IngramClient {
    constructor() {
        this.baseUrl = BASE_API_URL + '/api';
    }
    
    async request(options) {
        let response = await this.requestInternal(options);
        if (response.status === 401 && !options.url.startsWith('/tokens')) {
            const refreshResponse = await this.put('/tokens', {
                access_token: localStorage.getItem('accessToken'),
            });
            if (refreshResponse.ok) {
                localStorage.setItem('accessToken', refreshResponse.body.access_token);
                response = await this.requestInternal(options);
            }  
        }
        return response;
    }
    
    async requestInternal(options) {
        let query = new URLSearchParams(options.query || {}).toString();
        if (query !== '') {
            query = '?' + query;
        }

        let response;

        try {
            response = await fetch(this.baseUrl + options.url + query, {
                method: options.method,
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer ' + localStorage.getItem('accessToken'),
                    ...options.headers
                },
                credentials: options.url.startsWith('/tokens') ? 'include' : 'omit',
                body: options.body ? JSON.stringify(options.body) : null
            })
        }
        catch {
            response = {
                ok: false,
                status: 500,
                json: async () => {
                    return {
                        code: 500, 
                        message: 'The server is unresponsive',
                        description: 'Please check your internet connection and try again.'
                    };
                }
            }
        }

        return {
            ok: response.ok,
            status: response.status,
            body: response.status !== 204 ? await response.json() : null
        }
    }

    async get(url, query, options) {
        return this.request({method: 'GET', url, query, ...options});
    }

    async post(url, body, options) {
        return this.request({method: 'POST', url, body, ...options});
    }

    async put(url, body, options) {
        return this.request({method: 'PUT', url, body, ...options});
    }

    async delete(url, options) {
        return this.request({method: 'DELETE', url, ...options});
    }

    isAuthenticated() {
        return localStorage.getItem('accessToken') !== null;
    }
}