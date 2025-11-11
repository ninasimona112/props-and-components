function Profile({
  name,
  imageId,
  profession,
  awardsCount,
  awards,
  discovery,
}) {
  return (
    <section className="profile">
      <h2>{name}</h2>

      <img
        className="avatar"
        src={`https://i.imgur.com/${imageId}.jpg`}
        alt={name}
        width={70}
        height={70}
      />

      <ul>
        <li>
          <b>Profession: </b>
          {profession}
        </li>
        <li>
          <b>Awards: {awardsCount} </b>({awards})
        </li>
        <li>
          <b>Discovered: </b>
          {discovery}
        </li>
      </ul>
    </section>
  );
}

export default Profile;
