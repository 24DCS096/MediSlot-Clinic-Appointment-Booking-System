
// ===================================
// MEDISLOT - JAVASCRIPT UTILITIES
// ===================================

// Allowed appointment time slots
export const timeSlots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30"
];

// Calculate consultation fee
export const calculateFee = (consultationFee, visitType) => {
  if (visitType === "video") {
    return Math.round(consultationFee * 0.8);
  }

  return consultationFee;
};

// Format date as DD/MM/YYYY
export const formatDate = (date) => {
  const d = new Date(date);

  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();

  return `${day}/${month}/${year}`;
};

// Appointment status colors
export const statusColors = {
  booked: "blue",
  "checked-in": "teal",
  "in-consultation": "orange",
  completed: "green",
  cancelled: "grey"
};

// Check whether appointment can be cancelled
export const canCancelAppointment = (status) => {
  return status === "booked";
};

// Validate appointment time slot
export const isValidTimeSlot = (timeSlot) => {
  return timeSlots.includes(timeSlot);
};

// Filter appointments
export const filterAppointments = (
  appointments,
  status,
  visitType
) => {
  return appointments.filter((appointment) => {
    return (
      (status === "All" || appointment.status === status) &&
      (visitType === "All" || appointment.visitType === visitType)
    );
  });
};
