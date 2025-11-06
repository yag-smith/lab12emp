function CharacterCard({ character }) {
  const { name, image, status, species } = character;

  return (
    <div className="col">
      <div className="card shadow-sm">
        <img
          src={image}
          alt={name}
          style={{ height: "250px", objectFit: "cover" }}
        />
        <div className="card-body text-center">
          <h5 className="card-title">{name}</h5>
          <p className="card-text">{status} - {species}</p>
        </div>
      </div>
    </div>
  );
}

export default CharacterCard;
