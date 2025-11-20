//Print Only Failed Tests
let results= ["pass","fail","fail","pass","fail","fail"];
let i=0;
while(i<results.length){
    if(results[i]==="fail"){
    console.log(results[i])
    }
    i++;

}
//Total Execution Time & Highest Execution Time
let executionTimes =[2.5, 3.1, 1.8, 4.0, 2.2]
let j=0;
let total=0;
let highest= 0;
while(j<executionTimes.length){
    total += executionTimes[j];

if(executionTimes[j]> highest) {
  
       highest = executionTimes[j];
   }
     j++;
}
console.log(`Total Time: ${total}`);
console.log(`Highest Time: ${highest}`);
//Failed Test Indexes
let FinalR = ["P", "F", "P", "F", "F", "P", "F"];
 let m=0;
  for( let m=0; m<FinalR.length;m++){
    if(FinalR[m]=== "F")
    {
        console.log(`Failed at index ${m}`);
    }
}

    
