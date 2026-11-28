import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { StorySection } from './components/StorySection/StorySection';
import { MenuSection } from './components/MenuSection/MenuSection';
import { ReservationSection } from './components/ReservationSection/ReservationSection';
import { Footer } from './components/Footer/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StorySection />
        <MenuSection />
        <ReservationSection />
      </main>
      <Footer />
    </>
  );
}

export default App;