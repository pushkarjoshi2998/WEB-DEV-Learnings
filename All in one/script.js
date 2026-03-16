alert("Welcome, Good morning!!");
console.log("code is running to this point");

// var only begin with letter $ _ not number. 
// const cant change value
// let has block scope, var has global scope
console.log(confirm("Are you sure you want to exit?2"));

try {
    let num = Number(prompt("Enter your number"));

    if (isNaN(num)) {
        throw new SyntaxError("I said number man ;-;");
    }

    let num2 = Number(prompt("Enter your second number"));

    if (isNaN(num2)) {
        throw new SyntaxError("Second input must be a number");
    }

    let sum = num + num2;
    alert(sum);

} catch (error) {
    console.log("Error:", error.message);
}

// why u need FINALLY yes it runs even if try runs or catch runs but actually when u return something in the try or ctach normally code below it is ignored and skipped.document. but here using finally will help us

document.body.style.backgroundColor = "rgb(42, 165, 93)";

document.getElementById("btn").addEventListener("click", () => {
    if (confirm("Are you sure you want to exit?")) {
        console.log("lol he leaving");
        alert("cant let u, fking sit here and enjoy this beauty")
    } else {
        console.log("he not leaving gng");
    }
});

// typeof null is object
let o = {
    "name": "melina",
    "job role": "maiden"
}

console.log(o);
o.salary = "10000 runes";
console.log(o);
o.salary = "100000000000000000 runes";
console.log(o);

console.log("we will do events now")


let count = 0

btn2.addEventListener("click", () => {
    count++

    if (count == 1) {
        btn.innerHTML = "<b>GET OUT 😡</b>"
    } else if (count == 2) {
        btn.innerHTML = "<b>STFU AND GET OUTTTT😡😡😡😡😡</b>"
    }
})
let count2 = 0
btn2.addEventListener("mouseout", () => {
    count2++
    if (count2 == 5) {
        btn2.innerHTML = "<b>why not just click already 🥀🥀</b>"
    }
})
let count3 = 0
btn2.addEventListener("contextmenu", () => {
    count3++
    if (count3 < 3) {
        alert("bro this is RIGHT CLICK, CLICK LEFT.. omggg")
    }
    else {
        btn2.innerHTML = "u r just dumb pls exit"
    }
})

let newDiv = document.createElement("div")

newDiv.setAttribute("class", "overpower")
newDiv.innerHTML = "HI this is js here too 😒🙄, these guys left me out 🥀🥀"
let nav = document.querySelector("nav")
nav.before(newDiv)

// container(childcontainer(child)) if u click on child all three are activated... bangalore,india,asia (called bubbling) //
// u can stop this my using stopPropagation //

function getRandomColor() {
    let val1 = Math.ceil(0 + Math.random() * 255);
    let val2 = Math.ceil(0 + Math.random() * 255);
    let val3 = Math.ceil(0 + Math.random() * 255);
    return `rgb(${val1}, ${val2}, ${val3})`
}

let a = setInterval(() => {
    document.querySelector("body").style.background = getRandomColor();
}, 2000);
//clearInterval
console.log("a", a)

//clearTimeout

// setTimeout is an entity that will run after console.log or js will finish its running.. 
// hacker
// hecker
// the end 
// i m inside timeout

// js code snippets is a feature $1 $2

let prom1 = new Promise((resolve, reject) => {
    let a = Math.random();
    if (a > 0.5) {
        reject(":(")
    }
    else {
        setTimeout(() => {
            console.log("yay")
            resolve("resolved")
        }, 3000);
    }
})

prom1.then((a) => {
    console.log(a)
}).catch((err) => {
    console.log(err)
})

// Promise.all() runs when all prom mentioned in array is resolved
// Promise.race if i have 5 or 6 ways to get my data which one will come first i will display that

// for await, it should be in async fxn and async returns a promise



// async function getData() {
//     // Simulate getting data from a server
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(455)
//         }, 3500);
//     })
// } 

// settle means eject or resolve doesnt matter
// resolve means promise has settled successfully
// reject means promise has not settled successfully

async function getData() {
    // Simulate getting data from a server
    // let x = await fetch('https://jsonplaceholder.typicode.com/todos/1')

    let x = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify({
            title: 'foo',
            body: 'bar',
            userId: 1,
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })

    //fetch() does not return data immediately.
    // It returns a Promise.
    let data = await x.json() //also returns a promise
    return data
}

async function main() {
    console.log("Loading modules")
    console.log("Do something else")
    console.log("Load data")

    let data = await getData()
    // if i dont put await it will send me promise but we want data instead

    console.log(data)
    console.log("process data")
    console.log("task 2")
}

main()



// data.then((v) => {
//     console.log(data)
//     console.log("process data")
//     console.log("task 2")
// })



// ${variable template}


// let animal = {
//     eats: true
// }
// let rabbit = {
//     jumps: true
// }
// rabbit.__proto__ = animal;

class animal {
    constructor(name) {
        this.aname=name
        console.log("obj created..")
    }
    eats() {
        console.log("jumps*")
    }
    jumps() {
        console.log("eats*")
    }
}

class lion extends animal{
    constructor(name){
        super(name) //call parent constructor
        console.log("king of the jungle..")
    }
    eats() {
        console.log("roar jumps*")
    }
    jumps() {
        super.jumps()
        console.log("roar eats*")
    }
}
let animal1 = new animal("buni");
console.log("animal1", animal1);

let lion1=new lion("loin")
console.log("loin", lion1);


class User {
    constructor(name) {
      // invokes the setter
      this.name = name;
    }
    get name() {
      return this._name;
    }
    set name(value) {
      if (value.length < 4) {
        console.log("Name is too short.");
        return;
      }
      this._name = value;
    }
  }

  let user = new User("John");
  console.log(user.name); // John
  
  user.name = "Pushkar" // Name is too short.
  console.log(user.name)

  console.log(a1);

(async function main(){ 
    // let a = await sleep()
    // console.log(a)
    // let b = await sleep()
    // console.log(b);
    // let [x, y, rest] = [1, 5, 7, 8, 9, 10]
    // console.log(x, y, rest)
    let obj = {
        a: 1, 
        b: 2,
        c: 3
    }
    let {a, b} = obj
    console.log(a, b)
    let arr = [1, 4, 6]
    console.log(sum(arr[0], arr[1], arr[2]))
    console.log(sum(...arr))
})()
var a1 = 6;

const sleep = async ()=>{
    return new Promise((resolve, reject)=>{
        setTimeout(() => {
            resolve(45)
        }, 1000);
    })
}
const sum = async (a, b, c)=>{
    return a+b+c
}