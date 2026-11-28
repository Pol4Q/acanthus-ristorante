import { Navbar } from './components/Navbar/Navbar';
import { Hero } from './components/Hero/Hero';
import { StorySection } from './components/StorySection/StorySection';
import { MenuSection } from './components/MenuSection/MenuSection';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StorySection />
        <MenuSection />
      </main>
    </>
  );
}

export default App;