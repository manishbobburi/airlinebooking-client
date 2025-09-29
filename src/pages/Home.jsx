import world from '../assets/hero-world.png';
import { FlightSearchBox } from '../components';

function Home() {
  return (
    <div
      className="bg-cover bg-center h-screen flex flex-col items-center justify-start pt-32 md:pt-40 lg:pt-48 gap-6 md:gap-8 lg:gap-12 px-4"
      style={{ backgroundImage: `url(${world})` }}
    >
      <div className="text-blue-600 lg:text-8xl md:text-6xl text-4xl font-bold text-center">
        <h1>It's more than</h1>
        <h1>just a trip.</h1>
      </div>
      <div>
        <FlightSearchBox />
      </div>
    </div>
  );
}

export default Home;
