// Select the form, input, and list
const form = document.querySelector('#add-todo');
const input = form.querySelector('input');
const list = document.querySelector('#todo-list');

// Display empty todo list
input.value = '';
list.innerHTML = '';

// Form submit event
form.addEventListener('submit', function (event) {
  event.preventDefault();

  // Ignore empty submissions
  const task = input.value.trim();
  if (task === '') return;

  // Create <li> and <button>
  const li = document.createElement('li');
  const btn = document.createElement('button');
  btn.textContent = task;

  // Nested button inside li
  li.appendChild(btn);
  list.appendChild(li);

  // Clear input field
  input.value = '';
});

// Handle clicking tasks
list.addEventListener('click', function (event) {
  if (event.target.tagName !== 'BUTTON') return;

  const btn = event.target;

  // If not done yet, strike through text decoration
  if (btn.style.textDecoration !== 'line-through') {
    btn.style.textDecoration = 'line-through';
  }
  // If already done, remove from list
  else {
    btn.parentElement.remove();
  }
});
