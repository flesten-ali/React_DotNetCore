import { BrowserRouter, Route, Routes } from "react-router-dom";
import HouseList from "../house/HouseList";
import "./App.css";
import Header from "./Header";
import HouseDetails from "../house/HouseDetails";
import HouseAdd from "../house/HouseAdd";
import HouseEdit from "../house/HouseEdit";

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <Header subtitle={"Hello"} />
        <Routes>
          <Route path="/" element={<HouseList />} />
          <Route path="/house/:id" element={<HouseDetails />} />
          <Route path="houses/add" element={<HouseAdd />} />
          <Route path="/houses/:id/edit" element={<HouseEdit />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
