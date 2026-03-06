import { Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '@app/layout/MainLayout/MainLayout';
import { AssemblyUnitsPage } from '@pages/AssemblyUnitsPage';
import { StockPage } from '@pages/StockPage';
import { InsulationPage } from '@pages/InsulationPage';
import { SettingsPage } from '@pages/SettingsPage';
import { GlobalStatsPage } from '@pages/GlobalStatsPage';

const App = () => (
	<MainLayout>
		<Routes>
			<Route path='/' element={<AssemblyUnitsPage />} />
			<Route path='/stock' element={<StockPage />} />
			<Route path='/insulation' element={<InsulationPage />} />
			<Route path='/settings' element={<SettingsPage />} />
			<Route path='/stats' element={<GlobalStatsPage />} />
			<Route path='*' element={<Navigate to='/' replace />} />
		</Routes>
	</MainLayout>
);

export default App;
