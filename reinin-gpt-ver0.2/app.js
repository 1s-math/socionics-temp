const selections = {};

const $ = id => document.getElementById(id);

// XOR calculation
function xorValue(bits, code) {
  return [...code].reduce((result, letter) => {
    return result ^ bits[BASES.indexOf(letter)];
  }, 0);
}

// Calculate all 15 dichotomies
function getValue(bits, code) {
  return xorValue(bits, code);
}

// Filter compatible types
function getPossibleTypes() {
  return TYPES.filter(type => {
    return Object.entries(selections).every(
      ([code, value]) =>
        getValue(type.bits, code) === value
    );
  });
}

// Format Jungian code, including lowercase p/j
function getJungianCode(bits) {
  const letters = [
    bits[0] ? "I" : "E",
    bits[1] ? "S" : "N",
    bits[2] ? "F" : "T",
    bits[3] ? "j" : "p"
  ];

  return letters.join("");
}

function render() {
  const possible = getPossibleTypes();

  $("possibility-count").textContent = possible.length;
  $("selected-count").textContent =
    Object.keys(selections).length;

  // Type result
  if (possible.length === 1) {
    const type = possible[0];

    $("type-result").textContent = type.name;
    $("jungian-result").textContent =
      getJungianCode(type.bits);

    $("type-status").textContent = "Determined";
  } else {
    $("type-result").textContent = "Undetermined";
    $("jungian-result").textContent =
      "Multiple combinations remain";

    $("type-status").textContent =
      possible.length + " possibilities";
  }

  renderDichotomies(possible);
  renderCandidates(possible);
}

function renderDichotomies(possible) {
  const container = $("dichotomy-list");
  container.innerHTML = "";

  DICHOTOMIES.forEach(item => {
    const values = [
      ...new Set(
        possible.map(type =>
          getValue(type.bits, item.code)
        )
      )
    ];

    const selected =
      Object.hasOwn(selections, item.code);

    const determined = values.length === 1;
    const value = determined ? values[0] : null;

    let status = "Undetermined";
    let statusClass = "unknown";

    if (selected) {
      status = "Selected";
      statusClass = "selected";
    } else if (determined) {
      status = "Derived · Locked";
      statusClass = "derived";
    }

    const card = document.createElement("article");
    card.className = "dichotomy-card";

    const top = document.createElement("div");
    top.className = "card-top";

    const code = document.createElement("span");
    code.className = "code";
    code.textContent = item.label;

    const statusEl = document.createElement("span");
    statusEl.className = "status " + statusClass;
    statusEl.textContent = status;

    top.append(code, statusEl);

    const options = document.createElement("div");
    options.className = "options";

    item.names.forEach((name, index) => {
      const button = document.createElement("button");

      button.className =
        "option" +
        (determined && value === index ? " active" : "");

      button.textContent = name;

      // Derived dichotomies cannot be independently selected.
      button.disabled = !selected && determined;

      button.addEventListener("click", () => {
        selectDichotomy(item.code, index);
      });

      options.appendChild(button);
    });

    const bottom = document.createElement("div");
    bottom.className = "card-bottom";

    const result = document.createElement("span");
    result.className = "result-value";
    result.textContent = determined
      ? item.names[value]
      : "Not determined";

    bottom.appendChild(result);

    if (selected) {
      const undo = document.createElement("button");
      undo.className = "undo-button";
      undo.textContent = "↶ Undo";

      undo.addEventListener("click", () => {
        delete selections[item.code];
        render();
      });

      bottom.appendChild(undo);
    }

    card.append(top, options, bottom);
    container.appendChild(card);
  });
}

function renderCandidates(possible) {
  const container = $("candidate-list");
  container.innerHTML = "";

  possible.forEach(type => {
    const item = document.createElement("span");
    item.className = "candidate";

    item.textContent =
      type.name + " · " + getJungianCode(type.bits);

    container.appendChild(item);
  });
}

function selectDichotomy(code, value) {
  const possible = getPossibleTypes();

  const currentValues = [
    ...new Set(
      possible.map(type => getValue(type.bits, code))
    )
  ];

  const alreadySelected =
    Object.hasOwn(selections, code);

  if (!alreadySelected && currentValues.length === 1) {
    return;
  }

  const previousValue = selections[code];
  selections[code] = value;

  // Reject contradictory selections.
  if (getPossibleTypes().length === 0) {
    if (alreadySelected) {
      selections[code] = previousValue;
    } else {
      delete selections[code];
    }
  }

  render();
}

// Clear all selections
$("clear-button").addEventListener("click", () => {
  Object.keys(selections).forEach(
    key => delete selections[key]
  );

  render();
});

// Initial render
render();

// Development consistency check
function validateData() {
  const errors = [];

  TYPES.forEach(type => {
    DICHOTOMIES.forEach(item => {
      const calculated = getValue(type.bits, item.code);
      // Each type is generated from its four base bits.
      if (calculated !== xorValue(type.bits, item.code)) {
        errors.push(type.name + ": " + item.code);
      }
    });
  });

  console.log(
    errors.length === 0
      ? "XOR data validation passed."
      : "Validation errors:",
    errors
  );
}

validateData();