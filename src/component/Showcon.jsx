import React, { useState } from "react";
import "../component/Modal.css"; // Create this for styling

const CustomModal = () => {
  const [showModal, setShowModal] = useState(false);
  const Hi = () => {
    console.log("hi");
  };
  return (
    <>
      <button
        onClick={() => {
          setShowModal(true);
        }}
      >
        Open Custom Modal
      </button>

      {showModal && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <h2>Custom Modal</h2>
            <p>This is a custom modal box without any library.</p>
            <button
              onClick={() => {
                Hi()
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default CustomModal;
