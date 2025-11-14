const prompt= require('prompt-sync')();
//freeting function
function greetUSer(name){ 
    console.log(`Hello, ${name} !Welcome back!`);
}
 
greetUSer("snigdha")
// severity status check fucntion
let check = prompt("Set you severity status:");
console.log(`Status: ${check}`);
const severity= (check) =>
{
    if (check === "Critical")
    {
        return "Stop Release";
    }
    else if(check === "Major")
    {
        return "Fix before release";
    }
    else if(check === "Minor")
    {
       return "Fix in future";
    }
    else
    {
       return "Invalid severity";
    }
}
console.log(severity(check));
//add function
 const add= (num1, num2) => 
 {
    return num1+num2;
 }
  let result = add(20, 70)
  console.log(result);
