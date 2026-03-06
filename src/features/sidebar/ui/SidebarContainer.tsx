import { Sidebar } from '@shared/ui/Sidebar/Sidebar';
import { useAppDispatch } from '@shared/lib/hooks/useAppDispatch';
import { useAppSelector } from '@shared/lib/hooks/useAppSelector';
import { useMediaQuery } from '@shared/lib/hooks/useMediaQuery';
import {
	closeMobile,
	openMobile,
	toggleDesktop,
} from '@features/sidebar/model/sidebarSlice';
import { selectSidebar } from '@features/sidebar/model/selectors';

export const SidebarContainer = () => {
	const dispatch = useAppDispatch();
	const { isCollapsedDesktop, isOpenMobile } = useAppSelector(selectSidebar);
	const isMobile = useMediaQuery('(max-width: 768px)');

	const handleToggleDesktop = () => {
		dispatch(toggleDesktop());
	};

	const handleOpenMobile = () => {
		dispatch(openMobile());
	};

	const handleCloseMobile = () => {
		dispatch(closeMobile());
	};

	const handleNavigate = () => {
		if (isMobile) {
			dispatch(closeMobile());
		}
	};

	return (
		<Sidebar
			isCollapsedDesktop={isCollapsedDesktop}
			isMobile={isMobile}
			isOpenMobile={isOpenMobile}
			onToggleDesktop={handleToggleDesktop}
			onOpenMobile={handleOpenMobile}
			onCloseMobile={handleCloseMobile}
			onNavigate={handleNavigate}
		/>
	);
};
