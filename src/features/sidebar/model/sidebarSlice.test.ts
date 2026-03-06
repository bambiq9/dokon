import {
	sidebarReducer,
	toggleDesktop,
	openMobile,
	closeMobile,
	setDesktopCollapsed,
} from './sidebarSlice';

describe('sidebarSlice', () => {
	it('toggles desktop collapse state', () => {
		const initial = { isCollapsedDesktop: false, isOpenMobile: false };
		const next = sidebarReducer(initial, toggleDesktop());

		expect(next.isCollapsedDesktop).toBe(true);
	});

	it('opens and closes mobile', () => {
		const initial = { isCollapsedDesktop: false, isOpenMobile: false };
		const opened = sidebarReducer(initial, openMobile());
		const closed = sidebarReducer(opened, closeMobile());

		expect(opened.isOpenMobile).toBe(true);
		expect(closed.isOpenMobile).toBe(false);
	});

	it('sets desktop collapsed explicitly', () => {
		const initial = { isCollapsedDesktop: false, isOpenMobile: false };
		const next = sidebarReducer(initial, setDesktopCollapsed(true));

		expect(next.isCollapsedDesktop).toBe(true);
	});
});
