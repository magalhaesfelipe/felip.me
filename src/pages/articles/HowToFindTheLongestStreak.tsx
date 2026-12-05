import { Icon } from '@iconify/react';
import { useNavigate } from 'react-router-dom';
import screenShot4 from '../../assets/screenshots/articles/Screenshot_20261204_144834.png';
import screenShot1 from '../../assets/screenshots/articles/Screenshot_20261204_145054.png';
import screenShot2 from '../../assets/screenshots/articles/Screenshot_20261204_155107.png';
import screenShot3 from '../../assets/screenshots/articles/Screenshot_20261204_183240.png';

const consoleCode =
	"console.log(`creating a new streak object for: ${dayWithAmount} because it's not -1d(before) or +1d(after): ${sd}`);";
const firstTryCode = `function calculateStreakInfo() {
  let streaks = [];

  for (let x = 0; x < totalEntries.length; x++) {
    const dayWithAmount = totalEntries[x]?.dayLabel;
    const isAlreadyInSomeStreak = streaks.some((st) =>
      st.days.some((d) => d === dayWithAmount),
    );

    if (isAlreadyInSomeStreak) {
      continue;
    }

    if (streaks.length === 0) {
      streaks = [{ days: [dayWithAmount] }];
    } else {
      streaks.map((str, streakIndex) => {
        str.days.map((sd, i) => {
          const isBeforeTheDay = dayjs(sd).isSame(
            dayjs(dayWithAmount).add(1, 'day'),
            'day',
          );
          const isAfterTheDay = dayjs(sd).isSame(
            dayjs(dayWithAmount).subtract(1, 'day'),
            'day',
          );

          if (isBeforeTheDay) {
            streaks[streakIndex].days.splice(
              i === 0 ? 0 : i - 1,
              0,
              dayWithAmount,
            );
          } else if (isAfterTheDay) {
            streaks[streakIndex].days.splice(i + 1, 0, dayWithAmount);
          } else {
            streaks = [...streaks, { days: [dayWithAmount] }];
          }
        });
      });
    }
  }
  console.log('totalEntries: ', totalEntries);
  console.log('streaks: ', streaks);

  return streaks;
}`;
const secondTryCode = `function calculateStreakInfo() {
let streaks = [];

for (let x = 0; x < totalEntries.length; x++) {
const dayWithAmount = totalEntries[x]?.dayLabel;
const isAlreadyInSomeStreak = streaks.some((st) =>
st.days.some((d) => d === dayWithAmount),
);

console.log(
\`Is \${dayWithAmount} already in some streak: \`,
isAlreadyInSomeStreak,
);

if (isAlreadyInSomeStreak) {
continue;
}

if (streaks.length === 0) {
streaks = [{ days: [dayWithAmount] }];
} else {
streaks.map((streak, streakIndex) => {
// Keep track if the dayWithAmount wasn't +1d or -1d of any day
// inside any streak. If that's the case, create a new streak. 
// It's not just because it wasn't +1d or -1d in a specific streak
// like the first, that it needs to create a new streak object.
// Sometimes it can be inside the second one.
let isInsideAnyStreak = false;

streak.days.map((sd, i) => {
const isBeforeTheDay = dayjs(sd).isSame(
dayjs(dayWithAmount).add(1, 'day'),
'day',
);
const isAfterTheDay = dayjs(sd).isSame(
dayjs(dayWithAmount).subtract(1, 'day'),
'day',
);

if (isBeforeTheDay) {
isInsideAnyStreak = true;
console.log(\`\${dayWithAmount} is before \${sd}? \`, isBeforeTheDay);
streaks[streakIndex].days.splice(
i === 0 ? 0 : i - 1,
0,
dayWithAmount,
);
} else if (isAfterTheDay) {
isInsideAnyStreak = true;
console.log(\`\${dayWithAmount} is after \${sd}? \`, isAfterTheDay);
streaks[streakIndex].days.splice(i + 1, 0, dayWithAmount);
}
// else {
// console.log(
// 'creating a new streak object for: ',
// dayWithAmount,
// ' because it is not before or after ',
// sd,
// );
// Finally if the day is not one day before or after all the
// days inside some streak, create a new streak with that day
// streaks = [...streaks, { days: [dayWithAmount] }];
// }
});

// If it's the last iteration and it still didn't find a day that 
// dayWithAmount is +1d or -1d, then create a new streak.
// Only after it iterates through all of them
if (streakIndex === streaks.length - 1 && !isInsideAnyStreak) {
streaks = [...streaks, { days: [dayWithAmount] }];
}
});
}
}
console.log('totalEntries: ', totalEntries);
console.log('streaks: ', streaks);

return streaks;
}`;
export const HowToFindTheLongestStreak = () => {
	const navigate = useNavigate();

	const findingLongestStreakCodeSnippet = `
	function findLongestStreak() {
		let longest = 0;

		for (let x = 0; x < streaks.length; x++) {
			if (longest === 0) {
				longest = streaks[x].days.length;
			} else if (longest < streaks[x].days.length) {
				longest = streaks[x].days.length;
			}
		}

		return longest;
	}
`;

	return (
		<div>
			<header className='h-15 border-white/5 border-b' />
			<main className='relative isolate z-10 grid h-full w-full grid-cols-[4%_1fr_2.5fr_1fr_4%] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:z-20 after:border-base-darker after:border-b'>
				<div className='border-white/5 border-r' />
				<div />

				<div className='flex flex-col gap-6 px-10 pt-15 pb-30'>
					{/* Title */}
					<div className='mb-5'>
						<h1 className='font-playfair text-5xl text-highlight'>
							How to Find the Longest Streak
						</h1>
						<span className='pl-1 text-[13px] tracking-widest'>
							Dec 4, 2026
						</span>
					</div>

					<span className='text-[16px] leading-6.5 tracking-[0.02em]'>
						Recently I had to come up with a way to find the longest streak for
						my general tracker application. Here's my process.
					</span>

					<div>
						<h3 className='mb-6 font-medium text-2xl text-highlight'>
							What I Needed
						</h3>
						<p className='text-[16px] leading-6.5 tracking-[0.02em]'>
							The <strong>Maple</strong> application tracks 365 days of a given
							year or the past 12M. You can have 2 types of trackers,
							checkbox-tracker — for something you need to do only only once a
							day(e.g: wake up at 5am, do not use social media, etc), or
							amount-tracker — for something you do with an undetermined
							amount(e.g. studying hours, running miles, etc); Both types should
							have the longest streak info.{' '}
						</p>
					</div>

					<div>
						<h3 className='mb-6 font-medium text-2xl text-highlight'>
							Structuring the Data
						</h3>
						<p className='text-[16px] leading-6.5 tracking-[0.02em]'>
							To find the `longest` streak, I had to first create all of them.
							So I structured the streak data as the following:
							<br />
							<br />
							<div className='flex justify-center'>
								<div className='rounded-sm bg-white/5 px-4 py-1 text-white/70'>
									{
										"streaks = [{ days: ['2026-11-24'] }, { days: ['2026-12-02', '2026-12-03'] } ]"
									}
								</div>
							</div>
							<br />
							So streaks is an array containing the streak objects. Each one of
							them contains a single property called `days`, that property
							contains and array of strings, which are the days of the streak.
							After having that setup, it would be easy to find the longest
							streak, by looping through the array and checking the length of
							`days` inside each streak object.
						</p>
					</div>

					<div className='mb-7 flex flex-col items-center gap-2'>
						<img src={screenShot4} alt='' />
						<p className='text-white/30 text-xs'>
							Some doodles I made to figure out the right data structure.
						</p>
					</div>

					<div>
						<h3 className='mb-6 font-medium text-2xl text-highlight'>
							First Try
						</h3>
						<p className='text-[16px] leading-6.5 tracking-[0.02em]'>
							My first version of the function that would generate the streak
							data was this one(this is the implementation for
							`amount-trackers`, although it's pretty similar to
							checkbox-trackers):
							<br />
							<br />
							<pre className='text-white/60'>
								<code>{firstTryCode}</code>
							</pre>
							<br />
							<br />
							In short, `totalEntries` is a variable containing an array with
							all days that have an amount greater than 0, then I loop through
							it to define the streaks. On the first iteration `streaks` is
							empty, therefore the first condition fires, which adds the first
							streak object to `streaks`. On the second iteration, `streaks` now
							has a value, therefore the second condition fires. There we map
							`streaks`, and for each item, we map the property `days`.
							<br />
							<br />
							The second conditions is an interesting one. Since streaks are
							made of a sequential logic, in this case calendar dates, we define
							if a certain `dayWithAmount` is part of some streak by comparing
							with each streak day, checking if it's 1 day
							before(isBeforeTheDay) or 1 day after(isAfterTheDay) the day
							streak day we are comparing it to. The days inside the streaks
							were stored as string dates in the format 'YYYY-MM-DD', that way
							we can use `dayjs` to find out. Then there's the last condition,
							and that's where I found a complication in this solution.
							<br />
							<br />
							Logically I thought "If the day is not -1d or +1d of any day in
							the streak, we create a new one". So I added the third condition,
							spreading the previous items of streaks, and adding the `streak`
							object. The complication was that when I took a look at my
							browser's console, I saw that there was 3 streak objects being
							logged.
							<br />
							<br />
							<div className='mb-7 flex flex-col items-center gap-2'>
								<img src={screenShot1} alt='' />
								<p className='text-white/30 text-xs'>
									On the right side you can see the logged `totalEntries` and
									the final `streaks` generated by the function
								</p>
							</div>
						</p>

						<p>
							My tracker had 3 days with a valid amount(totalEntries):
							<ul className='flex flex-col gap-1 pt-2'>
								<li>• 2026-11-24</li>
								<li>• 2026-12-01</li>
								<li>• 2026-12-02</li>
							</ul>
						</p>
						<br />
						<br />

						<p>
							{`
              But it should have generated 2 streaks instead of 3. '2026-12-01' and '2026-12-02' are sequential. No matter the order of comparison:               `}
							<ul className='flex flex-col gap-1.5 pt-2'>
								<li>&nbsp; • {` "12-01" == "12-02" - 1d`} </li>
								<li>&nbsp; • {`"12-02" == "12-01" + 1d`}</li>
							</ul>
						</p>
						<br />
						<br />

						<p>
							I couldn't find the reason why it was behaving that way. It was
							not until the second day analyzing the problem that I realized
							what was wrong. And it clicked to me when I decided to use the
							following log:
							<br />
							<br />
						</p>

						<p className='relative w-full text-white/60'>
							<code className='absolute whitespace-nowrap text-[15px]'>
								{consoleCode}
							</code>
						</p>
						<br />
						<br />

						<p>Then it was all clear.</p>
						<br />
						<br />

						<div className='mb-7 flex flex-col items-center gap-2'>
							<img src={screenShot2} alt='' />
							<p className='text-white/30 text-xs'>
								Logs when creating a new streak. Showing a streak being created
								even when the day matches some streak that already exists On the
								right side you can see the logged `totalEntries` and the final
								`streaks` generated by the function
							</p>
						</div>

						<p>
							<div className=''>The logs were showing:</div>
							<ul className='relative mt-3 flex h-12.5 flex-col gap-1'>
								<li className='absolute top-0 whitespace-nowrap'>
									"creating a new streak object for: 2026-12-01 because it's not
									-1d(before) or +1d(after): 2026-11-24"
								</li>
								<li className='absolute bottom-0 whitespace-nowrap'>
									"creating a new streak object for: 2026-12-02 because it's not
									-1d(before) or +1d(after): 2026-11-24"
								</li>
							</ul>
						</p>
						<br />
						<p>
							So what was happening was the following: "2026-11-24" was the
							first date added, creating the first streak. Then it compared it
							to "2026-12-01", and since it's not sequential by one, it creates
							another streak, so at that point we had 2 streaks. Finally, it
							then compared "2026-12-02" to "2026-11-24", and since it's also
							not sequential, creating the third streak. We can see the
							comparison in the last log above.
						</p>

						<p>
							Despise of some streak having a day thata is sequential by
							one(+1d/-1d), it wouldn't have time until it finds that, so it
							creates another streak on the first value not-matched. I would
							have to wait until it verifies all days in all streaks, and only
							then, if nothing found, create a new streak.
						</p>

						<br />
						<br />

						<h3 className='mb-6 font-medium text-2xl text-highlight'>
							Second Try
						</h3>
						<p>
							This is the second version of the function to generate streaks
						</p>
						<br />
						<br />

						<pre className='text-white/60'>
							<code>{secondTryCode}</code>
						</pre>
						<br />
						<br />

						<p>
							I added the variable `isInsideAnyStreak` and assigne `false` to
							it; if during the loop it finds some matching day, it becomes
							`true`, adding `dayWithAmount` to the specific streak. In case
							it's still `false` by the time it finishes the looping, it creates
							another streak(then and only then).
						</p>
						<br />

						<p>
							You see, my mistake on the first strategy was adding the guard for
							not-matching days inside the `individual streak` mapping, because
							then on the first streak it doesn't find a matching day, it
							creates another streak object right away. Now inside the `streaks`
							mapping, we can loop thoughout all of them and check our mutable
							variable `isInsideAnyStreak` by the end to determine if we should
							create a new one.
						</p>
						<br />
						<p>The result:</p>
						<br />
						<div className='mb-7 flex flex-col items-center gap-2'>
							<img src={screenShot3} alt='' />
							<p className='text-white/30 text-xs'>
								Logs showing the right result now, which is only two streaks,
								one for "2026-11-24" and another for "2026-12-01 • 2026-12-02".
							</p>
						</div>

						<br />
						<p>
							Finally, after generating all the streaks, finding the longest
							streak is simple:
						</p>

						<pre className='text-white/60'>
							<code>{findingLongestStreakCodeSnippet}</code>
						</pre>
						<br />
						<p>
							Loop though `streaks`, store the longest in `longest`(mutable
							variable), and if the streak's length is greater than the current
							value of `longest`, assigned the new value to it
						</p>

						<br />
						<p>
							It was pretty cool creating this strategy to get the longest
							streak. After creation, strategies may look simpler and
							obvious(hindsight bias), but certainly getting to the final
							conclusion for the first time is not as straightforward; but
							that's where the fun is. (⌐■_■).
						</p>
					</div>

					<div className='mt-10'>
						<span>
							― Magalhães, Felipe
							<strong className='mt-1 ml-2 font-medium text-white/30 text-xs'>
								{' '}
								Last update Dec 5, 2026
							</strong>
						</span>
					</div>

					<div className='flex items-center gap-1'>
						<Icon
							icon='material-symbols:keyboard-arrow-right'
							className='size-5'
						/>
						<button
							onClick={() => navigate('/articles')}
							type='button'
							className='cursor-pointer border-white/10 border-b-2 px-1 transition duration-300 hover:border-highlight hover:text-highlight'
						>
							cd <strong className='tracking-[0.15em]'>..</strong>
						</button>
					</div>
				</div>
				<div />
				<div />
			</main>
		</div>
	);
};
