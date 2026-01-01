// 1. Handle Form Submission
document.getElementById('donorForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value;
    const bloodGroup = document.getElementById('bloodGroup').value;
    const age = document.getElementById('age').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message');

    // 2. JavaScript Validation (Interactivity)
    if (age < 18 || age > 65) {
        message.innerHTML = `<p style="color: #d32f2f; margin-top: 10px;">❌ Sorry, donors must be between 18 and 65 years old.</p>`;
        return;
    }

    // 3. Dynamic Action: Add to Table
    const tableBody = document.getElementById('donorTableBody');
    const newRow = document.createElement('tr');
    newRow.className = "new-row"; // Trigger CSS animation

    newRow.innerHTML = `
        <td>${name}</td>
        <td><span class="blood-badge">${bloodGroup}</span></td>
        <td>${phone}</td>
        <td><span class="status available">Available</span></td>
    `;

    tableBody.prepend(newRow); // Add new registration to the top

    // 4. Success Feedback
    message.innerHTML = `<p style="color: #2e7d32; margin-top: 10px;">✅ Thank you, ${name}! You are registered successfully.</p>`;
    
    // Reset form fields
    this.reset();
});

// 5. Search/Filter Logic
function filterDonors() {
    let input = document.getElementById('searchInput').value.toUpperCase();
    let rows = document.getElementById('donorTableBody').getElementsByTagName('tr');

    for (let i = 0; i < rows.length; i++) {
        let bloodCol = rows[i].getElementsByTagName('td')[1]; // Blood group column
        if (bloodCol) {
            let textValue = bloodCol.textContent || bloodCol.innerText;
            if (textValue.toUpperCase().indexOf(input) > -1) {
                rows[i].style.display = "";
            } else {
                rows[i].style.display = "none";
            }
        }
    }
}