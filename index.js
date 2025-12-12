// Print numbers from 1 to num
// let num = 6;
// for (let i = 1; i <= num; i++) {
//   console.log("numbers are", i);
// }

// Print numbers using user input
// let promp = Number(prompt("Enter a number to print"));
// for (let j = 1; j <= promp; j++) {
//   console.log(j);
// }
// const printnumber = () => {
//   const inp = Number(document.getElementById("input").value);
//   const output = document.getElementById("output");
//   output.innerHTML = "";
//   for (let k = 1; k <= inp; k++) {
//     let p = document.createElement("p");
//     p.textContent = "p:" + k;
//     output.appendChild(p);
//   }
// };
//2. print number from 1 to N without changing the loop condition

// let Num = 20;

// for (let a = 0; a <= Num; a--) {
//   console.log(Num - a + 1);
// }

//3. print all even numbers from 1 to n

let num3 = 30;
for (let e = 0; e <= num3; num++) {
  if (e % 2 == 0) {
    console.log(e);
  }
}

//4. print sum of n  natural numbers

// brute force it takes time to solve
// let num4=
console.time();
let sum = 0;
for (let b = 0; b <= num4; b++) {
  sum += b;
}
console.timeEnd();

let num4 = 1000000000;
let sum2 = num4(num4 * (num4 + 1)) / 2;
console.log(sum2);
l;
///5 factorial of n numbers