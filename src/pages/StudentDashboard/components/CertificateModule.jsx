import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { QRCodeSVG } from 'qrcode.react';
import { FaDownload, FaCertificate } from 'react-icons/fa';
import './CertificateModule.css';


const CertificateModule = ({
  studentName = "Lavanya",
  courseName = "E-commerce UI Redesign",
  issueDate = "March 19, 2026",
  certificateId = "INFY-2026-8821"
}) => {
  const certificateRef = useRef(null);

  const downloadPDF = async () => {
    const element = certificateRef.current;
    if (!element) return;

    try {
      const canvas = await html2canvas(element, {
        scale: 3, // Higher resolution
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });

      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`Certificate_${studentName.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    }
  };

  const verificationUrl = `https://infycode.com/verify/${certificateId}`;

  return (
    <div className="certificate-module-container">
      {/* 🔷 CERTIFICATE CONTENT (CAPTURED) */}
      <div className="certificate-card-wrapper" ref={certificateRef}>
        <div className="certificate-inner-frame">
          {/* Anti-tampering Watermark */}
          <div className="cert-watermark-overlay">
            {studentName} {studentName} {studentName}
          </div>

          <div className="cert-header">
            <div className="cert-brand">
              <img src='https://image2url.com/r2/default/images/1773904682881-8c279e0e-742e-4d5d-9f55-df1bf46bce45.png' alt="InfyCode Logo" className="cert-brand-logo" />
              <h2 className="cert-brand-name">INFYCODE</h2>
              <p className="cert-brand-tagline">Infinite Learning Solutions</p>
            </div>
          </div>

          <div className="cert-body">
            <h1 className="cert-main-title">CERTIFICATE OF COMPLETION</h1>
            <p className="cert-intro-text">This is to certify that</p>

            <h2 className="cert-recipient-name">{studentName}</h2>

            <p className="cert-praise-text">
              has successfully completed the comprehensive requirements for the <strong>{courseName}</strong> with dedication and excellence at InfyCode.
            </p>
          </div>

          <div className="cert-footer">
            <div className="cert-footer-grid">
              {/* Authority */}
              <div className="cert-authority-box">
                <img
                  src="https://signature.freefire-name.com/img.php?id=8&text=Mohana%20Krishna"
                  alt="Mohana Krishna Signature"
                  className="cert-sig-img"
                />
                <div className="cert-sig-line"></div>
                <p className="cert-signer-name">Mohana Krishna</p>
                <p className="cert-signer-role">Certification Authority</p>
              </div>

              {/* Certificate Details */}
              <div className="cert-details-box">
                <p>Date: <span className="cert-data-point">{issueDate}</span></p>
                <p>Certificate ID: <span className="cert-data-point">{certificateId}</span></p>
              </div>

              {/* QR Verification */}
              <div className="cert-qr-box">
                <div className="qr-code-wrapper">
                  <QRCodeSVG
                    value={verificationUrl}
                    size={70}
                    level={"H"}
                    includeMargin={false}
                  />
                </div>
                <p className="qr-verify-label">Scan to Verify</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 🔷 ACTION BUTTON */}
      <button className="cert-download-btn" onClick={downloadPDF}>
        <FaDownload /> Download Certificate
      </button>
    </div>
  );
};

export default CertificateModule;