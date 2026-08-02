function About({ image, about }) {
  return (
    <aside>
      <img src={image} alt="blog logo" style={{ width: "60px", height: "60px"}} />
      <p>{about}</p>
    </aside>
  );
}

export default About;