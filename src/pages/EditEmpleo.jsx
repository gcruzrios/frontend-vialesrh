import React from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import FormEditEmpleo from "../components/FormEditEmpleo";

const EditEmpleo = () => {
  return (
    <div>
      <div id="main-wrapper">
        <Header />
        <Sidebar />
        <div className="page-wrapper">
          <FormEditEmpleo />
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default EditEmpleo;
