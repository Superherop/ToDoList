/*A kötelező működés
 Új feladat hozzáadása – üres szöveg ne kerüljön az adatbázisba.
 A feladatok megjelenítése az adatbázisból; másik böngészőablakban is frissüljenek.
 Állapot váltása: elvégezve ↔ nincs elvégezve.
 Feladat törlése – az adatbázisból is tűnjön el.
 Minden új feladat legalább két adatot tároljon: text (szöveg) és done (logikai érték).
*/
const firebaseConfig = {
    apiKey: "AIzaSyCHiPhBwOtIO7tZ9iW-eZ_6EDM6-4fyuzE",
    authDomain: "todos-6983e.firebaseapp.com",
    databaseURL: "https://todos-6983e-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "todos-6983e",
    storageBucket: "todos-6983e.firebasestorage.app",
    messagingSenderId: "731005836148",
    appId: "1:731005836148:web:426b73d7b3273d8dc02a21"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();
const todosRef = db.ref("todos");

const todoInput = document.getElementById("todo-input");
const todoForm = document.getElementById("todo-form");
const todoList = document.getElementById("todo-list");
const completedList = document.getElementById("completed-list");
const datalist = document.getElementById("todo-suggestions");
datalist.innerHTML = "";

let completedItems = [];

todoForm.addEventListener("submit", async function(event) {
    event.preventDefault();
    const text = todoInput.value.trim();

    if (text === "" || text === `Nem írtál semmit  ¯\\_(ツ)_/¯`) {
        todoInput.style.cssText = "color: red;";
        todoInput.value = `Nem írtál semmit  ¯\\_(ツ)_/¯`;
        todoInput.addEventListener("click", function(event) {
            event.preventDefault();
            todoInput.style.cssText = "color: grey;";
            todoInput.value = "";
        });
        return;
    }

    const talalat = completedItems.find(function(item) {
        return item.text === text;
    });

    if (talalat) {
        await todosRef.child(talalat.key).update({ done: false });
    } else {
        await todosRef.push({ text: text, done: false });
    }

    todoInput.value = "";
});

function render(snaphsot) {
    completedItems = [];
    todoList.innerHTML = "";
    completedList.innerHTML = "";

    snaphsot.forEach(function(item) {
        const todo = item.val();
        const key = item.key;

        if (todo.done) {
            completedItems.push({ text: todo.text, key: key });
        }

        const li = document.createElement("li");
        li.className = "border border-dark border-1 rounded container-md";

        const checkBox = document.createElement("input");
        checkBox.className = "input-checkbox";
        checkBox.type = "checkbox";
        checkBox.checked = todo.done;

        checkBox.addEventListener("change", async function() {
            await todosRef.child(key).update({ done: checkBox.checked });
        });

        const span = document.createElement("span");
        span.textContent = todo.text;
        span.title = todo.text;

        if (todo.done) {
            span.classList.add("completed");
        }

        const deleteButton = document.createElement("button");
        deleteButton.className = "btn btn-danger m-2 gomb-kicsi";
        deleteButton.textContent = "Törlés";

        deleteButton.addEventListener("click", async function() {
            await todosRef.child(key).remove();
        });

        const bal = document.createElement("div");
        bal.className = "bal";
        bal.appendChild(checkBox);
        bal.appendChild(span);
        li.appendChild(bal);
        li.appendChild(deleteButton);

        if (!todo.done) {
            todoList.appendChild(li);
        } else {
            completedList.appendChild(li);
        }
    });

    if (todoList.children.length === 0) {
        todoList.textContent = "Nincs aktív teendő";
    }
    if (completedList.children.length === 0) {
        completedList.textContent = "Még semmi sem elvégezve";
    }
}

todoInput.addEventListener("input", function() {
    const beirasKozben = todoInput.value.toLowerCase();
    datalist.innerHTML = "";

    completedItems.forEach(function(szoveg) {
        if (szoveg.text.toLowerCase().includes(beirasKozben)) {
            const option = document.createElement("option");
            option.value = szoveg.text;
            datalist.appendChild(option);
        }
    });
});

todosRef.on("value", render);