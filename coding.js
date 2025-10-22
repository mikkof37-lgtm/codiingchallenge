// 1.
function printEven4to22() {
    let sum = 0;
    for (let i = 4; i <= 22; i++) {
        if (i % 2 == 0) {
            console.log(i);
            sum += i;
        }
    }
    return sum;
}
console.log(printEven4to22());

// 2.
function addOddInts() {
    let sum = 0;
    for (let i = -25000; i <= 30000; i++) {
        if (i % 2 != 0) {
            sum += i;
        }
    }
    return sum;
}
console.log(addOddInts());

// 3.
function swapFirstLast(arr) {
    let first = arr[0];
    let last = arr[arr.length - 1];
    arr[0] = last;
    arr[arr.length - 1] = first;
    return arr;
}
console.log(swapFirstLast([1,3,5]));
console.log(swapFirstLast([1,3,5,7,9]));
console.log(swapFirstLast([1,3]));

