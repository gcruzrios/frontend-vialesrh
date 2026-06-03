import React from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import FormAddEmpleo from "../components/FormAddEmpleo";

const AddEmpleo = () => {
  return (
    <div>
      <div id="main-wrapper">
        <Header />
        <Sidebar />
        <div className="page-wrapper">
          <FormAddEmpleo />
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default AddEmpleo;
