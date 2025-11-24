import React from "react";

function ResumeDownload() {
  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Profile.pdf"; // Public folder path
    link.download = "Ayan_Ahmad_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ marginTop: 10 }}>
      <button
        onClick={downloadResume}
        className="btn-ghost"
        style={{
          padding: "8px 10px",
          borderRadius: 8,
          background: "rgba(255,255,255,0.02)",
          border: "none",
          cursor: "pointer",
        }}
      >
        📄 Download Resume
      </button>
    </div>
  );
}

export default ResumeDownload;
