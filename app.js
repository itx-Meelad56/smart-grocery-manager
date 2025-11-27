
let input = document.getElementById('input')
let addBtn = document.getElementById('addBtn')
let updateBtn = document.getElementById('updateBtn')
let ul = document.getElementById('ul')

let list = JSON.parse(localStorage.getItem('groceryData')) || []

addBtn.addEventListener('click', () => {
    if (!input.value || input.value.length < 3) return alert('Plx sahi sa input likhen')

    list.push(input.value)
    localStorage.setItem('groceryData', JSON.stringify(list))
    input.value = ""
    loadItem()
})

let clearli = document.getElementById('clearli')

clearli.addEventListener('click', () => {
    localStorage.clear()
    list = []
    ul.innerHTML = ''
})


function loadItem() {
    ul.innerHTML = ''
    list.forEach((elem, idx) => {
        let li = document.createElement('li')
        li.innerHTML = `${elem}
        <div>
        <button onclick = 'editHandler(${idx})' id ='edit'>✏️</button>
        <button onclick = 'deleteHandler(${idx})'>🗑️</button>
        </div>
        `
        ul.appendChild(li)
    });
}

function deleteHandler(groceryDataIdx) {
    list.splice(groceryDataIdx, 1)
    localStorage.setItem('groceryData', JSON.stringify(list))
    loadItem()
}


function editHandler(groceryDataIdx) {
    input.value = list[groceryDataIdx]
    addBtn.classList.add('active')
    updateBtn.classList.add('active')

    let newUpdateBtn = updateBtn.cloneNode(true)
    updateBtn.parentNode.replaceChild(newUpdateBtn, updateBtn)
    updateBtn = newUpdateBtn
    
    updateBtn.addEventListener('click', () => {
        list.splice(groceryDataIdx, 1, input.value)
        localStorage.setItem('groceryData', JSON.stringify(list))
        updateBtn.classList.remove('active')
        addBtn.classList.remove('active')
        loadItem()
        input.value = ''
    })
}
loadItem()

