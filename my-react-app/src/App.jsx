
import Header from "./Header.jsx";
import Profile from "./profile.jsx";
import Footer from "./footer.jsx";
import "./App.css";

function App() {
  return (
    <div>
      <Header />

      <Profile
        name="Sahithi"
        role="React Developer"
        description="I am learning React and building beautiful websites using components, JSX and CSS."
      />

      <Footer />
    </div>
  );
}

export default App;
