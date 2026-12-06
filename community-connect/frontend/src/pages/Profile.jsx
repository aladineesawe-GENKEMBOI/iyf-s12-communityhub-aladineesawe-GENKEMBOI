import { useEffect, useState } from "react";
import API from "../services/api";

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    bio: "",
  });

  const [message, setMessage] = useState("");

  useEffect(() => {
    API.get("/profile")
      .then((response) => {
        setProfile(response.data);
      })
      .catch(() => {
        setMessage("Unable to load profile.");
      });
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      const response = await API.put("/profile", {
        name: profile.name,
        bio: profile.bio,
      });

      setProfile(response.data.user);
      setMessage("Profile updated successfully!");
    } catch {
      setMessage("Profile update failed.");
    }
  };

  return (
    <div className="profile-page">
      <h1>My Profile</h1>

      <form onSubmit={updateProfile}>
        <label>Full Name</label>
        <input
          name="name"
          value={profile.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input value={profile.email} disabled />

        <label>About Me</label>
        <textarea
          name="bio"
          value={profile.bio || ""}
          onChange={handleChange}
          placeholder="Tell the community about yourself..."
        />

        <button type="submit">Save Changes</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default Profile;