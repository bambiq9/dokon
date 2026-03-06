import type { ComponentType } from 'react';
import HomeIcon from '@assets/icons/home.svg?react';
import BoxesIcon from '@assets/icons/boxes.svg?react';
import LayersIcon from '@assets/icons/layers.svg?react';
import SettingsIcon from '@assets/icons/settings.svg?react';
import ChartIcon from '@assets/icons/chart.svg?react';

export type MenuItem = {
	id: string;
	label: string;
	to: string;
	icon: ComponentType;
};

export const menuItems: MenuItem[] = [
	{
		id: 'assembly-units',
		label: 'Assembly units',
		to: '/',
		icon: HomeIcon,
	},
	{
		id: 'stock',
		label: 'Stock & surplus',
		to: '/stock',
		icon: BoxesIcon,
	},
	{
		id: 'insulation',
		label: 'Insulation tracking',
		to: '/insulation',
		icon: LayersIcon,
	},
	{
		id: 'stats',
		label: 'Global stats',
		to: '/stats',
		icon: ChartIcon,
	},
	{
		id: 'settings',
		label: 'Settings',
		to: '/settings',
		icon: SettingsIcon,
	},
];
