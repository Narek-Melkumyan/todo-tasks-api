const API = "http://localhost:3001"
const $ = s => document.querySelector(s)

const listTodoElm = $("#listTodo")
const doingElm = $("#listDoing")

$("#addBtn").onclick = async function () {
    try {

        const titleElm = $("#taskTitle");
        const energyElm = $("#energy");
        const difficultElm = $("#difficulty");
        const minutesElm = $("#minutes");

        const res = await fetch(API + '/create', {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
                title: titleElm.value.trim(),
                energy: energyElm.value.trim(),
                difficult: difficultElm.value.trim(),
                minutes: minutesElm.value.trim(),
            })
        });
        const data = await res.json()
        console.log(data)
        listTodoElm.insertAdjacentHTML("beforeend", print(data[0]));
        titleElm.value = " "
        minutesElm.value = ""

    } catch (err) {
        console.log(err)
    }
}

async function loadTasks() {
    try {
        const res = await fetch(API + "/", {
            method: "GET",
            credentials: "include",
        });

        const data = await res.json()
        console.log(data)


        const listDoingElm = $("#listDoing")
        const listDoneElm = $("#listDone")

        listTodoElm.innerHTML = ""
        listDoingElm.innerHTML = ""
        listDoneElm.innerHTML = ""

        let totalCount = 0
        let cTodo = 0
        let cDoing = 0
        let cDone = 0

        data.forEach((item) => {
            totalCount++
            if (item.status === "todo") {
                listTodoElm.insertAdjacentHTML("beforeend", print(item));
                cTodo++
            } else if (item.status === "doing") {
                listDoingElm.insertAdjacentHTML("beforeend", print(item));
                cDoing++
            } else if (item.status === "done") {
                listDoneElm.insertAdjacentHTML("beforeend", print(item));
                cDone++
            }
        })
        $("#totalCount").innerHTML = totalCount
        $("#todoCount").innerHTML = cTodo
        $("#doingCount").innerHTML = cDoing
        $("#doneCount").innerHTML = cDone
        $("#cTodo").innerHTML = cTodo
        $("#cDoing").innerHTML = cDoing
        $("#cDone").innerHTML = cDone

    } catch (err) {
        console.log(err)
    }
}


loadTasks();
function print(task){
    const isDone = task.status === "done";
    const btnText = isDone ? "✅ Done" : "➡️ Move";
    const btnDisabled = isDone ? "disabled" : "";

    return `<div class="card" data-id="${task.id}">
    <div class="card-top">
      <p class="title">${task.title}</p>
    </div>

    <div class="meta">
      <span class="tag energy-med">${task.energy} energy</span>
      <span class="tag">Difficulty: ${task.difficult}/5</span>
      <span class="tag">${task.minutes} min</span>
    </div>

    <div class="actions">
      <button data-action="move" data-id="${task.id}" ${btnDisabled}>
        ${btnText}
      </button>
      <button class="danger" data-action="delete" data-id="${task.id}">
        🗑 Delete
      </button>
    </div>
  </div>`;
}


listTodoElm.onclick = async function (e) {
    try{
        if(e.target.dataset.action === "move") {
            let id = +e.target.dataset.id;
            let card = e.target.closest(".card");
            console.log(card)
            doingElm.appendChild(card)
            let res = await fetch(API + '/update/'+id, {
                method: 'PUT',
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({
                    status:"doing"
                })
            })

        }else if (e.target.dataset.action === "delete") {

            const id = +e.target.dataset.id;
            const card = e.target.closest(".card");

            card.remove();

            await fetch(API + "/delete/" + id, {
                method: "DELETE",
                credentials: "include"
            });

        }

    }catch(err){
        console.log(err)
    }
}

doingElm.onclick = async function (e) {
    try{
        if(e.target.dataset.action === "move") {
            console.log(`${e.target.dataset.id} moved`)
            let id = +e.target.dataset.id;
            let card = e.target.closest(".card");
            const btn  = card.querySelector("button");
            btn.textContent = "✅ Done"
            $("#listDone").appendChild(card)
        let res = await fetch(API + '/update/'+id, {
            method: 'PUT',
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
                status:"done"
            })
        })
        }else if (e.target.dataset.action === "delete") {

            const id = +e.target.dataset.id;
            const card = e.target.closest(".card");

            card.remove();

            await fetch(API + "/delete/" + id, {
                method: "DELETE",
                credentials: "include"
            });

        }
    }catch(err){
        console.log(err)
    }
}

$("#listDone").onclick = async function (e) {
if (e.target.dataset.action === "delete") {

        const id = +e.target.dataset.id;
        const card = e.target.closest(".card");

        card.remove();

        await fetch(API + "/delete/" + id, {
            method: "DELETE",
            credentials: "include"
        });

    }



}





