import fs from "fs/promises"

let a = await fs.readFile("lol.txt") //no need for async fxn tag bcoz this is already in a module
console.log(a.toString())