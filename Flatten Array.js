const arr = [1, [2, [3, 4]], 5];


function flatternarray(arr){
    return arr.value(
(acc,curr)=>{
acc.concat(Array.isArray(curr)? flatternarray(curr):curr),[]
}

    )
}




function Flatarray(arr){
    return arr.reduce((acc,val)=>{
        Array.isArray(val)? acc.concat(flatternarray(val)): acc.concat(val),[]
    })
}