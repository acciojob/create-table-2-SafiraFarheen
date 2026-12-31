function createTable() {
  const rowsInput = prompt("Input number of rows");
  const colsInput = prompt("Input number of columns");

  // Ignore if user cancels or enters non-numeric values
  if (
    rowsInput === null ||
    colsInput === null ||
    rowsInput.trim() === "" ||
    colsInput.trim() === "" ||
    isNaN(rowsInput) ||
    isNaN(colsInput)
  ) {
    return;
  }

  const rn = parseInt(rowsInput, 10);
  const cn = parseInt(colsInput, 10);

  // If either value is 0 or negative, show an alert and do not create the table
  if (rn <= 0 || cn <= 0) {
    alert("Please enter positive numbers greater than 0.");
    return;
  }

  const table = document.getElementById("myTable");
  table.innerHTML = ""; // Clear any previous table content

  for (let i = 0; i < rn; i++) {
    const row = table.insertRow(i);
    for (let j = 0; j < cn; j++) {
      const cell = row.insertCell(j);
      cell.textContent = `Row-${i} Column-${j}`;
    }
  }
}
