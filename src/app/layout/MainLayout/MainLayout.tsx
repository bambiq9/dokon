import type { PropsWithChildren } from 'react';
import { SidebarContainer } from '@features/sidebar/ui/SidebarContainer';
import styles from './MainLayout.module.scss';

export const MainLayout = ({ children }: PropsWithChildren) => (
	<div className={styles.layout}>
		<aside className={styles.layoutSidebar}>
			<SidebarContainer />
		</aside>
		<main className={styles.layoutContent}>{children}</main>
	</div>
);
