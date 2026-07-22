// namdsa write a function that returns no of negative elements in an array


function Negativeelem(arr){
let count=0;
for(let i=0;i<arr.length;i++){
    if(arr[i]<0){
count++
    }
} return count;
}





let arr=[2,-9,17,0,1,-10,-4,8]
let result= Negativeelem(arr)
console.log(result)