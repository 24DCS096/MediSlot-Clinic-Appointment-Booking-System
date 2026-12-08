
const getData = key =>
    JSON.parse(localStorage.getItem(key) || "[]");

const saveData = (key, data) =>
    localStorage.setItem(key, JSON.stringify(data));

const today = new Date();
const todayString = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

// CLIENT REGISTRATION
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim();
        const phone = document.getElementById("regPhone").value.trim();
        const password = document.getElementById("regPassword").value;

        const users = getData("mediUsers");

        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Enter a valid phone number.");
            return;
        }

        if (users.some(u => u.email === email)) {
            alert("Email already registered.");
            return;
        }

        // Demonstration only: real applications must hash
        // passwords on a secure server.
        users.push({name, email, phone, password});
        saveData("mediUsers", users);

        alert("Registration successful!");
        window.location.href = "login.html";
    });
}

// CLIENT LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        const users = getData("mediUsers");

        const user = users.find(u =>
            u.email === email && u.password === password
        );

        if (!user) {
            document.getElementById("loginMessage").textContent =
                "Invalid email or password.";
            return;
        }

        localStorage.setItem("mediCurrentUser", email);

        alert("Login successful!");
        window.location.href = "booking.html";
    });
}

// BOOK APPOINTMENT
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
    const dateInput = document.getElementById("bookDate");
    dateInput.min = todayString;

    const params = new URLSearchParams(window.location.search);
    const selectedService = params.get("service");

    if (selectedService) {
        document.getElementById("bookService").value = selectedService;
    }

    const currentEmail = localStorage.getItem("mediCurrentUser");
    const currentUser = getData("mediUsers").find(
        u => u.email === currentEmail
    );

    if (currentUser) {
        document.getElementById("bookName").value = currentUser.name;
        document.getElementById("bookEmail").value = currentUser.email;
        document.getElementById("bookPhone").value = currentUser.phone;
    }

    bookingForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const name = document.getElementById("bookName").value.trim();
        const email = document.getElementById("bookEmail").value.trim();
        const phone = document.getElementById("bookPhone").value.trim();
        const service = document.getElementById("bookService").value;
        const date = dateInput.value;
        const time = document.getElementById("bookTime").value;
        const message = document.getElementById("bookMessage").value.trim();

        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Enter a valid 10-digit phone number.");
            return;
        }

        if (date < todayString) {
            alert("Select a future date.");
            return;
        }

        const appointments = getData("mediAppointments");

        const occupied = appointments.some(a =>
            a.date === date &&
            a.time === time &&
            a.status === "Confirmed"
        );

        if (occupied) {
            alert("This time slot is already booked.");
            return;
        }

        appointments.push({
            id: Date.now(),
            name, email, phone, service,
            date, time, message,
            status: "Confirmed"
        });

        saveData("mediAppointments", appointments);

        alert("Appointment booked successfully!");
        bookingForm.reset();
        window.location.href = "appointments.html";
    });
}

// DISPLAY APPOINTMENTS
function renderAppointments(container, admin = false) {
    if (!container) return;

    const currentEmail = localStorage.getItem("mediCurrentUser");

    let appointments = getData("mediAppointments");

    if (!admin) {
        appointments = appointments.filter(
            a => a.email === currentEmail
        );
    }

    container.replaceChildren();

    if (appointments.length === 0) {
        container.textContent = "No appointments found.";
        return;
    }

    appointments.forEach(a => {
        const card = document.createElement("div");
        card.className = "appointment-card";

        const details = {
            "Booking ID": a.id,
            "Client": a.name,
            "Email": a.email,
            "Phone": a.phone,
            "Service": a.service,
            "Date": a.date,
            "Time": a.time,
            "Status": a.status,
            "Message": a.message || "None"
        };

        Object.entries(details).forEach(([key, value]) => {
            const p = document.createElement("p");
            const strong = document.createElement("strong");
            strong.textContent = key + ": ";
            p.append(strong, document.createTextNode(String(value)));
            card.appendChild(p);
        });

        if (a.status === "Confirmed") {
            const btn = document.createElement("button");
            btn.className = "cancel-btn";
            btn.textContent = "Cancel Appointment";

            btn.addEventListener("click", () => {
                if (!confirm("Cancel this appointment?")) return;

                const all = getData("mediAppointments");
                const appointment = all.find(x => x.id === a.id);

                if (appointment) {
                    appointment.status = "Cancelled";
                    saveData("mediAppointments", all);
                    renderAppointments(container, admin);
                    updateAdminCounts();
                }
            });

            card.appendChild(btn);
        }

        container.appendChild(card);
    });
}

renderAppointments(
    document.getElementById("appointmentList")
);

renderAppointments(
    document.getElementById("adminAppointments"),
    true
);

// ADMIN STATISTICS
function updateAdminCounts() {
    const all = getData("mediAppointments");

    const total = document.getElementById("totalCount");
    const confirmed = document.getElementById("confirmedCount");
    const cancelled = document.getElementById("cancelledCount");

    if (total) total.textContent = all.length;
    if (confirmed) confirmed.textContent =
        all.filter(a => a.status === "Confirmed").length;
    if (cancelled) cancelled.textContent =
        all.filter(a => a.status === "Cancelled").length;
}

updateAdminCounts();
