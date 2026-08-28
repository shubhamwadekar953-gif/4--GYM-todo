const gymForm = document.getElementById("gymForm");
const nameInput = document.getElementById("nameInput");
const gymList = document.getElementById("gymList");
const addBtn = document.getElementById("addBtn");

let gymData = [];
let editId = null;

// 1. CREATE / UPDATE
gymForm.addEventListener("submit", function(e){
    e.preventDefault();

    if(nameInput.value.trim() === ""){
        alert("Name bhar bhai");
        return;
    }

    if(editId !== null){
        // UPDATE
        let member = gymData.find(m => m.id === editId);
        member.name = nameInput.value;
        editId = null;
        addBtn.innerText = "submit";
        addBtn.classList.replace("btn-warning", "btn-primary");
    } else {
        // CREATE
        let obj = {
            id: Date.now(),
            name: nameInput.value
        };
        gymData.push(obj);
    }

    nameInput.value = "";
    showGymList();
});

// 2. READ
function showGymList(){
    gymList.innerHTML = "";

    gymData.forEach((item) => {
        gymList.innerHTML += `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <strong>${item.name}</strong>
                <div>
                    <i class="fa-solid fa-pen-to-square fa-2x text-primary me-3" style="cursor:pointer" onclick="editGym(${item.id})"></i>
                    <i class="fa-solid fa-trash fa-2x text-danger" style="cursor:pointer" onclick="deleteGym(${item.id})"></i>
                </div>
            </li>
        `;
    });
}

// 3. DELETE
function deleteGym(id){
    gymData = gymData.filter(m => m.id !== id);
    showGymList();
}

// 4. UPDATE
function editGym(id){
    let member = gymData.find(m => m.id === id);
    nameInput.value = member.name;
    editId = id;
    addBtn.innerText = "Update";
    addBtn.classList.replace("btn-primary", "btn-warning");
}