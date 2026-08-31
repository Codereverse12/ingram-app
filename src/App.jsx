import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import LandingPage from './pages/LandingPage';
import DashboardPage from './pages/DashboardPage';
import EquipmentsPage from './pages/equipments/EquipmentsPage';
import EquipmentPage from './pages/equipments/EquipmentPage';
import HospitalPage from './pages/hospitals/HospitalPage';
import HospitalsPage from './pages/hospitals/HospitalsPage';
import InstallationsPage from './pages/installations/InstallationsPage';
import InstallationPage from './pages/installations/InstallationPage';
import LoginPage from './pages/LoginPage';

import ApiProvider from './contexts/ApiProvider';



export default function App() {
    return (
        <>
            <ApiProvider>
                <Routes>
                    <Route path="/" element={<LandingPage />} />

                    <Route path="/dashboard" element={<DashboardLayout />}>
                        <Route index element={<DashboardPage />} />
                        <Route path="equipments">
                            <Route index element={<EquipmentsPage />} />
                            <Route path=":equipmentId" element={<EquipmentPage />} />
                        </Route>
                        <Route path="hospitals">
                            <Route index element={<HospitalsPage />} />
                            <Route path=":hospitalId" element={<HospitalPage />} />
                        </Route>
                        <Route path="users">
                            <Route index element={<h1>users</h1>} />
                            <Route path=":userId" element={<h1>user page</h1>} />
                        </Route>
                        <Route path="installations">
                            <Route index element={<InstallationsPage />} />
                            <Route path=":installationId" element={<InstallationPage />} />
                        </Route>
                    </Route>

                    <Route path="/login" element={<LoginPage />} />
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </ApiProvider>
        </>
    )
}
