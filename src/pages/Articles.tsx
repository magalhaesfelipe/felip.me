import { Icon } from '@iconify/react';
import { useNavigate } from 'react-router-dom';

export const Articles = () => {
	const navigate = useNavigate();

	return (
		<main className='relative isolate z-10 grid h-full w-full grid-cols-[7%_1fr_1fr_1fr_7%] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:z-20 after:border-base-darker after:border-b'>
			<div className='border-white/5 border-r'>
				<button
					onClick={() => {
						navigate('/');
					}}
					type='button'
					className='flex h-15 w-full cursor-pointer items-center justify-center gap-0 border-white/5 border-r border-r-transparent border-b font-normal tracking-wide transition duration-300 hover:border-white/20 hover:text-highlight'
				>
					<Icon
						icon='material-symbols:keyboard-arrow-right'
						className='size-5'
					/>
					<span>cd ..</span>
				</button>
			</div>
			<div className='justify-baseline relative flex h-full py-2 '>
				<div className='flex h-full w-5 flex-col gap-30 *:border-white/5 *:border-b'>
					{Array.from({ length: 9 }, (_, i) => i).map((item) => (
						<div key={item} className='w-full' />
					))}
				</div>
			</div>

			<div className='grid grid-rows-[1fr_1.5fr] gap-2'>
				<div className='flex flex-col justify-center gap-15'>
					<h1 className='pb-3 text-center font-medium font-playfair text-2xl text-highlight tracking-[0.15em]'>
						ARTICLES
					</h1>

					<ul className='flex w-full flex-col items-center gap-3 text-highlight *:tracking-widest'>
						{/* ARTICLE 1 */}
						<button
							onClick={() => navigate('how-to-find-the-longest-streak')}
							type='button'
							className='group relative flex w-[95%] cursor-pointer items-center justify-center border border-white/5 px-2 py-4 text-[13px] transition duration-400 hover:border-white/15 hover:text-highlight'
						>
							HOW TO FIND THE LONGEST STREAK
							<div className='-left-94.75 -translate-y-1.5 invisible absolute flex h-0 w-0 items-center border border-white/20 p-2 opacity-0 transition duration-500 group-hover:visible group-hover:h-30 group-hover:w-85 group-hover:translate-y-1 group-hover:opacity-100'>
								<span>
									My heatmap tracker application <strong>Maple</strong> needed
									some analytic information including the longest streak of a
									tracker. Here's my process to get it.
								</span>
								<div className='absolute right-1 flex h-full w-1 items-center'>
									<div className='-right-11 absolute h-2 w-10 border-white/20 border-y bg-bg' />
								</div>
							</div>
						</button>

						{/* ARTICLE 2 */}
						<button
							onClick={() => navigate('the-deceptive-layout')}
							type='button'
							className='group relative flex w-[95%] cursor-pointer items-center justify-center border border-white/5 px-2 py-4 text-[13px] transition duration-400 hover:border-white/15 hover:text-highlight'
						>
							THE DECEIVING LAYOUT
							<div className='-right-94.75 -translate-y-1.5 invisible absolute flex h-0 w-0 items-center border border-white/20 p-2 opacity-0 transition duration-500 group-hover:visible group-hover:h-30 group-hover:w-85 group-hover:translate-y-1 group-hover:opacity-100'>
								<div className='absolute left-1 flex h-full w-1 items-center '>
									<div className='-left-11 absolute h-2 w-10 border-white/20 border-y bg-bg' />
								</div>
								<span>
									How a seemingly simple layout got me to use recursion to get
									it done. My platform Elit Wallpapers needed to render image
									categories and sub-categories, but that, proved to be a
									challenge.
								</span>
							</div>
						</button>

						{/* ARTICLE 3 */}
						<button
							onClick={() => navigate('the-deceiving-layout')}
							type='button'
							className='group relative flex w-[95%] cursor-pointer items-center justify-center border border-white/5 px-2 py-4 text-[13px] transition duration-400 hover:border-white/15 hover:text-highlight'
						>
							THE GRID PROBLEM
							<div className='-left-94.75 -translate-y-1.5 invisible absolute flex h-0 w-0 items-center border border-white/20 p-2 opacity-0 transition duration-500 group-hover:visible group-hover:h-30 group-hover:w-85 group-hover:translate-y-1 group-hover:opacity-100'>
								<span>
									How a seemingly simple layout got me to use recursion to get
									it done. My platform Elit Wallpapers needed to render image
									categories and sub-categories, but that, proved to be a
									challenge.
								</span>
								<div className='absolute right-1 flex h-full w-1 items-center'>
									<div className='-right-11 absolute h-2 w-10 border-white/20 border-y bg-bg' />
								</div>
							</div>
						</button>
					</ul>
				</div>
				<div />
			</div>

			<div className='flex h-full w-full justify-end border-white/5 border-r py-2'>
				<div className='flex h-full w-5 flex-col gap-30 *:border-white/5 *:border-b'>
					{Array.from({ length: 9 }, (_, i) => i).map((item) => (
						<div key={item} className='w-full' />
					))}
				</div>
			</div>
		</main>
	);
};
