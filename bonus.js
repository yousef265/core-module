// Part3: Bonus
// ********************
const arr = [1, 2, 3, 4];
const k = 724;

var findKthPositive = (arr, k) => {
    let counter = 0;
    for (let i = 1; ; i++) {
        if (!arr.includes(i)) counter++;

        if (counter === k) return i;
    }
};

console.log(findKthPositive(arr, k));
