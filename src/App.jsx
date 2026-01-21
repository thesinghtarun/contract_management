import { Routes, Route} from "react-router-dom";
import HomePage from "./pages/HomePage";
import DetailsPage from "./pages/DetailsPage";
import FormPage from "./pages/FormPage"

function App(){
   return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/form/:type" element={<FormPage/>}/>
      <Route path="/details/:type" element={<DetailsPage />} />
    </Routes>
  );
}


export default App;