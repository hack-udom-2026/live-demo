let items = [];

const input = document.querySelector("#new-item");
const addButton = document.querySelector("#add-button");
const list = document.querySelector("#list");

async function loadItems() {
  const response = await fetch("/api/items");
  items = await response.json();
  render();
}

function render() {
  list.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = item.title;
    li.appendChild(text);

    const editButton = document.createElement("button");
    editButton.textContent = "แก้ไข";
    editButton.onclick = async () => {
      const title = prompt("แก้ชื่อรายการ", item.title);
      if (title && title.trim()) {
        await fetch(`/api/items/${item.id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title: title.trim() }),
        });
        loadItems();
      }
    };
    li.appendChild(editButton);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "ลบ";
    deleteButton.onclick = async () => {
      await fetch(`/api/items/${item.id}`, { method: "DELETE" });
      loadItems();
    };
    li.appendChild(deleteButton);

    list.appendChild(li);
  });
}

addButton.onclick = async () => {
  const title = input.value.trim();
  if (title) {
    await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });
    input.value = "";
    loadItems();
  }
};

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addButton.click();
});

loadItems();
