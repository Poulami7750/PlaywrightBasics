// Array functions

/*let scores = [12,9,45,20,85,19]
console.log(scores.sort((a,b)=>a-b))
console.log(scores.reduce((a,b)=>a+b))
console.log(scores.filter(a=>(a%2==0)))
console.log(scores.map(a=>(a*3)))

// Functions

let multiply= (a,b) => a*b
console.log(multiply(2,3))
*/

// question 2
/*let studentNames=["riya","hiya","tiya","piya","jiya"]
let newarray=studentNames.push("hello")
console.log(studentNames)
let rem=studentNames.pop()
console.log(studentNames)
let last=studentNames.sort()
console.log(studentNames)
*/

// question 3
let productPrices = [100,10,25,66,1006,92,36]
let discountedPrices= productPrices.map(a=>(a*0.9))
console.log(discountedPrices)
let affordPrice = discountedPrices.filter(a=>(a<=50))
console.log(affordPrice)
console.log (affordPrice.reduce((a,b)=>a+b))