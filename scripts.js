const input = document.getElementById("items-name")
const form = document.getElementById("add-items")
const form2 = document.getElementById("form2")
// const content = document.querySelector(".item label")
const warning = document.querySelector(".alert")
const btnWarning = document.querySelector(".alert a")


let itemsName

input.addEventListener("input", () => {
  itemsName = input.value
}) 

form.onsubmit = (event) => {
  event.preventDefault()
  
  const div = document.createElement("div")
  div.classList.add("item")

  const div2 = document.createElement("div")
  div2.classList.add("box-check")

  const checkbox = document.createElement("input")
  checkbox.type = "checkbox";
  checkbox.id = "item-name";
  checkbox.name = "item-name";
  checkbox.value = itemsName;

  const label = document.createElement("label")

  const a = document.createElement("a")
  a.href = "#"

  const img = document.createElement("img")
  img.src = "./assets/icons/Frame.svg"

  a.append(img)
  div2.append(checkbox)
  div.append(div2, label, a)
  form2.append(div)
  
  label.textContent = itemsName

  input.value = ""
  
  a.addEventListener("click", (event) => {
    event.preventDefault()

    if(checkbox.checked) {
      div.remove()
      warning.style.display = "flex"

    } else {
      alert("Você precisa selecionar o item que quer remover!")
    }
  })

  btnWarning.onclick = () => {
    warning.style.display = "none"
  }
} 


