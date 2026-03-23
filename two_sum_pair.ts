/*Given an array arr[] of n integers and a target value, check if there exists a pair whose sum equals the target.
  This is a variation of the 2 - Sum problem.
*/

function twoSumPair(arr: number[], target: number): boolean {
  const seen = new Set<number>();

  for (const num of arr) {
    if (seen.has(target - num)) {
      return true;
    }
    seen.add(num);
  }

  return false;
}

// explanation:
// This function uses a Set to keep track of seen numbers.
// For each number, it checks if the complement (target - num) has been seen before.
// If so, a pair summing to the target is found.
