import { Icon } from '@iconify/react';
import { useLocation, useNavigate } from 'react-router-dom';

export const Footer = () => {
	const navigate = useNavigate();
	const location = useLocation();

	return (
		<div className=''>
			<main
				className={`${location.pathname === '/projects' ? 'border-t' : ''} relative grid h-40 w-full grid-cols-[4%_1fr_1fr_1fr_4%] border-base-darker border-b text-[11px]`}
			>
				<div className='border-base-darker border-r' />
				<div className='flex items-center justify-center text-base tracking-[0.15em]' />
				<div className='relative flex justify-center gap-13' />

				<div className='relative z-0 flex items-center justify-end text-[10px] tracking-[0.15em]'>
					{/* Bottom box */}
					{location.pathname === '/' && (
						<div className='group absolute right-0 bottom-0 isolate z-0 flex h-47 w-[60%] cursor-pointer justify-end transition duration-300 hover:brightness-110'>
							<div className='before:-top-px before:-left-px relative flex flex-col gap-3 border border-white/5 border-r-transparent border-b-transparent bg-bg-light pt-5 pb-0 before:absolute before:right-0 before:h-0.5 before:origin-left before:scale-x-0 before:bg-white before:transition-transform before:duration-700 before:ease-out hover:before:scale-x-100 group-hover:border-white/25'>
								<span className='border-white/5 border-b pl-8 font-medium text-[11px] tracking-[0.15em]'>
									UPCOMING
								</span>
								<div className='leading-loose'>
									<div className='w-[85%] pl-8 font-medium font-playfair text-[22px] text-highlight leading-tight tracking-[0.1em]'>
										Tonegrid App Release
									</div>
									<span className='pl-8 text-sm italic'>
										Nov 22 — Nov 23, 2026
									</span>
								</div>

								<button
									type='button'
									className='flex cursor-pointer items-center gap-3 pl-8 font-medium text-[11px] text-white/70 tracking-[0.15em]'
								>
									VIEW DETAILS
									<Icon
										icon='akar-icons:arrow-right'
										className='-translate-x-1.75 size-3.5 transition duration-400 group-hover:size-4 group-hover:translate-x-1.75'
									/>
								</button>
							</div>
						</div>
					)}
				</div>
				<div className='border-base-darker border-l' />
			</main>

			{location.pathname === '/' && (
				<main className='grid h-40 w-full grid-cols-[4%_1fr_1fr_1fr_4%] border-base-darker border-b text-[11px]'>
					<div className='border-base-darker border-r' />
					<div className='flex items-center justify-center text-base tracking-[0.15em]' />
					<div className='relative flex justify-center gap-13' />
					<div className='flex items-center justify-end text-[10px] tracking-[0.15em]' />
					<div className='border-base-darker border-l' />
				</main>
			)}

			<main className='grid h-40 w-full grid-cols-[4%_1fr_1fr_1fr_4%] border-base-darker border-b text-[11px]'>
				<div className='border-white/5 border-r' />
				<div className='justify-left flex border-base-darker border-r text-[10px] text-base tracking-[0.15em]'>
					{/* Linkedin */}
					<div className='flex flex-col items-center justify-center gap-2 border-white/5 border-r px-1.5'>
						<a
							href='https://www.linkedin.com/in/felipe-magalh%C3%A3es-b2b36a2b6/'
							target='_blank'
							rel='noopener noreferrer'
							title='My LinkedIn profile'
							className='cursor-pointer transition duration-100 [text-orientation:upright] [writing-mode:vertical-rl] hover:text-highlight-light'
						>
							LINKEDIN
						</a>
						<div className='flex flex-col gap-4'>
							<Icon icon='akar-icons:linkedin-box-fill' className='size-4' />
						</div>
					</div>

					<div className='flex flex-col items-center justify-center gap-2 border-white/5 border-r px-1.5'>
						<button
							title='How to contact me'
							onClick={() => {
								if (location.pathname !== 'contact-me') {
									navigate('contact-me');
								}
							}}
							type='button'
							className='cursor-pointer transition duration-100 [text-orientation:upright] [writing-mode:vertical-rl] hover:text-highlight-light'
						>
							CONTACT
						</button>
						<div className='flex flex-col gap-4'>
							<Icon icon='eva:email-fill' className='size-4' />
						</div>
					</div>

					<div className='flex flex-col items-center justify-center gap-2 border-white/5 border-r px-1.5'>
						<a
							href='https://github.com/magalhaesfelipe'
							target='_blank'
							rel='noopener noreferrer'
							title='My GitHub profile'
							className='cursor-pointer transition duration-100 [text-orientation:upright] [writing-mode:vertical-rl] hover:text-highlight-light'
						>
							GITHUB
						</a>
						<div className='flex flex-col gap-4'>
							<Icon icon='akar-icons:github-fill' className='size-4' />
						</div>
					</div>
				</div>
				<div className='relative flex items-center justify-center gap-13 border-base-darker border-r'>
					<div className='flex aspect-square h-15 w-full items-center justify-center border-white/5 border-r'>
						{/* <img */}
						{/* 	onClick={() => navigate('/')} */}
						{/* 	src='/logo-3.svg' */}
						{/* 	alt='' */}
						{/* 	className='size-14.5 cursor-pointer' */}
						{/* /> */}
					</div>
				</div>
				<div className='flex items-center justify-center text-[9px] tracking-[0.15em]'>
					© 2026 FELIPE MAGALHÃES. ALL RIGHTS RESERVED.
				</div>
				<div className='border-white/5 border-l' />
			</main>
		</div>
	);
};
