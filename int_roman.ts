function intToRoman(int: number): string {
  const romanNumerals: [number, string][] = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];

  let result = "";
  for (const [value, numeral] of romanNumerals) {
    while (int >= value) {
      result += numeral;
      int -= value;
    }
  }
  return result;
}

// explanation: the code above converts an integer to a Roman numeral by iterating through a list of value-numeral pairs and appending the appropriate numeral to the result string for each value that is greater than or equal to the current integer.

function romanToInt(roman: string): number {
  const romanNumerals: [string, number][] = [
    ["M", 1000],
    ["CM", 900],
    ["D", 500],
    ["CD", 400],
    ["C", 100],
    ["XC", 90],
    ["L", 50],
    ["XL", 40],
    ["X", 10],
    ["IX", 9],
    ["V", 5],
    ["IV", 4],
    ["I", 1],
  ];

  let result = 0;
  let i = 0;
  while (i < roman.length) {
    if (
      i + 1 < roman.length &&
      romanNumerals.some(([key]) => key === roman.substring(i, i + 2))
    ) {
      result += romanNumerals.find(
        ([key]) => key === roman.substring(i, i + 2),
      )![1];
      i += 2;
    } else {
      result += romanNumerals.find(([key]) => key === roman[i])![1];
      i += 1;
    }
  }
  return result;
}

// explanation: the code above converts a Roman numeral to an integer by iterating through a list of value-numeral pairs and adding the appropriate value to the result for each numeral that is found in the input string. If a two-character numeral is found, it is used instead of the single-character numeral.
