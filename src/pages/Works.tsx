import { Icon } from '@iconify/react';
import { useNavigate } from 'react-router-dom';
import { myProjects } from '../constants/my_projects.ts';

export const Works = () => {
	const navigate = useNavigate();

	return (
		<div className='w-full'>
			<main className='relative isolate z-10 grid w-full grid-cols-[7%_1fr_7%] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:z-20 after:border-base-darker after:border-b'>
				<div />

				<div className='flex flex-col items-center gap-15 p-[10%] pt-[5%]'>
					<div className='grid w-full grid-cols-3 gap-5 *:border *:border-white/5'>
						{/* Cards */}
						{myProjects.map((project) => {
							return (
								<div
									key={project.id}
									className='group/outer hover:-translate-y-2 grid grid-rows-[1fr_1.5fr_1fr] items-center justify-center gap-1 rounded-[20px] p-5 transition duration-400 [corner-shape:bevel] hover:scale-105'
								>
									<div className='flex flex-col items-center gap-2 px-3'>
										<h3 className='font-playfair font-semibold text-[17px] text-highlight-dark uppercase tracking-[0.2em] transition duration-400 group-hover/outer:text-highlight-light'>
											{project?.title || '-'}
										</h3>

										<span className='text-center text-[12px] uppercase tracking-[0.15em]'>
											{project?.description || '-'}
										</span>
									</div>

									{/* Icon */}
									<div className='flex items-center justify-center py-3'>
										{project?.isCustomIcon ? (
											<project.icon className='size-32 transition duration-400 group-hover/outer:text-highlight' />
										) : (
											<Icon
												icon={project.icon as string}
												className='size-30 transition-colors duration-400 group-hover/outer:text-highlight'
											/>
										)}
									</div>

									{/* Buttons */}
									<div className='flex flex-col rounded-[10px] transition duration-400 [corner-shape:bevel]'>
										{project?.websiteLink && (
											<a
												href={project?.websiteLink?.url}
												target='_blank'
												rel='noopener noreferrer'
												className='flex cursor-pointer justify-center py-2 text-sm tracking-[0.04em] transition duration-400 hover:text-highlight-light'
											>
												{project?.websiteLink?.label || '-'}
											</a>
										)}

										{project?.repoLinks?.map((rl) => (
											<a
												key={rl.url}
												href={rl?.url}
												target='_blank'
												rel='noopener noreferrer'
												className='flex cursor-pointer justify-center py-2 text-sm tracking-[0.04em] transition duration-400 hover:text-highlight-light'
											>
												{rl?.label || '-'}
											</a>
										))}

										{project?.repoLinks?.map((rl) => (
											<a
												key={rl.url}
												href={rl?.url}
												target='_blank'
												rel='noopener noreferrer'
												className='flex cursor-pointer justify-center py-2 text-sm tracking-[0.04em] transition duration-400 hover:text-highlight-light'
											>
												{rl?.label || '-'}
											</a>
										))}
									</div>
								</div>
							);
						})}
					</div>

					<div className='flex w-full justify-center'>
						<button
							onClick={() => {
								navigate('/');
							}}
							type='button'
							className='group ml-1.5 flex cursor-pointer items-center justify-center gap-0.5 border-b pr-1.5 pb-1 font-normal text-sm tracking-wide transition duration-150 hover:border-highlight'
						>
							<Icon
								icon='material-symbols:keyboard-arrow-right'
								className='size-4'
							/>
							<span className='group-hover:text-highlight'>cd ..</span>
						</button>
					</div>
				</div>

				<div className='border-white/5 border-l' />
			</main>
		</div>
	);
};
