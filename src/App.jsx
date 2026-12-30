import { Route, Routes } from "react-router";
import MainLayout from "./layouts/MainLayout";
import ProductsPage from "./pages/ProductsPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<ProductsPage />} />
      </Route>
    </Routes>
  );
}

export default App;
