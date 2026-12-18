const items = [
  "การบ้านวิชาคณิตศาสตร์",
  "การบ้านวิชาภาษาไทย",
  "การบ้านวิชาวิทยาศาสตร์",
];

const input = document.querySelector("#new-item");
const addButton = document.querySelector("#add-button");
const list = document.querySelector("#list");

function render() {
  list.innerHTML = "";
  items.forEach((name, index) => {
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = name;
    li.appendChild(text);

    const editButton = document.createElement("button");
    editButton.textContent = "แก้ไข";
    editButton.onclick = () => {
      const newName = prompt("แก้ชื่อรายการ", name);
      if (newName && newName.trim()) {
        items[index] = newName.trim();
        render();
      }
    };
    li.appendChild(editButton);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "ลบ";
    deleteButton.onclick = () => {
      items.splice(index, 1);
      render();
    };
    li.appendChild(deleteButton);

    list.appendChild(li);
  });
}

addButton.onclick = () => {
  const name = input.value.trim();
  if (name) {
    items.push(name);
    render();
    input.value = "";
  }
};

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addButton.click();
});

render();
