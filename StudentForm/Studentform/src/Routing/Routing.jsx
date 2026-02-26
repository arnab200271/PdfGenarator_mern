import { Routes, Route, BrowserRouter as Router } from "react-router-dom";
import Studentform from "../components/StudentForm/Studentform";
import Allstudent from "../components/Allstudent/Allstudent";

const Routing = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/" element={<Studentform />} />
          <Route path="/allstd" element={<Allstudent/>}/>
        </Routes>
      </Router>
    </div>
  );
};

export default Routing;
