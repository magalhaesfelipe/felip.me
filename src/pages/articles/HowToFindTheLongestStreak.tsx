import { Icon } from '@iconify/react';
import { useNavigate } from 'react-router-dom';

export const HowToFindTheLongestStreak = () => {
	const navigate = useNavigate();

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
            dayjs(dayWithAmount).subtract(1, 'day'),
            'day',
          );
          const isAfterTheDay = dayjs(sd).isSame(
            dayjs(dayWithAmount).add(1, 'day'),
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
// Keep track if the dayWithAmount wasn't +1d or -1d of any day inside any streak.
// If that's the case, create a new streak. It's not just because it wasn't +1d or -1d in a specific streak like the first, that it needs to create a new streak object.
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
// // Finally if the day is not one day before or after all the days inside some streak, create a new streak with that day
// streaks = [...streaks, { days: [dayWithAmount] }];
// }
});

// If it's the last iteration and it still didn't find a day that dayWithAmount is +1d or -1d, then create a new streak.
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
							<div>
								<img src='' alt='' />
							</div>
							My tracker had 3 days with amount(totalEntries): - '2026-11-24' -
							'2026-12-01' - '2026-12-02'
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
