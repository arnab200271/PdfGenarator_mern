import React, { useEffect } from "react";
import { Modal, Button } from "react-bootstrap";

const StudentPdfModal = ({ show, handleClose, pdfFile }) => {
  const [pdfUrl, setPdfUrl] = React.useState(null);

  useEffect(() => {
    if (pdfFile) {
      const url = URL.createObjectURL(pdfFile);
      setPdfUrl(url);

      return () => {
        URL.revokeObjectURL(url); 
      };
    }
  }, [pdfFile]);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = pdfUrl;
    link.download = "student.pdf";
    link.click();
  };

  const handlePrint = () => {
    const printWindow = window.open(pdfUrl);
    printWindow.print();
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Student PDF Preview</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {pdfUrl && (
          <iframe
            src={pdfUrl}
            width="100%"
            height="500px"
            title="Student PDF"
          />
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handlePrint}>
          Print
        </Button>
        <Button variant="primary" onClick={handleDownload}>
          Download
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default StudentPdfModal;