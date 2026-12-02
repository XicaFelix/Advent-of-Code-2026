// Part One

let hash = {};
const res = await fetch('https://adventofcode.com/2026/day/1/input');
const text = await res.text();
const data = text.trim().split('\n').map(Number);

console.log(data.slice(0, 3));

  for (let i = 0; i< data.length; i++){
    let currentNumber = data[i].toString()
    if (currentNumber in hash){
        hash[currentNumber] += 1
    } else {
        hash[currentNumber] = 1
    }
};

const orderedHash = Object.entries(hash).sort((a,b)=> b[1]-a[1]);
console.log(orderedHash.slice(0,3));
const num = Number(orderedHash[0][0])*Number(orderedHash[1][0])*Number(orderedHash[2][0]);
console.log(num);
// The answer is: 208811148


// Part Two

console.log(orderedHash.slice(-3));
const smallest = orderedHash.slice(-3);
const smallestProduct = Number(smallest[0][0])*Number(smallest[1][0])*Number(smallest[2][0]);
console.log(smallestProduct);
// The answer is: 36672000