// https://www.codewars.com/kata/5899642f6e1b25935d000161
// kata: Miles per gallon to kilometers per liter
// My solution:
function converter (mpg) {
  //code to convert miles per imperial gallon to kilometers per liter
  const kilometer_per_mile = 1.609344
  const liter_per_gallon = 4.54609188
  
  const kpl = (mpg * kilometer_per_mile) / liter_per_gallon
  return Math.round(kpl * 100) / 100
}