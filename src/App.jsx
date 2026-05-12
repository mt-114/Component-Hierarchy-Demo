import Header from "./components/Header";
import Profile from "./components/Profile";
import Skills from "./components/Skills";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  const user = {
    name: "John Doe",
    role: "Frontend Developer",
    age: 22,
  };

  const skills = ["React", "JavaScript", "CSS", "HTML"];

  return (
    <div className="container">
      <Header title="React Component Hierarchy Lab" />

      <Profile
        name={user.name}
        role={user.role}
        age={user.age}
      />

      <Skills skills={skills} />

      <Footer />
    </div>
  );
}

export default App;