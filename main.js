const FORM = document.querySelector("form");
const TABLE = document.querySelector("#listSection table");

let list = JSON.parse(localStorage.getItem("User")) || [];
let editId = null;

const formFunction = () => {
  const formSubmit = new FormData(FORM);

  const obj = {};
  for (let [key, value] of formSubmit.entries()) {
    obj[key] = value;
  }

  if (editId !== null) {
    list = list.map((data) =>
      data.id === editId ? { ...data, ...obj } : data
    );
    editId = null;
  } else {
    obj.id = list.length + 1;
    list.push(obj);
  }
  localStorage.setItem("User", JSON.stringify(list));
  renderList(list);

  FORM.reset();
};

function renderList(list) {
  const tBody = TABLE.querySelector("tbody");

  tBody.innerHTML = `
    ${
      list.length > 0
        ? `
          ${list
            .map(
              (data, idx) => `
              <tr class=" flex items-center justify-between">
                <th>${idx + 1}</th>
                <td>${data.name}</td>
                <td>
                  <button
                    onclick="handleEdit(${data.id})"
                    class="border p-1 px-2 text-emerald-500 hover:bg-emerald-500 hover:text-white cursor-pointer"
                  >
                    Edit
                  </button>
                </td>
                <td>
                  <button
                    onclick="handleDelete(${data.id})"
                    class="border p-1 px-2 text-rose-500 hover:bg-rose-500 hover:text-white cursor-pointer"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            `
            )
            .join("")}
        `
        : `
        <tr class=" w-full flex items-center justify-between ">
          <th class="text-center!  w-full">No Data Found</th>
        </tr>
      `
    }
  `;
}

// Handle Edit
function handleEdit(id) {
  const listFound = list.find((data) => data.id === id);

  const keyValues = FORM.querySelectorAll(`input[name], textarea[name]`);

  keyValues.forEach((input) => {
    const fieldName = input.name;

    if (listFound[fieldName] !== undefined) {
      input.value = listFound[fieldName];
    }
  });

  editId = id;
}

// Handle Delete
function handleDelete(id) {
  list = list.filter((data) => data.id !== id);
  renderList(list);
  localStorage.setItem("User", JSON.stringify(list));
}

renderList(list);

FORM.addEventListener("submit", (e) => {
  e.preventDefault();
  formFunction();
});
