let specific_tests= ["Login Test", "signup Test", "Search Test", "Checkout Test", "Logout Test"];
function printTests(specific_tests){
     for( let i=0; i< specific_tests.length; i++)
        {
          console.log(specific_tests[i]);
        }
}
printTests(specific_tests);
//add new items
specific_tests.push("CashIn Test");
specific_tests.unshift("HomePage Test");
console.log("After push & unshift:");
printTests(specific_tests);
//Remove items
specific_tests.pop();
specific_tests.shift();
console.log("After pop & shift:");
printTests(specific_tests);
//Count Test Cases
let results= ["Pass", "Fail", "Pass", "Fail", "Pass","Fail","Pass", "Fail"];
    let passCount = 0;
    let failCount = 0;
for(let i=0; i< results.length; i++)
  
{
    if(results[i]=== "Pass")
    {
        //const j = i+1;
        //console.log(`Passed: ${j}`);
        passCount++;
    }
    else if(results[i]==="Fail")
    {
        //const k= i+1;
        //console.log(`Failed: ${k}`);
        failCount++;
    }
    else
    {
        console.log(results[i]);
    }
}
 console.log(`TotalPass: ${passCount}`);
 console.log(`TotlaFail: ${failCount}`);   
