import { Icon } from '@iconify/react';
import { useNavigate } from 'react-router-dom';

export const TheDeceivingLayout = () => {
	const navigate = useNavigate();

	return (
		<div>
			<header className='h-15 border-white/5 border-b'></header>
			<main className='relative isolate z-10 grid h-full w-full grid-cols-[4%_1fr_2.5fr_1fr_4%] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:z-20 after:border-base-darker after:border-b'>
				<div className='border-white/5 border-r'></div>
				<div></div>

				<div className='flex flex-col gap-6 px-10 pt-15 pb-30'>
					{/* Title */}
					<div className='mb-5'>
						<h1 className='font-playfair text-5xl text-highlight'>
							The Deceptive Layout
						</h1>
						<span className='pl-1 text-[13px] tracking-widest'>
							NOV 11, 2026
						</span>
					</div>

					<span className='text-[16px] leading-6.5 tracking-[0.02em]'>
						How a seemingly simple layout got me to use recursion to get it
						done. My platform Elit Wallpapers needed to render image categories
						and sub-categories, but that, proved to be a challenge.
					</span>

					<div>
						<h3 className='mb-6 font-medium text-2xl text-highlight'>
							What I Needed
						</h3>
						<p className='text-[16px] leading-6.5 tracking-[0.02em]'>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
							eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
							enim ad minim veniam, quis nostrud exercitation ullamco laboris
							nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
							reprehenderit in voluptate velit esse cillum dolore eu fugiat
							nulla pariatur. Excepteur sint occaecat cupidatat non proident,
							sunt in culpa qui officia deserunt mollit anim id est laborum. Sed
							ut perspiciatis unde omnis iste natus error sit voluptatem
							accusantium doloremque laudantium.
						</p>
					</div>

					<div>
						<h3 className='mb-6 font-medium text-2xl text-highlight'>
							First Try
						</h3>
						<p className='text-[16px] leading-6.5 tracking-[0.02em]'>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
							eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
							enim ad minim veniam, quis nostrud exercitation ullamco laboris
							nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
							reprehenderit in voluptate velit esse cillum dolore eu fugiat
							nulla pariatur. Excepteur sint occaecat cupidatat non proident,
							sunt in culpa qui officia deserunt mollit anim id est laborum. Sed
							ut perspiciatis unde omnis iste natus error sit voluptatem
							accusantium doloremque laudantium.
						</p>
					</div>

					<div>
						<h3 className='mb-6 font-medium text-2xl text-highlight'>
							The Idea
						</h3>
						<p className='text-[16px] leading-6.5 tracking-[0.02em]'>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
							eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
							enim ad minim veniam, quis nostrud exercitation ullamco laboris
							nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
							reprehenderit in voluptate velit esse cillum dolore eu fugiat
							nulla pariatur. Excepteur sint occaecat cupidatat non proident,
							sunt in culpa qui officia deserunt mollit anim id est laborum. Sed
							ut perspiciatis unde omnis iste natus error sit voluptatem
							accusantium doloremque laudantium.
						</p>
					</div>

					<div className='mt-10'>
						<span>― Magalhães, Felipe</span>
					</div>

					<div className='flex items-center gap-1'>
						<Icon
							icon='material-symbols:keyboard-arrow-right'
							className='size-5'
						/>
						<button
							onClick={() => navigate('/articles')}
							className='cursor-pointer border-white/10 border-b-2 px-1 transition duration-300 hover:border-highlight hover:text-highlight'
						>
							cd <strong className='tracking-[0.15em]'>..</strong>
						</button>
					</div>
				</div>
				<div></div>
				<div></div>
			</main>
		</div>
	);
};
