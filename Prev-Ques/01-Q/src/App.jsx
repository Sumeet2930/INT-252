import React from "react";
import UserProfileCard from "./components/UserProfileCard";

const App = () => {

  const handleManageUsers = () => {
    alert("Navigating to User Management Panel");
  };

  return (
    <div style={{ padding: "40px" }}>
      {/* Admin Example */}
      <UserProfileCard
        name="Sumeet Kumar Sahoo"
        email="admin@example.com"
        role="admin"
        onManageUsers={handleManageUsers}
      />

      <br /><br />

      {/* Regular User Example */}
      <UserProfileCard
        name="Rahul Verma"
        email="rahul@example.com"
        role="user"
      />
    </div>
  );
};

export default App;
