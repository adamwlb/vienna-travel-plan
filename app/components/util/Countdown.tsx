export default function Countdown({ date }: { date: Date }) {
  return (
    <h2 className="mx-auto max-w-xs text-center text-3xl font-semibold leading-10 tracking-tight text-amber-700 dark:text-amber-400">
      {getCountdownString(date)}
    </h2>
  );
}

const getCountdownString = (date: Date): string => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const targetDay = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );
  const diffDays = Math.round(
    (targetDay.getTime() - today.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (diffDays > 1) {
    return `${diffDays} days to go!`;
  }
  if (diffDays === 1) {
    return `1 day to go!`;
  }
  if (diffDays === 0) {
    return "The trip starts today!";
  }
  return "";
};
