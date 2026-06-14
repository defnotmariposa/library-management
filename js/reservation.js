document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("reservationForm");
    const bookList = document.getElementById("bookList");

    // Safety check
    if (!form || !bookList) {
        console.error("Reservation form or book list not found");
        return;
    }

    // Form submit
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        alert("Reservation submitted successfully.");
        form.reset();

        // Reset book fields to only one input
        bookList.innerHTML = `
            <input type="text"
                   class="form-control mb-2 book-input"
                   placeholder="Enter book title"
                   required>
        `;
    });

    // Add book field function (global)
    window.addBookField = function () {
        const input = document.createElement("input");
        input.type = "text";
        input.className = "form-control mb-2 book-input";
        input.placeholder = "Enter book title";
        input.required = true;

        bookList.appendChild(input);
    };

});
