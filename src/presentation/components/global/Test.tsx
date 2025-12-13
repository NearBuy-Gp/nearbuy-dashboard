import React from "react";
import { useError } from "../../../application/context/ErrorContext";      

const Test: React.FC = () => {
  const { showError } = useError();    

  return (
    <button
      onClick={() => showError("whaaaaaaat")}
      style={{ padding: "10px 20px", cursor: "pointer" }}
    >
      show error massage  
    </button>
  );
};

export default Test;
