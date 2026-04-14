import { Route, Routes } from "react-router";
import Layout from "./components/Layout/Layout";
import Todos from "./pages/Todos/Todos";
import FormBuilder from "./pages/FormBuilder/FormBuilder";
import Preview from "./pages/Preview/Preview";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Todos />} />
        <Route path="/todos" element={<Todos />} />
        <Route path="/form-builder" element={<FormBuilder />} />
        <Route path="/form-preview" element={<Preview />} />
      </Route>
    </Routes>
  );
}

export default App;
