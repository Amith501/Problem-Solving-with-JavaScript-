function LargestArray(arr){
    // let largest= -1
    let largest= -infinity 
    or
    let largest= arr[0]
for(let i=0;i<arr.length;i++){
    if(arr[i] >largest){
largest= arr[i]
    }
} return largest;
}


let arr= [5,0,7,10,17,8,1]
let res= LargestArray(arr)
console.log(res)

// //largest     i         a[i]
//      -1          0          5   yes greater than -1
//       5        1          0      no
//        7       2            7     yes
//        10       3          10      yes
//        17       4          17     yes
//               5            8       no
//                6          1        no



// find smallest mo in an array

