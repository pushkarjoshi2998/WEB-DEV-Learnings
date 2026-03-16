console.log("code is running to this point")
let age = 4;
console.log("age", age * 5);
if (age < 18) {
    console.log("cant drive");
}
else {
    console.log("drive!!!");
}

// == comparing equal to and === is comparing type too like (string and number)
// && || !
// c=a>b?(a-b):(b-a)
let obj = {
    name: "malenia",
    role: "blade of miquella"
}

for (const key in obj) {
    const element = obj[key];
    console.log(key, element);
}
// forin object

// forof array

function fxn(name) {
    console.log("foul tarnised " + name + ", give up before its too late");
}

fxn("Ratbanger")

// use return for statements like, result = sum(3,5) then u can print result
// default parameters works here like a,b, c=10 remember?

//study arrow function

let we = "Tarnished";
console.log(we[3])
console.log(we.length)
console.log(`his name is ${we} and he is the only worthy ${we}`)
//string interpolation

console.log("his name is " + we + " and he is the only worthy " + we)

console.log(we.toUpperCase())
console.log(we.slice(1, 4))
console.log(we.slice(2))
console.log(we.replace("Ta", "Tr"))
console.log(we.concat(we, " trarnised", " TRUNISED"))
//startswith and etc all there
//CASE SENSITIVE

console.log(we)
let random = Math.random();
console.log(random)
//IMMUTABLE STRINGS

let arr = [1, 4, 5, 20]

console.log("Array:")
console.log(arr)
console.log(" array length = ", arr.length)
console.log(arr[2])
arr[2] = 2
console.log(arr[2])
console.log(arr.toString)
console.log(arr.join(" + "))
//pop removes last element in array
//shift removes first element
//push adds that element at the last
//unshift adds that element at the start

// when u DELETE
delete arr[0]
console.log(arr)
//U will not see that element BUT BUT array memory is allocated so LENGTH is SAME
let arr2 = [3, 4, 5]
let arr3 = [0, 9, 8]
console.log(arr.concat(arr2, arr3))
//ARR wont change just prints
arr.sort()
// arr.splice(1,3, 222, 333) removes indes 1 to 3 and REPLACES 222, 333 in that spot
//slice, replace

let loops = [1, 3, 4, 6, 2, "hello", 5]

for (let index = 0; index < loops.length; index++) {
    const element = loops[index];
    console.log(element)
}

loops.forEach((value, index, loops) => {
    console.log(index, value)
});

let arrey = [1, 4, 2, 3, 5]
// let newarr=[]
// for (let index = 0; index < arrey.length; index++) {
//     const element = arrey[index];
//     newarr.push(element**2)
// }

let newarr = arr.map((e) => {
    return e ** 2
})
// a.map((value , index, array)=>{
//     return value*value})
console.log(newarr)

const greaterthan7 = (e) => {
    if (e > 7) {
        return true
    }
    return false
}
console.log(arr.filter(greaterthan7))

// function and arrow funstion both can be used for funstoion declaration

const red = (a, b) => {
    return a + b
}
console.log("adding with reduce", arr.reduce(red))

//$0
