import './App.css'
import Recipes from './pages/recipes.jsx';
import MainLayout from './layouts/MainLayout.jsx';
import HomePage from './pages/HomePage.jsx'
import { Routes,Route } from 'react-router-dom';
function App() {


  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/homePage" element={<HomePage />}></Route>
          <Route path="/recipes" element={<Recipes />}></Route>
        </Route>
      </Routes>
    </>
  );
}

export default App
