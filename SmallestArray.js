function smallestArray(arr) {
  // let largest= -1

  let smallest = arr[1];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < smallest) {
      smallest = arr[i];
    }
  }
  return smallest;
}

let arr = [5, 7, 10, 17, 8, 1];
let res = smallestArray(arr);
console.log(res);
