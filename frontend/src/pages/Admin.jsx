import { useEffect, useState } from "react";
import { api } from "../services/api";
import AdminHeader from "../components/AdminHeader";
import AppointmentCard from "../components/AppointmentCard";
import "../styles/pages/admin.css";

export default function Admin() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    async function loadAppointments() {
      const response = await api.get("/appointments");
      setAppointments(response.data);
    }

    loadAppointments();
  }, []);

  return (
    <div className="admin-container">
      <AdminHeader />

      <main className="appointments-list">
        {appointments.map((appointment) => (
          <AppointmentCard key={appointment.id} appointment={appointment} />
        ))}
      </main>
    </div>
  );
}
