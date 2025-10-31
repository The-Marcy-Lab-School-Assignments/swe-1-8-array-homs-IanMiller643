// find
const getUserById = (arr, num) => {
  return arr.find((user) => {
    return user.id === num;
  });
};
// findIndex
const getIndexOfApple = (arr) => {
  return arr.findIndex((fruit) => {
    return fruit.name === "apple";
  });
};

// reduce
const getSquaredTotal = (arr) => {
  return arr.reduce((acc, current) => {
    acc += current * current;
    console.log(current, acc)
    return acc;
  }, 0);
};
// every
const hasOnlyEvenNumbers = (arr) => {
  if (arr.length > 0) {
    return arr.every((num) => {
      return num % 2 === 0;
    });
  } else {
    return false;
  }
};
// some
const anyGreaterThan10 = (arr) => {
  return arr.some((num) => num > 10);
};

// Use your judgement to decide which array method to use!
const roundAll = (arr) => {
  return arr.map((num) => Math.round(num));
};

const onlyStrings = (arr) => {
  return arr.filter((element) => typeof element === 'string');
};

const stringsToLength = (arr) => {
  return arr.map((str) => str = str.length);
};

const totalGreaterThanGiven = (arr, num) => {
  const reduced = arr.reduce((acc, curr) => acc + curr, 0);
  if (reduced > num) {
    return true;
  } else {
    return false;
  }
};

const numberOfLongWords = (arr) => {
  if (arr.length > 0) {
    return arr.filter((str) => str.length > 4).length;
  } else {
    return 0;
  }
};

const numberOfCharacters = (str) => {
  const freq = {};
  let chars = str.split('');
  chars.forEach((char) => {
    if (freq[char]) {
      freq[char]++;
    } else {
      freq[char] = 1;
    }
  });
  return freq;
};

const removeJerkFromCompany = (arr) => {
  arr.forEach((person) => {
    if (person.personality === "jerk") {
      arr.splice(arr.indexOf(person), 1);
    }
  });
};

const chosenCoordinates = (arr, num) => {
  return arr.find((coordinate) => {
    let reduced = coordinate.reduce((acc, curr) => acc + curr, 0);

    return reduced === num;
  });
};
// Sorting Functions
const sortWords = (arr) => {
  return arr.toSorted();
};

const sortNumbers = (arr) => {
  return arr.toSorted((a, b) => a - b);
};

const sortNumbersBetter = (arr, isDescending) => {
  if (isDescending) {
    return arr.toSorted((a, b) => b - a);
  } else {
    return arr.toSorted((a, b) => a - b);
  }
};

const sortUsersByOrder = (arr) => {
  return arr.toSorted((a, b) => a.order - b.order);
};

const sortUsersByName = (arr) => {
  return arr.toSorted((a, b) => {
    if (b.name > a.name) {
      return -1;
    } else if (b.name < a.name) {
      return 1;
    } else {
      return 0;
    }
  });
};
console.log(sortUsersByName([
  { name: 'Alice', order: 1 },
  { name: 'Charlie', order: 2 },
  { name: 'Bob', order: 3 },
  { name: 'Debbie', order: 4 }
]));
module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
