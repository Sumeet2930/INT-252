import React from "react";
import Form from "./Form";

export default function App(){
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div style={{width: 520}}>
        <h1 style={{textAlign: "center"}}>React Controlled Form</h1>
        <Form />
      </div>
    </div>
  );
}
