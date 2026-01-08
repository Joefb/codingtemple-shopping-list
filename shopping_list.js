const shoppingList = document.getElementById('shopping-list');
const itemForm = document.getElementById('item-form');
const clearItems = document.getElementById('clear-completed');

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
  }
})

shoppingList.addEventListener('click', function (event) {
  if (event.target.tagName === 'LI') {
    event.target.classList.toggle('completed');
    updateCounters();
  }

  if (event.target.classList.contains('remove-btn')) {
    const li = event.target.parentElement;
    if (li.classList.contains('completed')) {
      li.remove();
      updateCounters();
    }
  }

})

clearItems.addEventListener('click', function () {
  const list = document.getElementById('shopping-list');
  list.innerHTML = '';
  updateCounters();
});

updateCounters();
