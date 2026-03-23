function longestCommonPrefix(strs: string[]): string {
  if (strs.length === 0) return "";

  let prefix = strs[0];

  for (let i = 1; i < strs.length; i++) {
    while (strs[i].indexOf(prefix) !== 0) {
      prefix = prefix.slice(0, -1);
      if (prefix === "") return "";
    }
  }

  return prefix;
}

// explanation:
// The function uses a prefix string that starts as the first string in the array.
// It then iterates through the remaining strings, checking if the prefix is a prefix of the current string.
// If not, it removes the last character from the prefix and continues checking.
// This process continues until a prefix is found that matches all strings or the prefix becomes empty.
