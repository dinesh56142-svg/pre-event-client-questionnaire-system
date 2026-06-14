import { useState } from "react";
import axios from "axios";

function Questionnaire() {
  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
    email: "",
    event_type: "",
    event_date: "",
    venue: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/questionnaire",
        formData
      );

      alert(response.data.message);

      setFormData({
        full_name: "",
        phone: "",
        email: "",
        event_type: "",
        event_date: "",
        venue: "",
      });
    } catch (error) {
      console.error(error);
      alert("Error submitting form");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Client Questionnaire Form</h1>

      <form onSubmit={handleSubmit}>
        <br />

        <input
          type="text"
          name="full_name"
          placeholder="Full Name"
          value={formData.full_name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="event_type"
          placeholder="Event Type"
          value={formData.event_type}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="date"
          name="event_date"
          value={formData.event_date}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="venue"
          placeholder="Venue"
          value={formData.venue}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Submit
        </button>
      </form>
    </div>
  );
}

export default Questionnaire;