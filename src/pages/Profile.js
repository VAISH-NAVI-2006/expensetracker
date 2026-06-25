import React from "react";
import "./Profile.css";

function Profile() {
  return (
    <div className="profile">

      <div className="profile-card">
        <h2>User Profile</h2>

        <img
          src="https://via.placeholder.com/120"
          alt="profile"
        />

        <h3>Vaishnavi</h3>
        <p>vaishnavi@gmail.com</p>

        <button>Update Profile</button>
      </div>

    </div>
  );
}

export default Profile;