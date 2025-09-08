function UserCard({ name, age, city }) {
  return (
    <div style={{
      border: "1px solid gray",
      borderRadius: "10px",
      padding: "10px",
      margin: "10px",
      width: "200px"
    }}>
      <h2>{name}</h2>
      <p>Возраст: {age}</p>
      <p>Город: {city}</p>
    </div>
  );
}

export default UserCard;
