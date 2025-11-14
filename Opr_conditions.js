const prompt= require('prompt-sync')();// input prompt-sync
// age comperasition using operator & condition
let age = parseInt(prompt("Enter your age: "));// convert input into number

console.log("Age:", age);

if (age >= 18)
{
    console.log('adult');
}
else if(age<18 && age >= 13)
{
    console.log('teenager');
}
else if(age >3 && age <13)
{
    console.log('child');
}
else if(age <=3 || age !=1)
{
    console.log('toddler');
}
else
{
console.log("infant");
}
//Priority checking comparison using operator and conditions
let priority= prompt("Enter your bug priority Status:");
console.log("Priority:", priority);

if(priority === "High")
{
    console.log("Fix immediately")
}
else if(priority === "Medium")
{
    console.log("Fix in next sprint")
}
else if(priority === "Low")
{
    console.log("Can fix later")
}
else
{
    console.log("Invalid priority")
}