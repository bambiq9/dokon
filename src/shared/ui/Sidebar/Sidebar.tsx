import { createElement } from 'react';
import { NavLink } from 'react-router-dom';
import { menuItems } from '@shared/lib/config/menuItems';
import styles from './Sidebar.module.scss';

type SidebarProps = {
	isCollapsedDesktop: boolean;
	isMobile: boolean;
	isOpenMobile: boolean;
	onToggleDesktop: () => void;
	onOpenMobile: () => void;
	onCloseMobile: () => void;
	onNavigate: () => void;
};

export const Sidebar = ({
	isCollapsedDesktop,
	isMobile,
	isOpenMobile,
	onToggleDesktop,
	onOpenMobile,
	onCloseMobile,
	onNavigate,
}: SidebarProps) => {
	if (isMobile) {
		return (
			<>
				<header className={styles.mobileBar}>
					<div className={styles.mobileBarLeft}>
						<button
							type='button'
							className={styles.mobileToggle}
							onClick={isOpenMobile ? onCloseMobile : onOpenMobile}
						>
							<span className={styles.mobileToggleIcon} />
						</button>
						<span className={styles.sidebarLogo}>Dokon</span>
					</div>
					<nav className={styles.mobileBarRight} aria-label='Quick navigation'>
						{menuItems.map((item) => (
							<NavLink
								key={item.id}
								to={item.to}
								className={({ isActive }) =>
									isActive ? styles.mobileNavIconActive : styles.mobileNavIcon
								}
								onClick={onNavigate}
							>
								{createElement(item.icon)}
								<span className={styles.srOnly}>{item.label}</span>
							</NavLink>
						))}
					</nav>
				</header>
				{isOpenMobile ? (
					<>
						<div className={styles.mobileOverlay} onClick={onCloseMobile} />
						<nav className={styles.mobilePanel}>
							<ul className={styles.sidebarNav}>
								{menuItems.map((item) => (
									<li key={item.id} className={styles.sidebarNavItem}>
										<NavLink
											to={item.to}
											className={({ isActive }) =>
												isActive ? styles.sidebarLinkActive : styles.sidebarLink
											}
											onClick={onNavigate}
										>
											<span className={styles.sidebarIcon}>
												{createElement(item.icon)}
											</span>
											<span className={styles.sidebarLabel}>{item.label}</span>
										</NavLink>
									</li>
								))}
							</ul>
						</nav>
					</>
				) : null}
			</>
		);
	}

	return (
		<nav
			className={`${styles.sidebar} ${
				isCollapsedDesktop ? styles.sidebarCollapsed : ''
			}`}
		>
			<div className={styles.sidebarHeader}>
				<button
					type='button'
					className={styles.collapseButton}
					onClick={onToggleDesktop}
				>
					<span className={styles.collapseIcon} />
				</button>
				<span className={styles.sidebarLogo}>Dokon</span>
			</div>
			<ul className={styles.sidebarNav}>
				{menuItems.map((item) => (
					<li key={item.id} className={styles.sidebarNavItem}>
						<NavLink
							to={item.to}
							className={({ isActive }) =>
								isActive ? styles.sidebarLinkActive : styles.sidebarLink
							}
							onClick={onNavigate}
						>
							<span className={styles.sidebarIcon}>
								{createElement(item.icon)}
							</span>
							<span className={styles.sidebarLabel}>{item.label}</span>
						</NavLink>
					</li>
				))}
			</ul>
		</nav>
	);
};
