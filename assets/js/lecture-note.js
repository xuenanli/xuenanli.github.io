(() => {
  const practice = document.querySelector("#practice");
  const exercises = Array.from(practice.querySelectorAll("#exercise-list .exercise"));
  if (exercises.length < 2) return;

  const controls = practice.querySelector(".practice-controls");
  const picker = controls.querySelector("select");
  const button = controls.querySelector("button");
  const status = practice.querySelector('[role="status"]');
  let remaining = new Set(exercises);
  let lastDraw;

  function show(selected) {
    exercises.forEach(exercise => {
      exercise.hidden = Boolean(selected && selected !== exercise);
      exercise.querySelectorAll("details[open]").forEach(detail => { detail.open = false; });
    });
    if (selected) remaining.delete(selected);
    picker.value = selected ? selected.id : "all";
    button.querySelector("span").textContent = selected ? "Try another problem" : "Random problem";
    status.textContent = picker.selectedOptions[0].textContent;
  }

  function draw() {
    if (!remaining.size) remaining = new Set(exercises);
    const previous = document.getElementById(picker.value) || lastDraw;
    const choices = Array.from(remaining).filter(exercise => exercise !== previous);
    lastDraw = choices[Math.floor(Math.random() * choices.length)];
    show(lastDraw);
  }

  picker.addEventListener("change", () => show(document.getElementById(picker.value)));
  button.addEventListener("click", draw);
  draw();
  controls.hidden = false;
})();
