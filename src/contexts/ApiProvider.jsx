import { createContext, useContext } from 'react';
import IngramClient from '../IngramClient';

const ApiContext = createContext();

export default function ApiProvider({ children }) {
    const api = new IngramClient();

    return (
        <ApiContext.Provider value={api}>
            {children}
        </ApiContext.Provider>
    );
}

export function useApi() {
    return useContext(ApiContext);
}