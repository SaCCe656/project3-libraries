
$(document).ready(function() {

    // Haetaan HTML-elementit jQueryllä
    const onHoldTasks = $("#on-hold-tasks");
    const completedTasks = $("#completed-tasks");
    const taskForm = $("#task-form");
    const taskInput = $("#task-input");
    const taskError = $("#task-error");
    const totalTasks = $("#totalTasks");

    // Haetaan tallennetut tehtävät tai luodaan tyhjä taulukko
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // Tallennetaan tehtävät selaimeen
    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    // Päivitetään tehtävien kokonaismäärä
    function updateTotalTasks() {
        totalTasks.text(tasks.length);
        $("#task-count").text(tasks.length);
    }

    // Uuden tehtävän lisääminen
    function addTask() {

        // Luetaan käyttäjän kirjoittama teksti
        const title = taskInput.val().trim();

        // Tyhjennetään aikaisemmat virheet
        taskError.text("");
        taskInput.removeClass("input-error");

        // Tarkistetaan tyhjä syöte
        if (title === "") {
            taskError.text("Task cannot be empty.");
            taskInput.addClass("input-error");
            return;
        }

        // Tarkistetaan liian lyhyt syöte
        if (title.length < 3) {
            taskError.text("Task must contain at least 3 characters.");
            taskInput.addClass("input-error");
            return;
        }

        // Luodaan uusi tehtävä
        const newTask = {
            id: Date.now(),
            title: title,
            completed: false
        };

        // Lisätään tehtävä taulukkoon
        tasks.push(newTask);

        // Päivitetään tehtävien määrä
        updateTotalTasks();

        // Tallennetaan tehtävät LocalStorageen
        saveTasks();

        // Lisätään tehtävä verkkosivulle
        appendTaskToDOM(newTask);

        // Tyhjennetään syötekenttä
        taskInput.val("");

        console.log(tasks);
    }

    // Tehtäväkortin luominen jQueryllä
    function appendTaskToDOM(task) {

        // Luodaan tehtäväkortti
        const taskItem = $("<div>")
            .addClass("task-item");

        // Luodaan checkbox
        const checkbox = $("<div>")
            .addClass("task-checkbox");

        // Luodaan tehtävän nimi
        const taskTitle = $("<div>")
            .addClass("task-title")
            .text(task.title);

        // Luodaan poistopainike
        const deleteBtn = $("<button>")
            .addClass("icon-btn")
            .attr("type", "button")
            .html('<i class="fas fa-trash"></i>');

        // Lisätään elementit tehtäväkorttiin
        taskItem.append(checkbox, taskTitle, deleteBtn);

        // Näytetään tehtävä oikeassa osiossa
        if (task.completed) {
            completedTasks.append(taskItem);
            checkbox.addClass("checked");
            taskTitle.addClass("checked");
        } else {
            onHoldTasks.append(taskItem);
        }

        // VALINTARUUDUN TOIMINTA
        checkbox.on("click", function() {

            // Vaihdetaan tehtävän valmistumistila
            task.completed = !task.completed;

            // Tallennetaan muutos
            saveTasks();

            // Päivitetään tehtävän ulkoasu
            checkbox.toggleClass("checked");
            taskTitle.toggleClass("checked");

            // Siirretään tehtävä oikeaan osioon
            if (task.completed) {
                completedTasks.append(taskItem);
            } else {
                onHoldTasks.append(taskItem);
            }
        });

        // POISTOPAINIKKEEN TOIMINTA
        deleteBtn.on("click", function() {

            // Kysytään vahvistus SweetAlert2-kirjastolla
            Swal.fire({
                title: "Delete this task?",
                text: "This action cannot be undone.",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#d33",
                confirmButtonText: "Delete",
                cancelButtonText: "Cancel"

            }).then(function(result) {

                // Jos käyttäjä vahvistaa poistamisen
                if (result.isConfirmed) {

                    // Poistetaan tehtävä taulukosta
                    tasks = tasks.filter(function(item) {
                        return item.id !== task.id;
                    });

                    // Tallennetaan muutos
                    saveTasks();

                    // Päivitetään tehtävien määrä
                    updateTotalTasks();

                    // Poistetaan tehtäväkortti sivulta
                    taskItem.remove();

                    // Näytetään onnistumisilmoitus
                    Swal.fire({
                        title: "Deleted!",
                        text: "Your task has been deleted.",
                        icon: "success",
                        timer: 1500,
                        showConfirmButton: false
                    });
                }
            });
        });

    } // appendTaskToDOM-funktio päättyy

    // LOMAKKEEN TOIMINTA
    taskForm.on("submit", function(event) {

        // Estetään sivun uudelleenlataus
        event.preventDefault();

        // Lisätään uusi tehtävä
        addTask();
    });

    // VIRHEILMOITUKSEN POISTAMINEN KIRJOITETTAESSA
    taskInput.on("input", function() {

        taskError.text("");
        taskInput.removeClass("input-error");
    });

    // NÄYTETÄÄN TALLENNETUT TEHTÄVÄT SIVUN LATAUTUESSA
    tasks.forEach(function(task) {
        appendTaskToDOM(task);
    });

    // Päivitetään tehtävien määrä sivun latautuessa
    updateTotalTasks();

});
