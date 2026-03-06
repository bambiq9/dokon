import type { RootState } from '@app/store/store';

export const selectSidebar = (state: RootState) => state.sidebar;
