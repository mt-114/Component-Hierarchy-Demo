function Profile({ name, role, age }) {
    return (
      <div className="card">
        <h2>Profile Information</h2>
  
        <p>Name: {name}</p>
        <p>Role: {role}</p>
        <p>Age: {age}</p>
      </div>
    );
  }
  
  export default Profile;