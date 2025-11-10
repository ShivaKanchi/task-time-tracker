document.addEventListener("DOMContentLoaded", () => {
    const addTaskButton = document.querySelector(".estimation__add-task");
    const estimationTable = document.querySelector(".estimation__table");
    const totalHoursDisplay = document.getElementById("total-hours");
    const copyButton = document.querySelector(".estimation__copy");

    let tasks = [];

    const renderTasks = () => {
        estimationTable.innerHTML = `
            <div class="estimation__row estimation__header">
                <div class="estimation__cell">Task</div>
                <div class="estimation__cell">Hours</div>
            </div>
        `;

        let grandTotalHours = 0;

        tasks.forEach((task, index) => {
            let parentTaskHours = 0;
            task.subTasks.forEach(subTask => {
                parentTaskHours += parseFloat(subTask.hours) || 0;
            });
            task.hours = parentTaskHours;
            grandTotalHours += parentTaskHours;

            const taskRow = document.createElement("div");
            taskRow.classList.add("estimation__row");
            taskRow.innerHTML = `
                <div class="estimation__cell">
                    <input type="text" value="${task.name}" data-index="${index}" class="task-name" />
                    <button class="add-sub-task" data-index="${index}">Add Sub-task</button>
                </div>
                <div class="estimation__cell">
                    <input type="number" value="${task.hours.toFixed(2)}" data-index="${index}" class="task-hours" disabled />
                </div>
            `;
            estimationTable.appendChild(taskRow);

            task.subTasks.forEach((subTask, subIndex) => {
                const subTaskRow = document.createElement("div");
                subTaskRow.classList.add("estimation__row", "sub-task");
                subTaskRow.innerHTML = `
                    <div class="estimation__cell">
                        <input type="text" value="${subTask.name}" data-index="${index}" data-sub-index="${subIndex}" class="sub-task-name" />
                    </div>
                    <div class="estimation__cell">
                        <input type="number" value="${subTask.hours}" data-index="${index}" data-sub-index="${subIndex}" class="sub-task-hours" />
                    </div>
                `;
                estimationTable.appendChild(subTaskRow);
            });
        });

        totalHoursDisplay.textContent = grandTotalHours.toFixed(2);
    };

    addTaskButton.addEventListener("click", () => {
        tasks.push({ name: "New Task", hours: 0, subTasks: [] });
        renderTasks();
    });

    estimationTable.addEventListener("change", e => {
        const index = e.target.dataset.index;
        if (e.target.classList.contains("task-name")) {
            tasks[index].name = e.target.value;
        } else if (e.target.classList.contains("sub-task-name")) {
            const subIndex = e.target.dataset.subIndex;
            tasks[index].subTasks[subIndex].name = e.target.value;
        } else if (e.target.classList.contains("sub-task-hours")) {
            const subIndex = e.target.dataset.subIndex;
            tasks[index].subTasks[subIndex].hours = e.target.value;
        }
        renderTasks();
    });

    estimationTable.addEventListener("click", e => {
        if (e.target.classList.contains("add-sub-task")) {
            const index = e.target.dataset.index;
            tasks[index].subTasks.push({ name: "New Sub-task", hours: 0 });
            renderTasks();
        }
    });

    copyButton.addEventListener("click", () => {
        let estimationText = "";
        tasks.forEach(task => {
            estimationText += `${task.name} - ${task.hours.toFixed(2)} hours\n`;
            task.subTasks.forEach(subTask => {
                estimationText += `  ${subTask.name} - ${(parseFloat(subTask.hours) || 0).toFixed(2)} hours\n`;
            });
        });
        estimationText += `\nTotal Efforts: ${totalHoursDisplay.textContent} hours`;
        navigator.clipboard.writeText(estimationText);
    });

    renderTasks();
});