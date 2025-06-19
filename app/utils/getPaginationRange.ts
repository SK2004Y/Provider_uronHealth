export const getPaginationRange = (
  current: number,
  total: number
): (number | string)[] => {
  const range: (number | string)[] = [];

  if (total <= 6) {
    for (let i = 1; i <= total; i++) range.push(i);
  } else {
    if (current <= 3) {
      range.push(1, 2, 3, 4, "...", total);
    } else if (current >= total - 2) {
      range.push(1, "...", total - 3, total - 2, total - 1, total);
    } else {
      range.push(1, "...", current - 1, current, current + 1, "...", total);
    }
  }

  return range;
};
