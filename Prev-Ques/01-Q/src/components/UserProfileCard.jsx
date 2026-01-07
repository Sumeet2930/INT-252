import "./UserProfileCard.css";

const UserProfileCard = ({ name, email, role, onManageUsers }) => {
  
    let title;
  
  if (role === "admin") {
    title = "Admin Profile";
  } else {
    title = "User Profile";
  }

  let adminSection = null;
  if (role === "admin") {
    adminSection = (
      <div className="admin-section">
        <p className="admin-text">Admin Access Granted</p>

        <button className="manage-btn" onClick={onManageUsers}>
          Manage Users
        </button>
      </div>
    );
  }

  return (
    <div className="profile-card">
      <h2 className="profile-title">{title}</h2>

      <div className="profile-info">
        <p><strong>Name:</strong> {name}</p>
        <p><strong>Email:</strong> {email}</p>
        <p><strong>Role:</strong> {role}</p>
      </div>

      {adminSection}

    </div>
  );
};

export default UserProfileCard;
