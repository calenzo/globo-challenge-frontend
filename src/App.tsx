import { ThemeProvider } from "styled-components";
import { Pokemon } from "./views/pages";

function App() {
  return (
    <ThemeProvider theme={{}}>
      <Pokemon />
    </ThemeProvider>
  );
}

export default App;
