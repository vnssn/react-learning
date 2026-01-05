import AppName from "./Components/AppName.jsx";
import AppRow from "./Components/AppRow.jsx";
import AppItem1 from "./Components/AppItem1.jsx";
import AppItem2 from "./Components/AppItem2.jsx";
import "./App.css";

function App() {
  return (
    <center class="todo-container">
      <AppName />
      <AppRow />
      <AppItem1 />
      <AppItem2 />
      
    </center>
  );
}

export default App;
