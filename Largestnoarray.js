function LargestArray(arr){
    let largest= -1
for(let i=0;i<arr.length;i++){
    if(arr[i] >largest){
largest= arr[i]
    }
} return largest;
}


let arr= [5,0,7,10,17,8,1]