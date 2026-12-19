// Parameters - array of numbers and the divisor
// returns - numbers that can be divided ny the divisor in an array
// example - [1,2,3,5,6], 3 will return [3, 6]
/* Pseudo - declare our function
* get our parameters - array and divisor
* Create a new array call result
* we make a for loop to go through each numbers in the array 
* we create an if condition, stating that if any number in the array is divided without any remainder, it should be pushed into a new array
* we return result containing numbers divide by the divisor without any remainder
*/
function divisibleBy(numbers, divisor){

  let result = []
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % divisor === 0){
      result.push(numbers[i])
    }
  }
  return result
}