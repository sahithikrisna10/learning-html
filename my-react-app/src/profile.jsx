
function Profile({ name, role, description }) {
  return (
    <section className="profile" id="home">
      <p className="welcome">WELCOME TO MY WEBSITE</p>

      <h1>Hello, I'm <span>{name}</span></h1>

      <h2>{role}</h2>

      <p>{description}</p>

      <a href="#contact" className="btn">Contact Me</a>
    </section>
  );
}

export default Profile;
