import { useEffect, useState } from "react";
import "./App.css";

type Doctor = {
  id: number;
  full_name: string;
  experience_years: number;
  status: string;
  consultation_fee: number;
};



function App() {
  const [doctors, setDoctors] =
    useState<Doctor[]>([]);

  const [fullName, setFullName] =
    useState("");

  const [experience, setExperience] =
    useState("");

  const [status, setStatus] =
    useState("");

  const [fee, setFee] =
    useState("");

  useEffect(() => {
    fetch(
      "http://127.0.0.1:8000/api/doctors/"
    )
      .then((res) => res.json())
      .then((data) => setDoctors(data));
  }, []);

  const createDoctor = async () => {
    await fetch(
      "http://127.0.0.1:8000/api/doctors/",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          full_name: fullName,
          experience_years:
            Number(experience),
          status: status,
          consultation_fee:
            Number(fee),
        }),
      }
    );

    window.location.reload();
  };

  const deleteDoctor = async (
    id: number
  ) => {
    await fetch(
      `http://127.0.0.1:8000/api/doctors/${id}`,
      {
        method: "DELETE",
      }
    );

    window.location.reload();
  };

  return (
    <div className="container">
      <h1 className="title">
        Clinic Doctors
      </h1>

      <div className="form">
        <input
          className="input"
          placeholder="Full name"
          value={fullName}
          onChange={(e) =>
            setFullName(e.target.value)
          }
        />

        <input
          className="input"
          placeholder="Experience"
          value={experience}
          onChange={(e) =>
            setExperience(e.target.value)
          }
        />

        <input
          className="input"
          placeholder="Status"
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        />

        <input
          className="input"
          placeholder="Fee"
          value={fee}
          onChange={(e) =>
            setFee(e.target.value)
          }
        />

        <button
          className="button"
          onClick={createDoctor}
        >
          Add Doctor
        </button>
      </div>

      {doctors.map((doctor) => (
        <div
          key={doctor.id}
          className="card"
        >
          <h2>{doctor.full_name}</h2>

          <p>
            Experience:
            {doctor.experience_years}
          </p>

          <p>
            Status:
            {doctor.status}
          </p>

          <p>
            Fee:
            {doctor.consultation_fee}
          </p>

          <button
            className="button"
            onClick={() =>
              deleteDoctor(doctor.id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;