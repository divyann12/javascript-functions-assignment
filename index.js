//Greet User

function greetUser(name, course){
    console.log(`Welcome ${name} to the ${course} course`);
}
greetUser("Asha","javascript");

//Get sum of 2 no.s which takes 2 parameters a,b and return sum a and b
function getSumOfTwoNumbers(a, b){
    let sum = a+b; 
    return sum;
}
console.log(getSumOfTwoNumbers(10, 20));

//Task 3: Voting eligibity
function checkVotingEligibility(age){
    let eligibilty = "Eligible to vote";
    let Negligibilty = "Not Eligible to vote";
    if(age>=18){
        return eligibilty;
    }
    else{
        return Negligibilty;
    }
}
console.log(checkVotingEligibility(1));
console.log(checkVotingEligibility(21));

//Task 4: Even Or Odd
function checkEvenOrOdd(n){
    let even = "Even";
    let odd = "Odd";
    if(n%2 === 0){
        return even;
    }
    else{
        return odd;
    }
}
console.log(checkEvenOrOdd(6));
console.log(checkEvenOrOdd(9));

//Task 5: Positive, Negative or Zero
function checkNumber(num){
    let negative = "Number is Negative";
    let positive = "Number is Positive";
    let zero = "Number is Zero";
    if(num<0){
        return negative;
    }
    else if(num == 0){
        return zero;
    }
    else{
        return positive;
    }
}
console.log(checkNumber(0))
console.log(checkNumber(-6))
console.log(checkNumber(12))

//Task 6: Find the Larger Number
function findLargest(num1, num2){
    if(num1>num2){
        return num1;
    }
    else if(num2>num1){
        return num2;
    }
    else{
        console.log("Both Numbers aree equal");
    }
}
console.log("The largest number is :", findLargest(7, 57));

//Task 7: Print Grades
function printGrade(grade){
if(grade>100 || grade<0) {
    console.log("Invalid Score");
}
    else if(grade >= 90){
    console.log("A+");
}
else if(grade >= 75){
    console.log("A");
}
else if(grade >= 74){
    console.log("B");
}
else if(grade >=40){
    console.log("Pass");
    
}
else if(grade < 40){
    console.log("F");
}
else if(grade>100 || grade<0) {
    console.log("Invalid Score");
}
}
printGrade(10);
printGrade(100);
printGrade(69);
printGrade(89);
printGrade(101);

//Task 8
console.log(5 == "5") // Value is same
console.log(5 === "5") // data type is not same while value is same
console.log(false == 0) // false in binary means 0 and is qual to the 0 So, true
console.log(false === 0) // data type is not Same
console.log(10 === 10) // data type and value both are same

//Task 9
function login(username, password) {
    if (username === "admin" && password === "1234") {
        return "Login successful";
    } else {
        return "Invalid credentials";
    }
}
console.log(login("admin", "1234"));  
console.log(login("admin", 1234));    
console.log(login("wrongUser", "1234")); 

//Main Challenge: Student Result Function
function getStudentResult(name, marks, attendence){
    if(attendence >=75 && marks >=40 ){
        return `${name} passed the course`;
    }
    else{
        return name,`${name} did not passed the course`;
    }
}
console.log(getStudentResult("Rishi", 60, 75));


// //Use of Fstring
// function additionOfTwo(){
//     let a=10;
//     let b=10;
//     console.log(`the sum of ${a} and ${b} is ${a+b}`);
// }
// additionOfTwo();

// //Print Details with batticks (F strings)
// function printDetails(name, city, pincode){
//     console.log(`My Name is ${name} and I am From ${city} my pincode is ${pincode}`);
// }
// printDetails("Ravi" ,"jammu", 180004);

