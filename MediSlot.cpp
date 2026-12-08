
#include <iostream>
#include <string>
using namespace std;

class Doctor {
public:
    int id;
    string name;
    string specialization;
    double fee;

    void display() {
        cout << "\nDoctor ID: " << id;
        cout << "\nName: " << name;
        cout << "\nSpecialization: " << specialization;
        cout << "\nConsultation Fee: Rs." << fee << endl;
    }
};

class Appointment {
public:
    int appointmentNo;
    string patientName;
    string doctorName;
    string date;
    string timeSlot;
    string visitType;
    string status;

    void bookAppointment() {
        cout << "\nEnter Appointment Number: ";
        cin >> appointmentNo;

        cin.ignore();

        cout << "Enter Patient Name: ";
        getline(cin, patientName);

        cout << "Enter Doctor Name: ";
        getline(cin, doctorName);

        cout << "Enter Date (DD/MM/YYYY): ";
        getline(cin, date);

        cout << "Enter Time Slot: ";
        getline(cin, timeSlot);

        cout << "Enter Visit Type (in-person/video): ";
        getline(cin, visitType);

        status = "booked";

        cout << "\nAppointment Booked Successfully!\n";
    }

    void displayAppointment() {
        cout << "\n------ APPOINTMENT DETAILS ------";
        cout << "\nAppointment No: " << appointmentNo;
        cout << "\nPatient: " << patientName;
        cout << "\nDoctor: " << doctorName;
        cout << "\nDate: " << date;
        cout << "\nTime: " << timeSlot;
        cout << "\nVisit Type: " << visitType;
        cout << "\nStatus: " << status << endl;
    }
};

int main() {
    Doctor d1 = {1, "Dr. Patel", "Cardiology", 500};

    Appointment appointment;

    int choice;

    cout << "\n================================";
    cout << "\n       MEDISLOT CLINIC";
    cout << "\n   Appointment Booking System";
    cout << "\n================================";

    do {
        cout << "\n\n1. View Doctor";
        cout << "\n2. Book Appointment";
        cout << "\n3. View Appointment";
        cout << "\n4. Exit";

        cout << "\nEnter Choice: ";
        cin >> choice;

        switch (choice) {
        case 1:
            d1.display();
            break;

        case 2:
            appointment.bookAppointment();
            break;

        case 3:
            appointment.displayAppointment();
            break;

        case 4:
            cout << "\nThank you for using MediSlot!";
            break;

        default:
            cout << "\nInvalid Choice!";
        }

    } while (choice != 4);

    return 0;
}
