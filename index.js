console.log("test your logic"); 

// let number = 7; 
//  if(number % 2 == 0){
//   console.log("even");
//  } 
//  else {
//   console.log("odd");
// } 

// let age = 16; 

//  if(age >= 18){

//   console.log("you can vote");
//  } 
//  else {
//   console.log("you can not vote");
// }    

// let num = 0;

// if(num > 0) {
//   console.log("Positive");
// } 
// else if(num < 0) {
//   console.log("negative");
// }   

// else {
//   console.log("zero");
// }  
  
    
//   let num1 = 22; 
//   let num2 = 20; 

//  if(num1 == num2){
//   console.log("Both numbers are equal");
//  } 
//  else if(num1 > num2)  {
//         console.log(`firstNum is greater`);
//  }  

//  else {
//   console.log(`secondNum  is greater`);
//  }  
   

//   let age = 0;
//   if(age < 13){
//     console.log("child");
//   } 
//   else if(age >= 13 && age <= 19){
//     console.log("teenage");
//   } 
//   else {
//     console.log("Adult");
//   }

//   let num3 = 45; 
//   if(num3 % 3 == 0 && num3 % 5 == 0){
//         console.log("this num3 is divided by 3 and 5");
//   } 
//   else {
//     console.log("not divided");
//   }
   
//   let password = "pro12345";
//   if(password.length >= 8){
//     console.log("strong");
//   }
//   else {
//     console.log("weak");
//   }
   

//   let n1  = 67;
//   if(n1 >= 1 && n1 <= 100){
//     console.log("it's true");
//   } 
//   else {
//     console.log("it's false");
//   } 

  // let lights  = prompt("enter light").toLowerCase().trim();

  // if(lights === "red"){
  //   console.log("stop");
  // } 
  // else if (lights === "yellow"){
  //   console.log("get ready");
  // } 

  // else if(lights === "green") {
  //       console.log("go");
  // }
  // else {
  //   console.log("Invalid light");
  // }  
            
//   let character = prompt("enter any character"); 

//   if(character.length !== 1){
//     console.log("plz enter only one character");
//   }
//  else if(character === character.toUpperCase() && character !== character.toLowerCase()){
//     console.log("this is uppercase character");
//   } 
//   else if(character === character.toLowerCase() && character !== character.toUpperCase()) {
//     console.log("this is lowercase character");
//   }
//   else {
//     console.log("not an alphabet");
//   }


  // Check if a number is positive or negative.  
  
  //  let num = Number(prompt("enter a number"));
  // if(isNaN(num)){
  //   console.log("plz enter a valid number");
  // }  

  // else if(num > 0){
  //   console.log("Positive number");
  // } 
  // else if(num < 0) {
  //   console.log("Negative number");
  // }

  // else {
  //   console.log("zero");
  // }  

// Check if a number is even or odd. 

  //  let num = Number(prompt("enter a number"));
        
  //  if(isNaN(num)) {
  //   console.log("plz enter a valid number");
  //  }
  // else if(num % 2 == 0){
  //   console.log("even number");
  //  }
  //  else {
  //   console.log("odd number");
  //  } 


  // Check if age is eligible to vote (18+). 
           
  // let userAge = Number(prompt("enter your age:"));

  // if(isNaN(userAge)){
  //   console.log("plz enter a valid number");
  // } 
  // else if(userAge >= 18){
  //   console.log("you can vote");
  // }
  // else {
  //   console.log("you can't vote");
  //      }

  // Check if a password length is strong (8+ characters).
  
//   let userPassword = prompt("plz enter your password").trim(); 
 
//   if(userPassword === "null"){
//     console.log("User cancelled input");
//   } 

//    else if(!userPassword){ 
// console.log("plz enter a password");
//      }
//  else if(userPassword.length >= 8){
//     console.log("password is strong");
//   }
//   else {
//     console.log("password is weak");
//   } 

// Check if a number is divisible by 3. 

//   let number = Number(prompt("plz a number:")); 
//   if(isNaN(number)){
//     console.log("plz enter a valid number");
//   }
//  else if(number % 3 == 0) {
//     console.log("this number is divisible");
// } 
// else {
//   console.log("not divisible");
// }


// Check if a number is divisible by 5. 
  
//  let userInput = prompt("plz enter a number:"); 

//  if(userInput.trim() === "" ||  isNaN(userInput)){
//   console.log("plz enter a valid number"); 
//  } 

//    else {
 
//     let number = Number(userInput);

//     if(number % 5 == 0 ) {
          
//       console.log("this number is divisible");
//           } 

//           else {
//             console.log("not divisible");
//           }

//    }


  //  Check if temperature is hot, cold, or normal
  // let temp = prompt("enter a number"); 

  // if(temp.trim() === "" || isNaN(temp)){
  //  console.log("plz enter a  valid number");
  //    } 


  //    else { 

  //     let temperature = Number(temp); 

  //     if(temperature < 15) {
  //       console.log("it's cold weather");
  //     } 

  //     else if(temperature >= 15 && temperature  <= 30){
  //       console.log("it's normal weather");
  //     } 

  //     else {
  //       console.log("it's Hot weather ");
  //     }

  //    } 

  // Check if a student passed (marks ≥ 40).


  //  let marks = prompt("enter yours marks"); 

  // if(marks.trim() === "" || isNaN(marks)){
  //  console.log("plz enter a  valid number");
  //    } 

  //   else { 

  //     let mark = Number(marks); 

  //     if(mark < 0) {
  //       console.log("marks can't be negative");
  //     } 
  //        else if(mark >= 40){
  //         console.log("you passed");
  //        }
  //     else {
  //       console.log("you failed. you should hard work more");
  //     }

  //    } 

  // let year = prompt("enter a year");

  // if(year.trim() === "" || isNaN(year)){
  //   console.log("plz enter a valid year");
  // } 

  // else {

  //   let years = Number(year);

  //   if(years % 4 === 0 && years % 100 !== 0 ||   years % 400 === 0){
  //     console.log("Leap year");
  //   } 
  //   else {
  //     console.log("not a leap year"); 
  //   }
  // }



  //  for logic building   
 let rounds = 3;  
 let userScore = 0; 
 let computerScore = 0;

  for(let i = 1; i <= rounds; i++){
let computerRandom = Math.floor(Math.random()* 6) + 1;

  let userGuess = Number(prompt("plz enter a number btw 1-6"));   

 if(isNaN(userGuess) || userGuess < 1 || userGuess > 6){
  console.log("Invalid input! Enter number between 1-6"); 
  continue;
 }

   else{
  if(computerRandom === userGuess){  
    console.log("You win");
      userScore++;
       
  }  
      
   else { 
    console.log("you lose");
    computerScore++;
  
   }
}
  }
  
  if(userScore > computerScore){
    console.log("userWins:", userScore)
    ;
  }
  else if(computerScore > userScore){
    console.log("computerWin:", computerScore);
  }

  else {
    console.log("it's ties");
  }

  console.log("Rounds:", rounds);
  console.log("userScore:", userScore);
  console.log("computerScore:", computerScore);