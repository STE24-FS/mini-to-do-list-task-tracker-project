// Select elements
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// Function to add a task
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return; // Ignore empty input

  // Create task item
  const li = document.createElement('li');
  li.classList.add('task-item');

  li.innerHTML = `
    <span>${taskText}</span>
    <button class="delete-btn">Delete</button>
  `;

  // Add delete functionality
  li.querySelector('.delete-btn').addEventListener('click', () => {
    li.remove();
  });

  // Append to task list
  taskList.appendChild(li);

  // Clear input
  taskInput.value = '';
}

// Event listener for add button
addBtn.addEventListener('click', addTask);

// Optional: Add task on Enter key
taskInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') addTask();
});
