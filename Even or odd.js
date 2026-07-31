//odd
let arr=[10,5,7,0,8,2,30];
for(let i=0;i<arr.length;i++){
    if(arr[i]%2==0){
        console.log(arr[i])
    }
}
//even
let arr=[10,5,7,0,8,2,30];
for(let i=0;i<arr.length;i++){
    if(arr[i]%2==1){
        console.log(arr[i])
    }
}


function evenorodd(num){
    let rem= num %2;
    if(rem ==0){
        console.log("even ")
    } else{
        console.log("odd")
    }
}
evenorodd(num)


let x=34;
if(x % 2 ==0){
console.log("even")
}else{
    console.log("odd")
}