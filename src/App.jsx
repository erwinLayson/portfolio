import { useState, useCallback } from "react";
import { Home } from "./pages/Home";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/shared/Footer";
import { SplashScreen } from "./components/shared/SplashScreen";

function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (
    <>
      <SplashScreen
        isVisible={showSplash}
        durationMs={3200}
        onComplete={handleSplashComplete}
      />
      <Navbar />
      <main className="w-screen overflow-x-hidden">
        <Home />
      </main>
      <Footer />
    </>
  );
}

export default App;