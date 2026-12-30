//SECTION 1
//Question.1
for (let i = 1; i <= 50; i++)
     {
    if (i % 3 === 0 && i % 5 === 0)
    {
        console.log("FizzBuzz");
    }
     else if (i % 3 === 0)
    {
        console.log("Fizz");
    } 
    else if (i % 5 === 0)
    {
        console.log("Buzz");
    }
     else
    {
        console.log(i);
    }
}

//2.Question
let num1= 12
let num2= 18
for(let i = 1;i <= num1 && i <= num2;i++ )
{
if(num1 % i === 0 && num2 % i ===0)
{
    GCD =i;
}
}
console.log("The GCD of num1 and num2 is:" +GCD )
//output:The GCD of num1 and num2 is:6

//3.Question
let sum= 0;
for( i = 1; i < 50; i++)
{
    if((i % 3 === 0)||(i % 5 === 0))
 {
        sum += i;
 }
}
console.log("The sum of all multiples of 3 or 5 below 50 is:" +sum )
//output:The sum of all multiples of 3 or 5 below 50 is:543

//4.Question
//Pattern 1
for(let i=1 ; i<=5; i++)
{
    console.log("*".repeat(6-i))
}
// output:
// *****
// ****
// ***
// **
// *         

//Pattern 2
let num = 1;
for (let i = 1; i <= 5; i++)
{
let star = ''
for (let j = 1; j <= i; j++)
 {
  star += num+ ' ';
  num++;
 }
  console.log(star);
}
output:
// 1 
// 2  3 
// 4  5  6 
// 7  8  9  10 
// 11 12 13 14 15   

//Pattern 3
if(true)
{
let n = 1;
  for (let i = 5; i >= 1; i--) 
 {
     let star = "";
 for (let j = 1; j <= i; j++)
 { 
         star += n + " ";
         n++;
 } 
 console.log(star);
 }
}
//output:
// 1  2  3  4 5 
// 6  7  8  9 
// 10 11 12 
// 13 14 
// 15       


//Pattern 4
for (let i = 1; i <= 5; i++)
    {
    let star = ''
    for (let j = 5; j > i; j--)
    {
        star += "1";
    }
    for (let j = 1; j <= (2 * i - 1); j++)
    {
        star += "*";
    }
    for (let j = 5; j > i; j--) 
    {
        star += "1";
    }
    console.log(star);
}
// output:
// 1111*1111
// 111***111
// 11*****11
// 1*******1
// *********

//Pattern 5
for (let i = 1; i <= 5; i++)
    {
    let star = ''
    for (let j = 5; j > i; j--) 
     {
        star += ' '
     }
    for (let j = 1; j <= (2 * i - 1); j++)
     {
        star += "*";
     }
     console.log(star);
    }
//     output:
//       *
//      ***
//     *****
//    *******
//   *********

  //5.Question 
//======================================================
  // Advanced loop conditions
//========================================================
/*for (let i = 1; i <= 1000; i++)
    {
   let result = "";
     if (i % 2 == 0) result += "Foo";
     if (i % 3 == 0) result += "Fizz";
     if (i % 5 == 0) result += "Buzz";
     if (i % 7 == 0) result += "Bar";
     console.log(result || i); 
     }  */


//SECTION 2
//Task 1
for (let i = 1; i <= 10; i++)
 {
    console.log("Hello World")
 } 

 //Task 2
for (let i = 10; i <= 50; i += 10)
 {
     console.log(i);
 }     

 //Task 3
 for (let i = 0; i < 5; i++)
 {
 const name = "Sindhura"; //Declares a constant inside the loop. It does not affect the output
 console.log(i);
 }
 console.log(i);   // will get a ReferenceError 
// output:
// 0
// 1
// 2
// 3
// 4
// ReferenceError: i is not defined  


//Task 4
for (var i = 0; i < 5; i++)
{
 console.log(i);
}
console.log(i);
// output:
// 0
// 1
// 2
// 3
// 4
// 5  


//Task 5
for(let i=1; i<=10; i++)
{
console.log(`5 x ${i}= ${5 * i}`)
}

//Task 6
console.log("*".repeat(5))
//output:***** 

//Task 7
for(let i=1 ; i<=4; i++)
{
    console.log("*".repeat(i))
}

// output:
// *
// **
// ***
// ****      


//Task 8
for(let i=1 ; i<=4; i++)
{
    console.log("*".repeat(4))
}

// output:
// ****
// ****
// ****
// ****     


//Task 9
for (let i = 1; i <= 8; i++)
{
let star = "";
    for (let j = 1; j <= i; j++)
 {
        star += j;
 }
     console.log(star);
}

 //Task 10
for (let i = 9; i >= 1; i--)
{
  let star = "";
 for (let j = 9; j >= i; j--)
 {
        star += j;
 }
     console.log(star);
}

//Task 11
for (let i = 5; i >= 1; i--)
{
 let star = "";
  for (let j = 1; j <= i; j++)
 {
             star += j;
 }
    console.log(star);
}

//Task 12
for (let i = 1; i <= 5; i++)
{
   let star = "";
   for (let j = 1; j <= 5; j++)
  {
     if (j <= 5 - i) 
   {
     star += "1";
   } 
else 
   {
     star += "8";
   }
  }
console.log(star);
}


//Task 13
let Num = 0;
for (let i = 8; i >= 0; i--)
{
console.log(Num + " * 9 + " + i + " = " + (Num * 9 + i));
 Num = Num * 10 + (i + 1);
}

//Task 14
let value= 0;
for (let i = 1; i <= 9; i++)
{
 value = value * 10 + i;
console.log(value + " x 8 + " + i + " = " + (value * 8 + i));
}

//Task 15
for (let i = 1; i <= 6; i++) 
{
console.log(i + " " + (10 - i) + " " + (2 * i - 2));
}



//SECTION 3
//Extra 1
let Sum=0;
  for(let i=1; i<=100; i++)
  {
      Sum+= i;
  }
    console.log(Sum)
//output:5050

//Extra 2
let fact = 1;
for (let i = 1; i <= 5; i++) 
 {
   fact = fact * i;
 }
console.log(fact);
//output:120

//Extra 3
let val = 90817;
let count = 0;
while (val > 0) 
{
 count++;
 val = Math.floor(val / 10);
}
console.log(count);
//output:5

//Extra 4
let number = 1234;
let reverse = 0;
while (number > 0)
{
   let digit = number % 10;
   reverse = reverse * 10 + digit;
   number = Math.floor(number / 10);
}
console.log(reverse);
//output:4321

//Extra 5
let digit = 29;
let Count = 0;
for (let i = 1; i <= digit; i++)
{
    if (digit % i == 0)
    {
        Count++;
    }
}
if (Count == 2)
{
console.log("Prime");
} 
else
    {
    console.log("Not Prime");
    }
//output:Prime
