
#include <iostream>
#include <vector>
#include <string>
#include <limits>
using namespace std;

struct Appointment {
    int id;
    string name, email, phone;
    string service, date, time, status;
};

vector<Appointment> appointments;
int nextId = 1001;

void bookAppointment() {
    Appointment a;
    a.id = nextId++;

    cin.ignore(numeric_limits<streamsize>::max(), '\n');

    cout << "\nEnter Client Name: ";
    getline(cin, a.name);

    cout << "Enter Email: ";
    getline(cin, a.email);

    cout << "Enter Phone: ";
    getline(cin, a.phone);

    if (a.phone.length() != 10) {
        cout << "Invalid phone number!\n";
        return;
    }

    cout << "Enter Service: ";
    getline(cin, a.service);

    cout << "Enter Date (YYYY-MM-DD): ";
    getline(cin, a.date);

    cout << "Enter Time: ";
    getline(cin, a.time);

    for (const auto& x : appointments) {
        if (x.date == a.date &&
            x.time == a.time &&
            x.status == "Confirmed") {
            cout << "Time slot already booked!\n";
            return;
        }
    }

    a.status = "Confirmed";
    appointments.push_back(a);

    cout << "\nAppointment booked successfully!";
    cout << "\nBooking ID: " << a.id << endl;
}

void viewAppointments() {
    if (appointments.empty()) {
        cout << "\nNo appointments available.\n";
        return;
    }

    for (const auto& a : appointments) {
        cout << "\nID: " << a.id;
        cout << "\nName: " << a.name;
        cout << "\nEmail: " << a.email;
        cout << "\nPhone: " << a.phone;
        cout << "\nService: " << a.service;
        cout << "\nDate: " << a.date;
        cout << "\nTime: " << a.time;
        cout << "\nStatus: " << a.status << "\n";
    }
}

void cancelAppointment() {
    int id;
    cout << "\nEnter Appointment ID: ";
    cin >> id;

    for (auto& a : appointments) {
        if (a.id == id && a.status == "Confirmed") {
            a.status = "Cancelled";
            cout << "Appointment cancelled!\n";
            return;
        }
    }

    cout << "Appointment not found!\n";
}

int main() {
    int choice;

    do {
        cout << "\n===== MEDISLOT SYSTEM =====";
        cout << "\n1. Book Appointment";
        cout << "\n2. View Appointments";
        cout << "\n3. Cancel Appointment";
        cout << "\n4. Exit";
        cout << "\nEnter Choice: ";

        if (!(cin >> choice)) {
            cin.clear();
            cin.ignore(numeric_limits<streamsize>::max(), '\n');
            cout << "Invalid input!\n";
            continue;
        }

        switch (choice) {
            case 1: bookAppointment(); break;
            case 2: viewAppointments(); break;
            case 3: cancelAppointment(); break;
            case 4: cout << "Thank you for using MediSlot!\n"; break;
            default: cout << "Invalid choice!\n";
        }

    } while (choice != 4);

    return 0;
}
