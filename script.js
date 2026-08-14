const skills = [
  ["Acrobacia", "AGI", "+5", "1"],
  ["Adestramento", "PRE", "+0", "—"],
  ["Artes", "PRE", "+0", "—"],
  ["Atletismo", "FOR", "+0", "—"],
  ["Atualidades", "INT", "+5", "1"],
  ["Ciências", "INT", "+5", "1"],
  ["Crime", "AGI", "+0", "—"],
  ["Diplomacia", "PRE", "+0", "—"],
  ["Enganação", "PRE", "+0", "—"],
  ["Fortitude", "VIG", "+5", "1"],
  ["Furtividade", "AGI", "+5", "1"],
  ["Iniciativa", "AGI", "+0", "—"],
  ["Intimidação", "PRE", "+0", "—"],
  ["Intuição", "PRE", "+0", "—"],
  ["Investigação", "INT", "+5", "1"],
  ["Luta", "FOR", "+5", "1"],
  ["Medicina", "INT", "+0", "—"],
  ["Ocultismo", "INT", "+0", "—"],
  ["Percepção", "PRE", "+5", "1"],
  ["Pilotagem", "AGI", "+0", "—"],
  ["Pontaria", "AGI", "+5", "1"],
  ["Profissão", "INT", "+0", "—"],
  ["Reflexos", "AGI", "+0", "—"],
  ["Religião", "PRE", "+0", "—"],
  ["Sobrevivência", "INT", "+0", "—"],
  ["Tática", "INT", "+0", "—"],
  ["Tecnologia", "INT", "+0", "—"],
  ["Vontade", "PRE", "+0", "—"],
];
const skillList = document.querySelector("#skillList");
skills.forEach(([name, attr, bonus, trained], i) => {
  skillList.insertAdjacentHTML(
    "beforeend",
    `<div class="skill"><label><input type="checkbox" data-save data-key="skill-${i}-check" ${trained === "1" ? "checked" : ""}>${name}</label><span>${attr}</span><input data-save data-key="skill-${i}-bonus" value="${bonus}"><input data-save data-key="skill-${i}-trained" value="${trained}"><input data-save data-key="skill-${i}-other" value="—"></div>`
  );
});
const attacks = [
  ["Machete", "1d20+5", "1d6", "Crit. 2x"],
  ["Revólver", "2d20+5", "2d6", "Crit. 19/3x"],
  ["", "", "", ""],
  ["", "", "", ""],
  ["", "", "", ""],
];
const attackList = document.querySelector("#attackList");
attacks.forEach((attack, i) =>
  attackList.insertAdjacentHTML(
    "beforeend",
    `<div class="attack">${attack.map((value, j) => `<input data-save data-key="attack-${i}-${j}" value="${value}">`).join("")}</div>`
  )
);
const storageKey = "ficha-ordem-paranormal";
const fields = () => [...document.querySelectorAll("[data-save]")];
function saveForm(showMessage = true) {
  const data = {};
  fields().forEach(
    (field, index) =>
      (data[field.dataset.key || `field-${index}`] =
        field.type === "checkbox" ? field.checked : field.value)
  );
  localStorage.setItem(storageKey, JSON.stringify(data));
  if (showMessage) {
    const button = document.querySelector("#saveBtn");
    const original = button.textContent;
    button.textContent = "FICHA SALVA";
    setTimeout(() => (button.textContent = original), 1500);
  }
}
function loadForm() {
  const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
  fields().forEach((field, index) => {
    const key = field.dataset.key || `field-${index}`;
    if (saved[key] !== undefined)
      field.type === "checkbox"
        ? (field.checked = saved[key])
        : (field.value = saved[key]);
  });
}
document
  .querySelector("#saveBtn")
  .addEventListener("click", () => saveForm(true));
document
  .querySelector("#printBtn")
  .addEventListener("click", () => window.print());
document.addEventListener("input", event => {
  if (event.target.matches("[data-save]")) saveForm(false);
});
loadForm();
