function studentTemplate(data) {
  return `
    <html>
      <head>
        <style>
          body {
            font-family: Arial;
            padding: 30px;
          }
          h2 {
            text-align: center;
          }
          table {
            width: 100%;
            border-collapse: collapse;
          }
          td {
            border: 1px solid #ddd;
            padding: 10px;
          }
          .label {
            font-weight: bold;
            width: 30%;
          }
        </style>
      </head>
      <body>

        <h2>Student Information</h2>

        <table>
          <tr>
            <td class="label">Name</td>
            <td>${data.name || "_"}</td>
          </tr>
          <tr>
            <td class="label">Semister</td>
            <td>${data.semister || "_"}</td>
          </tr>
          <tr>
            <td class="label">Univercity</td>
            <td>${data.univercity || "_"}</td>
          </tr>
          <tr>
            <td class="label">Subject</td>
            <td>${data.subject || "_"}</td>
          </tr>
           <tr>
            <td class="label">Address</td>
            <td>${data.address || "_"}</td>
          </tr>
          <tr>
            <td class="label">Post</td>
            <td>${data.post || "_"}</td>
          </tr>
          <tr>
            <td class="label">Police</td>
            <td>${data.police || "_"}</td>
          </tr>
          <tr>
            <td class="label">Aadharnumber</td>
            <td>${data.aadharnumber || "_"}</td>
          </tr>
          <tr>
            <td class="label">Gurdianname</td>
            <td>${data.gurdianname|| "_"}</td>
          </tr>
          <tr>
            <td class="label">Phone</td>
            <td>${data.phone|| "_"}</td>
          </tr>
          <tr>
            <td class="label">Email</td>
            <td>${data.email|| "_"}</td>
          </tr>
        </table>

        <p style="margin-top:20px;">
          Generated on: ${new Date().toLocaleDateString()}
        </p>

      </body>
    </html>
  `;
}
 module.exports = studentTemplate;