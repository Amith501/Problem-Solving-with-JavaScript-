function vote(age){
if(age<0){
    console.log("invalid input")
} else if (age <18){
    console.log(" ur not eligible to vote")
} else if(age>18){
    console.log("you are eligible to vote")
}
}

vote(20)