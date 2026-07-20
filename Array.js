// sum of given numbers in array

const array= [20,44,33,12,69]
let sum= 0

for(let i=0; i<array.length;i++){
    sum+= array[i]
  
}
  console.log(sum)

array.forEach(x=>{
    sum+= x
})
  console.log(sum)

for(let num of array){
sum+= num
}

console.log(sum)



//2. create a function that returns last element of an array 
 

const arr= [430,56,46,345,55345,]
 function Lastelement(last){
return last[last.length()-1]
 }


 const lastElememt= Lastelement(arr)
 console.log(lastElememt)

 // find the combination of 2 arrays

 const arr1= [34,45,64,64,664,7436,32]
 const arr2= [45,23,56,88,422,57]

 const result= arr1.concat(arr2)
 // 2 method

  const combinationmethod= [...arr1,...arr2]

  // Generate a random number between 0 to 18

const Randomnum= Math.floor(Math.random()*19)


// create a function that takes string and number and returns string 




//write a function that takes 2 no as a input and print their sum

function sum(a,b){
  let sum= a+b
  console.log(sum,"the value of a and b")
}
sum(4,6)