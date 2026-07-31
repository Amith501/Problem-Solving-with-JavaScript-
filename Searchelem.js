//namsdsa write a function that searches for an element in an array and return the index if element is not present return -1

function searchElement(arr, x) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] == x) {
      return i;
    }
  }
  return -1;
}
let arr = [4, 2, 0, 10, 8, 30];

let result= searchElement(arr,10);
console.log(result)




