// Data storage
let habits = [];
const HABITS_KEY = 'habitTrackerHabits';

// Elements
const habitInputEl = document.getElementById('habit-input');
const addHabitBtn = document.getElementById('add-habit-btn');
const habitListEl = document.getElementById('habit-list');
const statsTextEl = document.getElementById('stats-text');

// Load habits from localStorage
function loadHabits() {
  const saved = localStorage.getItem(HABITS_KEY);
  habits = saved ? JSON.parse(saved) : [];
}

// Save habits to localStorage
function saveHabits() {
  localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
}

// Update progress text
function updateStats() {
  const total = habits.length;
  const done = habits.filter(h => h.completed).length;
  statsTextEl.textContent = `${done} / ${total} habits completed`;
}

// Render list of habits
function renderHabits() {
  habitListEl.innerHTML = '';

  habits.forEach(habit => {
    const li = document.createElement('li');

    const label = document.createElement('label');
    label.textContent = habit.name;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = habit.completed;

    checkbox.addEventListener('change', () => {
      habit.completed = checkbox.checked;
      saveHabits();
      updateStats();
    });

    li.appendChild(label);
    li.appendChild(checkbox);
    habitListEl.appendChild(li);
  });

  updateStats();
}

// Add new habit
function addHabit() {
  const name = habitInputEl.value.trim();
  if (!name) return;

  habits.push({
    id: Date.now(),
    name,
    completed: false
  });

  habitInputEl.value = '';
  saveHabits();
  renderHabits();
}

// Button click
addHabitBtn.addEventListener('click', addHabit);

// Optional: press Enter to add
habitInputEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addHabit();
  }
});

// Initialize
loadHabits();
renderHabits();
