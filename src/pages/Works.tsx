import { Icon } from '@iconify/react';
import { useNavigate } from 'react-router-dom';
import { myProjects } from '../constants/my_projects.ts';

export const Works = () => {
	const navigate = useNavigate();

	return (
		<div className='w-full'>
			<main className='relative isolate z-10 grid w-full grid-cols-[7%_1fr_7%] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:z-20 after:border-base-darker after:border-b'>
				<div />

				<div className='flex flex-col items-center gap-15 p-[6%] pt-[5%]'>
					<div className='grid w-full grid-cols-3 gap-5 *:border *:border-white/5'>
						{/* Cards */}
						{myProjects.map((project) => {
							return (
								<div
									key={project.id}
									className='group/outer hover:-translate-y-2 relative grid grid-rows-[1fr_1.5fr_1fr] items-center justify-center gap-1 rounded-[20px] p-5 transition duration-400 [corner-shape:bevel] hover:scale-105'
								>
									<div className='absolute top-0 flex w-full items-center justify-between px-5 pt-5'>
										<div>
											{project?.websiteLink && (
												<div className='flex items-center justify-center gap-2'>
													<a
														href={project?.websiteLink?.url}
														target='_blank'
														title='Official website'
														rel='noopener noreferrer'
														className='flex cursor-pointer justify-center text-sm tracking-[0.04em] transition duration-400 hover:text-highlight-light'
													>
														<Icon
															icon='uix-sharp:news-website-search'
															className='size-5'
														/>
													</a>
												</div>
											)}
										</div>

										<div className='flex items-center justify-center gap-4'>
											{project?.repoLinks?.map((rl) => (
												<a
													key={rl.url}
													href={rl?.url}
													target='_blank'
													rel='noopener noreferrer'
													className='flex cursor-pointer justify-center text-sm tracking-[0.04em] transition duration-400 hover:text-highlight-light'
													title={rl?.label || '-'}
												>
													<Icon icon={rl.icon} className='size-5' />
												</a>
											))}
										</div>
									</div>

									<div className='flex flex-col items-center gap-2 px-3'>
										{/* Title */}
										<h3 className='flex items-center gap-2 font-playfair font-semibold text-[17px] text-highlight-dark uppercase tracking-[0.2em] transition duration-400 group-hover/outer:text-highlight-light'>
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
										<div className='grid w-full grid-cols-3 items-center justify-center gap-px text-xs'>
											{project?.techStack?.map((tck) => (
												<div
													key={tck}
													className=' flex justify-center bg-white/10 py-1 tracking-[0.04em] transition duration-400 hover:bg-white/20'
												>
													{tck || '-'}
												</div>
											))}
										</div>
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
