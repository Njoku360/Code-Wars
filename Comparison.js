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
