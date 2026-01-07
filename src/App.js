import { Route, Routes } from "react-router-dom";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import GuestLayout from "./components/guestLayout/GuestLayout";
import Home from "./components/guestLayout/Home";
import About from "./components/guestLayout/About";
import Services from "./components/guestLayout/Services";
import Contact from "./components/guestLayout/Contact";
import Register from "./components/guestLayout/Register";
import Login from "./components/guestLayout/Login";
import ForgotPassword from "./components/guestLayout/ForgotPassword";
import ChangePassword from "./components/guestLayout/ChangePassword";

import UserLayout from "./components/userLayout/UserLayout";
import ViewItem from "./components/userLayout/ViewItem";
import Profile from "./components/userLayout/Profile";

import AdminLayout from "./components/AdminLayout/AdminLayout";
import Items from "./components/AdminLayout/Item";

function App() {
  return (
    <div className="App">
      <Routes>
        {/* Guest */}
        <Route path="/" element={<GuestLayout />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="contact" element={<Contact />} />
          <Route path="register" element={<Register />} />
          <Route path="login" element={<Login />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
        </Route>

        {/* User */}
        <Route path="/user" element={<UserLayout />}>
          <Route index element={<ViewItem />} />
          <Route path="viewitem" element={<ViewItem />} />
          <Route path="profile" element={<Profile />} />
          <Route path="change-password" element={<ChangePassword />} />
        </Route>

        {/* Admin */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Items />} />
          <Route path="item" element={<Items />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
