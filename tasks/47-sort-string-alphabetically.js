const stringArray = ["banana", "orange", "apple", "pear"];

const sortAlphabetically = arr => arr.toSorted((a, b) => a.localeCompare(b));

console.log(sortAlphabetically(stringArray));
