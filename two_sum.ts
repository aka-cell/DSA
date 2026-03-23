function twoSum(nums: number[], target: number): number[] {
  const numMap: Map<number, number> = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (numMap.has(complement)) {
      return [numMap.get(complement)!, i];
    }
    numMap.set(nums[i], i);
  }
  return [];
}

// explanation: This is a two-pass hash table solution. We first iterate through the array and store each number and its index in a hash table. Then we iterate through the array again and check if the complement (target - current number) exists in the hash table. If it does, we return the indices of the two numbers. The time complexity is O(n) and the space complexity is O(n).

// brute force
function twoSumBruteForce(nums: number[], target: number): number[] {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
  return [];
}

// explanation: This is a brute force solution. We iterate through the array and check every pair of numbers to see if they add up to the target. The time complexity is O(n^2) and the space complexity is O(1).
