console.log("hello")

console.log(document.body)
console.log(document.body.childElementCount)
console.log(document.body.childNodes)
console.log(document.body.firstElementChild)
console.log(document.body.childNodes[1].childNodes)
console.log(document.body.childNodes[1].children)
console.log(document.body.childNodes[1].firstElementChild)
console.log(document.body.childNodes[1].lastElementChild.previousElementSibling)
console.log(document.body.childNodes[1].lastElementChild.nextElementSibling)
console.log(document.body.childNodes[1].lastElementChild.nextSibling)
console.log(document.body.childNodes[1].lastElementChild.style.backgroundColor = "green")

//autofill not working

console.log(document.body.firstElementChild.parentNode)
console.log(document.body.firstElementChild.parentElement)

//node and element is different

let boxes = document.getElementsByClassName("box")
console.log(boxes)

boxes[2].style.backgroundColor = "cyan"

// getElementById id is unique right?
// querySelector applies on first match
// but
console.log(document.querySelectorAll(".box"))

document.querySelectorAll(".box").forEach(e => {
    e.style.backgroundColor = "cyan"
})
//returns node list
document.getElementsByTagName("div")
console.log("new things query selector")
console.log(document.querySelector(".box"))
console.log(document.querySelector(".box").innerHTML)
console.log(document.querySelector(".box").innerText)
console.log(document.querySelector("body"))
console.log(document.querySelector("body").innerHTML)
console.log(document.querySelector("body").innerText)
console.log(document.querySelector("body").outerHTML)
console.log(document.querySelector(".box").nodeName, "nodename")
console.log(document.querySelector(".box").tagName, "tagname")
console.log(document.querySelector(".box").innerHTML = "hey box 1 is hacked :)")
console.log(document.querySelector("body").hasAttribute("style"), "hasAttribute style")
//getattribute also there
console.log(document.querySelector(".box").setAttribute("style", "background-color: red") )

////////////////////////////////////////////////////////////////////////////////////////////////////////////document.designMode = "on"////////////////////////////////////////////////////////////////////////////////////////////////////////////


console.log(document.querySelector(".box").dataset)
