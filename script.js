// Part One
const radius = 5;
const PI = 3.1415;
const area = PI * radius * radius;
let plants = 20
const pSpace = 0.8
// Each plant requires a minimum space of 0.8 square meters.
// The area is starting with 20 plants.
// The plants double in number every week.

// Max plant capacity
const capacity = area/pSpace;
console.log(capacity)