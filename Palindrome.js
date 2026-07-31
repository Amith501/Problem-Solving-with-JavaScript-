
function palindrome(str){
    let rev="";
    for(let i=str.length-1;i=0; i--){
        rev+= str[i]
    }if(rev==str){
        return true
    }else{
        return false
    }
}

let str1 = "racecar";
let str2 = "nitin";

console.log(isPalindrome(str1));
console.log(isPalindrome(str2));