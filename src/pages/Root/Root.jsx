import React from "react";
import Navbar from "../../components/Navbar/Navbar";
import { Outlet } from "react-router";
import Footer from "../../components/Footer/Footer";
import useApp from "../../hooks/useApps";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";

const Root = () => {
  const { loading } = useApp();
  if (loading) return <LoadingSpinner></LoadingSpinner>;
  return (
    <div>
      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default Root;
