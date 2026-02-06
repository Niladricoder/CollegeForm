document.querySelector("#submit").addEventListener("click", async (e) => {
    e.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const section = document.querySelector("#section").value.trim();
    const roll = document.querySelector("#roll").value.trim();
    const year = document.querySelector("#year").value.trim();

    if (!name || !section || !roll || !year) {
        alert("All fields are required.");
        return;
    }

    try {
        const res = await fetch("http://localhost:3000/add-user", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, section, roll, year })
        });

        if (!res.ok) {
            alert("Failed to submit form");
            return;
        }

        const data = await res.json();
        console.log(data);

        alert("Submitted successfully!");
        location.reload(); // optional
    } catch (err) {
        console.error(err);
        alert("Network error");
    }
});