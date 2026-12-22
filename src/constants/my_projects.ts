import { LogoTonegrid } from '../assets/LogoTonegrid';

export const myProjects = [
	{
		id: 'project-1',
		title: 'Tonegrid',
		description: 'Pretty heatmap tracker for desktop and the web',
		icon: LogoTonegrid,
		isCustomIcon: true,
		websiteLink: { label: 'togegrid.com', url: 'https://tonegrid.com' },
		repoLinks: [
			{
				label: 'GitHub',
				url: 'https://github.com/RGM-79NGM/tonegrid',
				icon: 'akar-icons:github-fill',
			},
		],
		techStack: ['Rust', 'Typescript', 'React', 'Tauri', 'TailwindCSS'],
	},
	{
		id: 'project-2',
		title: 'Elit Wallpapers',
		description: 'A high quality, meticulously curated, wallpapers platform',
		icon: 'boxicons:image-alt',
		isCustomIcon: false,
		websiteLink: {
			label: 'elitwallpapers.com',
			url: 'https://elitwallpapers.com',
		},
		repoLinks: [
			{
				label: 'GitHub',
				url: 'https://github.com/magalhaesfelipe/elit-wallpapers',
				icon: 'akar-icons:github-fill',
			},
		],
		techStack: ['React', 'Typescript', 'TailwindCSS'],
	},
	{
		id: 'project-3',
		title: 'Mangazine',
		description: 'A reading media platform. Tracking your favorite reads',
		icon: 'carbon:book',
		isCustomIcon: false,
		websiteLink: {
			label: 'mangazineprotocol.netlify.app',
			url: 'https://mangazineprotocol.netlify.app/',
		},
		repoLinks: [
			{
				label: 'GitHub',
				url: 'https://github.com/magalhaesfelipe/mangazine',
				icon: 'akar-icons:github-fill',
			},
		],
		techStack: [
			'ExpressJS',
			'React',
			'Typescript',
			'TailwindCSS',
			'Vanilla CSS',
		],
	},
	{
		id: 'project-4',
		title: 'Toge Theme',
		description:
			'Dark Neovim colorscheme forged in the reflection of Bonsai trees',
		icon: 'game-icons:bonsai-tree',
		isCustomIcon: false,
		websiteLink: null,
		repoLinks: [
			{
				label: 'Neovim',
				url: 'https://github.com/magalhaesfelipe/toge-theme-neovim',
				icon: 'akar-icons:github-fill',
			},
			{
				label: 'VS Code',
				url: 'https://github.com/magalhaesfelipe/toge-theme-vscode',
				icon: 'akar-icons:github-fill',
			},
		],
		techStack: ['Lua', 'TypeScript', 'JavaScript', 'Vanilla CSS'],
	},
];
