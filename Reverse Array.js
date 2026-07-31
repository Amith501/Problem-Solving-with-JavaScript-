function Reversearr(arr){
    let leftindex=0;
    let righindex= Array.length-1;
    while (leftindex < rightindex){
        const temp= arr[leftindex];
        arr[leftindex]= arr[rightindex];
        arr[righindex]= temp;
        letf++;
        right--;

    }
    return arr
}

console.log(Reversearr([5,4,3,2,1,0]))