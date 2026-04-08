import Hero from "../home/Hero";
import Servicios from "../home/Services";
import Productos from "../home/Products";
import Planes from "../home/Plans";
import Extras from "../home/InfoExtra";
import "../../styles/home.css";

const Home = () => {
  return (
    <>
      <Hero />
      <Servicios />
      <Productos />
      <Planes />
      <Extras />
    </>
  );
};

export default Home;
