import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type SidebarState = {
	isCollapsedDesktop: boolean;
	isOpenMobile: boolean;
};

const initialState: SidebarState = {
	isCollapsedDesktop: false,
	isOpenMobile: false,
};

const sidebarSlice = createSlice({
	name: 'sidebar',
	initialState,
	reducers: {
		toggleDesktop(state) {
			state.isCollapsedDesktop = !state.isCollapsedDesktop;
		},
		setDesktopCollapsed(state, action: PayloadAction<boolean>) {
			state.isCollapsedDesktop = action.payload;
		},
		openMobile(state) {
			state.isOpenMobile = true;
		},
		closeMobile(state) {
			state.isOpenMobile = false;
		},
	},
});

export const { toggleDesktop, openMobile, closeMobile, setDesktopCollapsed } =
	sidebarSlice.actions;
export const sidebarReducer = sidebarSlice.reducer;
