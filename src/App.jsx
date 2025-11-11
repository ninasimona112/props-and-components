import "./App.css";
import Profile from "./Profile.jsx";

function App() {
  return (
    <div>
      <h1>Notable Scientists</h1>

      <Profile
        name="Maria Skłodowska-Curie"
        imageId="szV5sdG"
        profession="physicist and chemist"
        awardsCount={4}
        awards="Nobel Prize in Physics, Nobel Prize in Chemistry, Davy Medal, Matteucci Medal"
        discovery="polonium (chemical element)"
      />

      <Profile
        name="Katsuko Saruhashi"
        imageId="YfeOqp2"
        profession="geochemist"
        awardsCount={2}
        awards="Miyake Prize for geochemistry, Tanaka Prize"
        discovery="a method for measuring carbon dioxide in seawater"
      />
    </div>
  );
}

export default App;
