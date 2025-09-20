document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("reminderForm");
    const msg = document.getElementById("responseMessage");
    const tableBody = document.querySelector("#remindersTable tbody");

    // Fetch and display all reminders
    function loadReminders() {
        fetch("/api/reminders")
            .then(res => res.json())
            .then(data => {
                tableBody.innerHTML = "";
                data.forEach(reminder => {
                    const row = document.createElement("tr");
                    row.innerHTML = `
                        <td>${reminder.id}</td>
                        <td>${reminder.petName}</td>
                        <td>${reminder.activity}</td>
                        <td>${reminder.date}</td>
                        <td>${reminder.time}</td>
                        <td>
                            <button onclick="deleteReminder(${reminder.id})">Delete</button>
                            <button onclick="editReminder(${reminder.id})">Edit</button>
                        </td>
                    `;
                    tableBody.appendChild(row);
                });
            });
    }

    // Save new reminder
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const data = {
            petName: document.getElementById("petName").value,
            activity: document.getElementById("activity").value,
            date: document.getElementById("date").value,
            time: document.getElementById("time").value
        };
        fetch("/api/reminders", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        })
            .then(res => res.json())
            .then(resData => {
                msg.innerText = resData.message;
                msg.style.color = resData.success ? "green" : "red";
                if (resData.success) {
                    form.reset();
                    loadReminders();
                }
            });
    });

    // Delete reminder
    window.deleteReminder = function (id) {
        fetch(`/api/reminders/${id}`, { method: "DELETE" })
            .then(res => res.json())
            .then(resData => {
                msg.innerText = resData.message;
                msg.style.color = resData.success ? "green" : "red";
                loadReminders();
            });
    };
	// Smooth scrolling for all anchor links that start with '#'
	document.querySelectorAll('a[href^="#"]').forEach(anchor => {
	    anchor.addEventListener("click", function (e) {
	        e.preventDefault();
	        document.querySelector(this.getAttribute("href")).scrollIntoView({
	            behavior: "smooth"
	        });
	    });
	});

    // Edit reminder (basic version: loads into form for editing)
    window.editReminder = function (id) {
        fetch(`/api/reminders/${id}`)
            .then(res => res.json())
            .then(data => {
                document.getElementById("petName").value = data.petName;
                document.getElementById("activity").value = data.activity;
                document.getElementById("date").value = data.date;
                document.getElementById("time").value = data.time;

                // Change form submit to update mode
                form.onsubmit = function (e) {
                    e.preventDefault();
                    const updatedData = {
                        petName: document.getElementById("petName").value,
                        activity: document.getElementById("activity").value,
                        date: document.getElementById("date").value,
                        time: document.getElementById("time").value
                    };
                    fetch(`/api/reminders/${id}`, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(updatedData)
                    })
                        .then(res => res.json())
                        .then(resData => {
                            msg.innerText = resData.message;
                            msg.style.color = resData.success ? "green" : "red";
                            form.reset();
                            loadReminders();
                            // Reset form submit behavior to create mode
                            form.onsubmit = arguments.callee;
                        });
                };
            });
    };
	// Reveal elements as they appear in viewport
	const faders = document.querySelectorAll(".fade-in");

	function checkVisibility() {
	    const triggerBottom = window.innerHeight * 0.85;
	    faders.forEach(fader => {
	        const boxTop = fader.getBoundingClientRect().top;
	        if (boxTop < triggerBottom) {
	            fader.classList.add("visible");
	        }
	    });
	}

	window.addEventListener("scroll", checkVisibility);
	window.addEventListener("load", checkVisibility);
	
	document.addEventListener("DOMContentLoaded", () => {
	    const faders = document.querySelectorAll(".fade-in");
	    const checkVisibility = () => {
	        const triggerBottom = window.innerHeight * 0.85;
	        faders.forEach(el => {
	            if (el.getBoundingClientRect().top < triggerBottom) {
	                el.classList.add("visible");
	            }
	        });
	    };
	    window.addEventListener("scroll", checkVisibility);
	    checkVisibility();
	});

    // Initial load
    loadReminders();
});
