export const consoleCode =
	"console.log(`creating a new streak object for: ${dayWithAmount} because it's not -1d(before) or +1d(after): ${sd}`);";

export const firstTryCode = `function calculateStreakInfo() {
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

export const secondTryCode = `function calculateStreakInfo() {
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

export const findingLongestStreakCodeSnippet = `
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
