import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { StoreProvider } from '@app/providers/StoreProvider';
import App from './App';

const renderApp = () =>
	render(
		<StoreProvider>
			<BrowserRouter>
				<App />
			</BrowserRouter>
		</StoreProvider>
	);

describe('App shell', () => {
	it('renders assembly units page by default', () => {
		renderApp();

		expect(
			screen.getByRole('heading', { name: /assembly units/i })
		).toBeInTheDocument();
	});
});
