import React from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import DataTableEmpresas from "../components/DataTableEmpresas";
import DataTableEmpleos from "../components/DataTableEmpleos";

const Index = () => {
  return (
    <>
      <div id="main-wrapper">
        <Header />
        <Sidebar />
        <div className="page-wrapper">
          <DataTableEmpresas />
          <DataTableEmpleos />
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Index;
