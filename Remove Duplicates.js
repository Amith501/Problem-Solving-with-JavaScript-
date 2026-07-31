function duplicate(arr) {
  return [...new Set(arr)];
}
console.log(duplicate([2, 3, 4, 5, 2, 7, 8]));

//using filter

function removeduplicate(arr) {
  return arr.filter((index, item) => arr.indexof(item) === index);
}

console.log(removeduplicate([2, 5, 7, 8, 4, 2]));

//using loop without set

function removedup(arr) {
  let result = [];
  for (const num of arr) {
    if (!result.includes(num)) {
      result.push(num);
    }
  }
  return result;
}

console.log(removedup([6, 5, 4, 3, 7, 8, 4]));
