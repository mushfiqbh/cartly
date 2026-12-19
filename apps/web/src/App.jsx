import { useState } from "react";
import Navbar from "./components/Navbar";
import { Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./pages/Home/Index";
import Cart from "./pages/Cart";
import PLaceOrder from "./pages/PlaceOrder";
import Footer from "./components/Footer";
import LoginPopUp from "./components/LoginPopUp";
import MyOrders from "./pages/MyOrders";
import Profile from "./pages/Profile";
import AdminLayout from "./pages/Admin/AdminLayout";
import Add from "./pages/Admin/Add/Add";
import List from "./pages/Admin/List/List";
import Orders from "./pages/Admin/Orders/Orders";
import Categories from "./pages/Admin/Categories/Categories";
import Settings from "./pages/Admin/Settings/Settings";
import ProtectedRoute from "./components/ProtectedRoute";
import CartDrawer from "./components/CartDrawer";
import AnnouncementBar from "./components/AnnouncementBar";

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {showLogin ? <LoginPopUp setShowLogin={setShowLogin} /> : <></>}
      <AnnouncementBar />
      <Navbar
        setShowLogin={setShowLogin}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route
          path="/placeorder"
          element={
            <ProtectedRoute>
              <PLaceOrder />
            </ProtectedRoute>
          }
        />
        <Route
          path="/myorders"
          element={
            <ProtectedRoute>
              <MyOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="add" replace />} />
          <Route path="add" element={<Add />} />
          <Route path="list" element={<List />} />
          <Route path="orders" element={<Orders />} />
          <Route path="categories" element={<Categories />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
      <Footer />
      <CartDrawer />
      <ToastContainer position="bottom-right" autoClose={3000} theme="colored" />
    </>
  );
};

export default App;
