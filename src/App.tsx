import "./App.scss";
import Footer from "./pages/Footer/Footer";
import Header from "./pages/Header/Header";
import GamesContainer from "./pages/GamesContainer/GamesContainer";

function App() {
  return (
    <>
      <Header />
      <main className="mainApp">
        <GamesContainer />
      </main>
      <Footer />
    </>
  );
}

export default App;
