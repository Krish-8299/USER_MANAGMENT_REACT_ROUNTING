import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Form from "./pages/Form";
import Display from "./pages/Display";
import Deleted from "./pages/Deleted";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/form" element={<Form />} />
        <Route path="/display" element={<Display />} />
        <Route path="/deleted" element={<Deleted />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;