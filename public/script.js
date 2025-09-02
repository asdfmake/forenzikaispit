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