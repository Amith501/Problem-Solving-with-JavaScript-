// a[i]     first largest          second largest
// 0         -infinity              -infinity
//    1         4                     -infinity
//    2           9                     4 (new firstlargest means older largest goes to second)
//     3        no                    no
//     4        no                     no
//     5       no                      8
//     6        no                     no
//     7       no                     no 


// check the edge cases
// no should not be negative
//array no should not be empty
// should not have dubplicate numbers

function SecondLArgest(arr){
    if(arr.length<2){
        return null
    }
    let firstlargest= -Infinity
    let secondlargest= -Infinity
    for(let i=0; i<arr.length;i++){
        if(arr[i]>firstlargest){
            secondlargest= firstlargest
            firstlargest= arr[i]
        } else if (arr[i]>secondlargest && arr[i]!=firstlargest){
            secondlargest= arr[i]
        }
    } return secondlargest
}


         
let arr= [4,9,0,2,8,7,1]

let res= SecondLArgest(arr)
console.log(res)