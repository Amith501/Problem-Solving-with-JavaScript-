function reverseString(str){
    if(str===""){
        return ""
    } else {
    return reverseString(str.substr(0)+ str.charAt(1))
}
}


function stringRev(str){
    return str.split("").reverse().join("")
}