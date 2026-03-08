import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const ParticlesBackground = () => {
  const particlesInit = async (main: any) => {
    await loadFull(main);
  };

  return (
    <Particles
      init={particlesInit}
      options={{
        background: { color: "transparent" },
        particles: {
          number: { value: 40 },
          size: { value: 2 },
          move: { speed: 0.5 },
          opacity: { value: 0.3 },
          color: { value: "#00d4ff" },
          links: {
            enable: true,
            color: "#00d4ff",
            opacity: 0.1
          }
        }
      }}
      className="absolute inset-0 -z-10"
    />
  );
};

export default ParticlesBackground;