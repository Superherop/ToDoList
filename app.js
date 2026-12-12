/*A kötelező működés
 Új feladat hozzáadása – üres szöveg ne kerüljön az adatbázisba.
 A feladatok megjelenítése az adatbázisból; másik böngészőablakban is frissüljenek.
 Állapot váltása: elvégezve ↔ nincs elvégezve.
 Feladat törlése – az adatbázisból is tűnjön el.
 Minden új feladat legalább két adatot tároljon: text (szöveg) és done (logikai érték).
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

todoForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const text = todoInput.value.trim();
    
    if (text ==="" || text===`Üres feladatot nem lehet beküldeni!  ¯\\_(ツ)_/¯`){
        todoInput.style.cssText="color: red;";
        todoInput.value=`Üres feladatot nem lehet beküldeni!  ¯\\_(ツ)_/¯`;
        todoInput.addEventListener("click", function (event) {
            event.preventDefault();
            todoInput.style.cssText="color: grey; "
            todoInput.value="";
            return;
        });
        return;
    }

    
    await todosRef.push({
        text:text,
        done: false
    });



    todoInput.value="";
    //return;
});

function render(snaphsot){
    todoList.innerHTML="";
    completedList.innerHTML="";
    let aktivDb =0;
    let elvegzettDb=0;
    snaphsot.forEach(function(item) {
        const todo = item.val();
        const key = item.key;
        if (!snaphsot.exists()){
            todoList.textContent="Nincs teendő"
        }

        const li = document.createElement("li");
        li.className="border border-dark border-1 rounded container-md"
        

        const checkBox = document.createElement("input")
        checkBox.id="input-checkbox";
        checkBox.type="checkbox";
        checkBox.checked=todo.done;

        checkBox.addEventListener("change", async function() {
            await todosRef.child(key).update({
                done: checkBox.checked
                
            });
        });

        const span = document.createElement("span");
        span.textContent = todo.text;

        if (todo.done){
            span.classList.add("completed")
        }
        const deleteButton = document.createElement("button");
        deleteButton.className="btn btn-danger m-2";
        deleteButton.style="--bs-btn-padding-y: .25rem; --bs-btn-padding-x: .5rem; --bs-btn-font-size: .75rem;"
        deleteButton.textContent = "Törlés";

        deleteButton.addEventListener("click", async function(){
            await todosRef.child(key).remove();

        });
        const bal = document.createElement("div");
        li.appendChild(checkBox);
        li.appendChild(span);
        li.appendChild(bal);
        li.appendChild(deleteButton);

        if (!todo.done){
            todoList.appendChild(li);
        }
        else{
            completedList.appendChild(li);
        }

        
    }


);
        if (todoList.children.length === 0) {
             todoList.textContent = "Nincs aktív teendő"
        }
        if (completedList.children.length === 0) {
            completedList.textContent = "Még semmi sem elvégezve"
        }


}
todosRef.on("value",render);