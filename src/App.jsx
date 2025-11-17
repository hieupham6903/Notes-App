import "./App.css";
import { NotesProvider } from "./contexts/NotesContext";
import Home from "./pages/Home";

function App() {
  return (
    <NotesProvider>
      <Home />
    </NotesProvider>
  );
}

export default App;
