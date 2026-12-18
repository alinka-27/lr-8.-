document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('taskInput');
    const addTaskBtn = document.getElementById('addTaskBtn');
    const taskList = document.getElementById('taskList');
    const filterAll = document.getElementById('filterAll');
    const filterCompleted = document.getElementById('filterCompleted');
    const filterUncompleted = document.getElementById('filterUncompleted');
    let tasks = [];
    let currentFilter = 'all';
    function loadTasks() {
        const savedTasks = localStorage.getItem('todoTasks');
        if (savedTasks) {
            tasks = JSON.parse(savedTasks);
        }
        renderTasks();
    }
    function saveTasks() {
        localStorage.setItem('todoTasks', JSON.stringify(tasks));
    }
    function renderTasks() {
        while (taskList.firstChild) {
            taskList.removeChild(taskList.firstChild);
        }
        let filteredTasks = tasks;
        if (currentFilter === 'completed') {
            filteredTasks = tasks.filter(task => task.completed);
        } else if (currentFilter === 'uncompleted') {
            filteredTasks = tasks.filter(task => !task.completed);
        }
        filteredTasks.forEach(task => {
            const li = document.createElement('li');
            const span = document.createElement('span');
            span.textContent = task.text;
            li.appendChild(span);
            if (task.completed) {
                li.classList.add('completed');
            }
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Удалить';
            deleteBtn.addEventListener('click', (event) => {
                event.stopPropagation();
                tasks = tasks.filter(t => t.id !== task.id);
                saveTasks();
                renderTasks();
            });
            li.addEventListener('click', () => {
                task.completed = !task.completed;
                saveTasks();
                renderTasks();
            });
            li.append(deleteBtn);
            taskList.appendChild(li);
        });
    }
    function addTask() {
        const text = taskInput.value.trim();
        if (text === '') {
            alert('Введите текст задачи!');
            return;
        }
        const newTask = {
            id: Date.now(),
            text: text,
            completed: false
        };
        tasks.push(newTask);
        saveTasks();
        renderTasks();
        taskInput.value = '';
        taskInput.focus();
    }
    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    });
    function setFilter(filterType, activeBtn) {
        currentFilter = filterType;
        const buttons = document.querySelectorAll('.filter-btn');
        buttons.forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');
        renderTasks();
    }
    filterAll.addEventListener('click', () => setFilter('all', filterAll));
    filterCompleted.addEventListener('click', () => setFilter('completed', filterCompleted));
    filterUncompleted.addEventListener('click', () => setFilter('uncompleted', filterUncompleted));
    loadTasks();
});