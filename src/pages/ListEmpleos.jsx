import React from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import DataTableEmpleos from "../components/DataTableEmpleos";

const ListEmpleos = () => {
  return (
    <div>
      <div id="main-wrapper">
        <Header />
        <Sidebar />
        <div className="page-wrapper">
          <DataTableEmpleos />
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default ListEmpleos;
