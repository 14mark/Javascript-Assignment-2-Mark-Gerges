// Assignment2
// C. Bonus (3 Grades):
// How to deliver the bonus?
// 1- Solve the problem kth-missing-positive-number on LeetCode
// 2- Inside your assignment folder, create a SEPARATE FILE and name it “bonus.js”
// 3- Copy the code that you have submitted on the website inside ”bonus.js” file

//ANS : 

function findKthPositive(arr, k) {
  const arrSet = new Set(arr);
  let missingCount = 0; 
  let currentNum = 1;    
  
  while (missingCount < k) {
    if (!arrSet.has(currentNum)) {
      missingCount++; 
      if (missingCount === k) {
        return currentNum;
      }
    }
    currentNum++;
  }
  
  return currentNum;  
}

console.log(findKthPositive([2,3,4,7,11], 5));  
console.log(findKthPositive([1,2,3,4], 2));     
console.log(findKthPositive([1,2,3,4,6,7,8,9,10,11], 3));  
