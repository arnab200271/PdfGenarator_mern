const puppeteer = require("puppeteer");

async function generatePdf(html, res) {
  let browser;

  try {
    browser = await puppeteer.launch();

    const page = await browser.newPage();

    await page.setContent(html, {
      waitUntil: "domcontentloaded",
    });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: {
        top: "20px",
        bottom: "20px",
        left: "20px",
        right: "20px",
      },
    });

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=student.pdf"
    );

    res.send(pdfBuffer);

  } catch (error) {
    console.error("PDF Error:", error);

    res.status(500).json({
      success: false,
      message: "PDF generation failed",
    });

  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

module.exports = generatePdf;