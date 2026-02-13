// function problems
// P1: Check Even or Odd Write a function checkEvenOdd(num) that prints:
// "Even" if the number is even
// "Odd" if the number is odd

// const checkEvenOdd=(num)=> num%2===0?"even":"odd"
// let number=prompt("enter a number")
// console.log(checkEvenOdd(number));

// P2: Calculate Square 
// Create a function square(n) that returns the square of a number.

// function findSquare(num){
//     // square=num*num;
//     return num*num;
// }
// console.log(findSquare(10))

// P3: Print Table of a Number
//  Create a function printTable(n) that prints the multiplication table of the number up to 10. 

// const printTable=(n)=>{
//     let table="";
//     for(let i=1;i<=10;i++){
//         table += `${n} * ${i} = ${n*i}\n` ;
//     }
//     return table;
// }
// console.log(printTable(6))
// P4: Find the Maximum of Two NumbersCreate a function findMax(a, b) that returns the larger of two numbers.
// ---------------------------------------------------

// const findMax=(a,b)=> a>b?`${a} is greater than ${b}`:b>a?`${b} is greater than ${a}`:`a is equal to b`
// console.log(findMax(1000,3));

// P5: Check if Number is Positive, Negative, or ZeroWrite a function checkNumber(num) that logs
// "Positive" if the number is greater than 0
// "Negative" if less than 0
// "Zero" if equal to 0

// const checkNumber=function(n){
//     return n>0?"positive":n<0?"negative":"zero"
// }
// console.log(checkNumber(0))



// ----------------------------------------

// function checkEvenOdd(num){
//     if(num%2===0){
//         return "even"
//     }
//     else{
//         return "odd"
//     }
// }
// console.log(checkEvenOdd(9))


let num1=Number(prompt("enter num1"))
let num2=Number(prompt("enter num2"))
let operator=prompt("enter a operator")

// const calculator=(num1,num2,operator)=> operator==='+'?num1+num2:operator==='-'?num1-num2:operator==='*'?num1*num2:num1/num2;
function calculator(num1,num2,operator){
    if(operator=='+'){
        return num1+num2;
    }
    else if(operator=='-'){
        return num1-num2;
    }
    else if(operator=='*'){
        return  num1*num2;
    }
    else{
        return num1/num2;
    }
    

}
console.log(calculator(num1,num2,operator));



