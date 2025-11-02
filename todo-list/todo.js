const input = document.getElementById('taskInput');
const list  = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
render();

function addTask() {
  const text = input.value.trim();
  if (!text) return;
  tasks.push(text);
  save();
  input.value = '';
  render();
}

input.addEventListener('keyup', e => { if (e.key === 'Enter') addTask(); });

function render() {
  list.innerHTML = '';
  tasks.forEach((t, idx) => {
    const li = document.createElement('li');
    li.textContent = t;
    const btn = document.createElement('button');
    btn.textContent = 'delete';
    btn.className = 'delete';
    btn.onclick = () => removeTask(idx);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

function removeTask(index) {
  tasks.splice(index, 1);
  save();
  render();
}

function save() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}