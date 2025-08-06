import mountain from "../assets/mountain.svg";
import "./style.css";
const About = () => {
  return (
    <main className="main">
      <section className="flex">
        <section>
          <h1>About</h1>
          <img className="image" width={300} src={mountain} alt="" />
        </section>
        <section className="content">
          <h2>Solution 1</h2>
          <p style={{ lineHeight: "1.5", marginTop: "1rem" }}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque,
            saepe exercitationem numquam expedita ipsa, provident quasi eum
            consequatur, distinctio magnam adipisci. Veritatis impedit
            perferendis deserunt, cupiditate facilis similique culpa quidem amet
            reprehenderit nisi id aliquam fugit quia. Numquam cupiditate maiores
            assumenda odit quo excepturi dicta exercitationem nam incidunt cum,
            qui blanditiis sint dolores nostrum, optio dignissimos nemo rerum
            odio facilis labore dolorem?
          </p>
        </section>
      </section>
    </main>
  );
};

export default About;
