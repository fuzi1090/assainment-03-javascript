/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here

var curentsalary = startingSalary

for(i = 0;i < experience;i++){
    curentsalary += curentsalary*0.05;
}


console.log(startingSalary);
console.log(experience);
console.log(curentsalary.toFixed(2))