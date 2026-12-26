//Given two integer arrays a, b, both of length >= 1, create a program that returns true if the sum of the squares of each element in a is strictly greater than the sum of the cubes of each element in b.
function compareSums(a, b) {
    for (let i = 0; i < a.length; i++) {
        a[i] = a[i] ** 2;
    }
    for (let i = 0; i < b.length; i++) {
        b[i] = b[i] ** 3;
    }
    let sumA = a.reduce((acc, curr) => acc + curr, 0);
    let sumB = b.reduce((acc, curr) => acc + curr, 0);
    return sumA > sumB;
}

console.log(compareSums([1, 2, 3], [1, 2, 3])); // false
console.log(compareSums([2, 3, 4], [1, 2, 3])); // true  