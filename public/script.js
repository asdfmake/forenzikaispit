// Fetch and display logs based on keyword
document.getElementById('fetchLogsButton').addEventListener('click', async () => {
    const keyword = document.getElementById('keywordInput').value;
    const response = await fetch(`/logs?keyword=${encodeURIComponent(keyword)}`);
    const logs = await response.json();
    const container = document.getElementById('logOutput');

    logs.forEach(logFile => {
        // Create table
        const table = document.createElement("table");

        // File header row
        const headerRow = document.createElement("tr");
        const headerCell = document.createElement("th");
        headerCell.colSpan = 1;
        headerCell.className = "file-header";
        headerCell.textContent = logFile.file;
        headerRow.appendChild(headerCell);
        table.appendChild(headerRow);

        // Add matches as rows
        logFile.matches.forEach(match => {
            const row = document.createElement("tr");
            const cell = document.createElement("td");
            cell.textContent = match;
            row.appendChild(cell);
            table.appendChild(row);
        });

        // Append table for this file
        container.appendChild(table);
    });

});

// Add checkboxes for available folders
async function renderFoldersCheckboxes() {
  let dirOptions = await fetch('/getDirs').then(res => res.json());
  const container = document.getElementById("foldersCheckboxes");
  container.innerHTML = "<label>Select folders:</label><br>";
  dirOptions.forEach(folder => {
    const id = `folder${folder}`;
    container.innerHTML += `
      <input type="checkbox" id="${id}" name="folders" value="${folder}">
      <label for="${id}">${folder}</label><br>
    `;
  });
}
renderFoldersCheckboxes();

document.getElementById('getSelectedFoldersButton').addEventListener('click', () => {
  const selected = Array.from(document.querySelectorAll('input[name="folders"]:checked'))
    .map(cb => cb.value);
});

document.getElementById('addFolderButton').addEventListener('click', async () => {
  const newFolder = document.getElementById('newFolderInput').value;
  if (newFolder) {
    const response = await fetch('/addLogsDir', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ dirPath: newFolder })
    });
    if (response.ok) {
      alert('Folder added successfully');
      document.getElementById('newFolderInput').value = '';
      renderFoldersCheckboxes();
    } else {
      alert('Failed to add folder');
    }
  }
});

document.getElementById('removeFolderButton').addEventListener('click', async () => {
  const selected = Array.from(document.querySelectorAll('input[name="folders"]:checked'))
    .map(cb => cb.value);
  if (selected.length > 0) {
    for (const folder of selected) {
      const response = await fetch('/removeLogsDir', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dirPath: folder })
      });
      if (!response.ok) {
        alert(`Failed to remove folder: ${folder}`);
        return;
      }
    }
    alert('Selected folders removed successfully');
    renderFoldersCheckboxes();
  } else {
    alert('No folders selected for removal');
  }
});