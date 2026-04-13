import { Route, Routes } from "react-router";
import Layout from "./components/Layout/Layout";
import Todos from "./pages/Todos";
import Preview from "./pages/Preview";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/todos" element={<Todos />} />
        <Route path="/form-preview" element={<Preview />} />
      </Route>
    </Routes>
  );
}

export default App;
