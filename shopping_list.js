const shoppingList = document.getElementById('shopping-list');
const itemForm = document.getElementById('item-form');
const clearItems = document.getElementById('clear-completed');

function saveListToLocalStorage() {
  const items = [];
  document.querySelectorAll('#shopping-list li').forEach(li => {
    items.push({
      text: li.firstChild.textContent,
      completed: li.classList.contains('completed')
    });
  });
  localStorage.setItem('shoppingList', JSON.stringify(items));
}

function loadListFromLocalStorage() {
  const items = JSON.parse(localStorage.getItem('shoppingList') || '[]');
  shoppingList.innerHTML = '';
  items.forEach(item => {
    const li = document.createElement('li');
    li.textContent = item.text;

    if (item.completed) {
      li.classList.add('completed');
    }

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'remove-btn';
    li.appendChild(removeBtn);

    shoppingList.appendChild(li);
  });
}

function updateCounters() {
  const items = document.querySelectorAll('#shopping-list li');
  const completed = document.querySelectorAll('#shopping-list li.completed');
  const statsSpans = document.querySelectorAll('#stats span');
  statsSpans[0].textContent = items.length;
  statsSpans[1].textContent = completed.length;
  statsSpans[2].textContent = items.length - completed.length;
}

itemForm.addEventListener('submit', function (event) {
  event.preventDefault();
  const input = document.getElementById('item-input');
  const value = input.value.trim();

  if (value) {
    const li = document.createElement('li');
    li.textContent = value;

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'remove-btn';
    li.appendChild(removeBtn);

    document.getElementById('shopping-list').appendChild(li);
    input.value = '';
    updateCounters();
    saveListToLocalStorage();
  }
})

shoppingList.addEventListener('click', function (event) {
  if (event.target.tagName === 'LI') {
    event.target.classList.toggle('completed');
    updateCounters();
    saveListToLocalStorage();
  }

  if (event.target.classList.contains('remove-btn')) {
    const li = event.target.parentElement;
    if (li.classList.contains('completed')) {
      li.remove();
      updateCounters();
      saveListToLocalStorage();
    }
  }

})

clearItems.addEventListener('click', function () {
  const list = document.getElementById('shopping-list');
  list.innerHTML = '';
  updateCounters();
  saveListToLocalStorage();
});

loadListFromLocalStorage();
updateCounters();
