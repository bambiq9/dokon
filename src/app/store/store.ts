import { configureStore } from '@reduxjs/toolkit';
import { sidebarReducer } from '@features/sidebar/model/sidebarSlice';

export const store = configureStore({
	reducer: {
		sidebar: sidebarReducer,
	},
	middleware: (getDefaultMiddleware) => getDefaultMiddleware(),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
