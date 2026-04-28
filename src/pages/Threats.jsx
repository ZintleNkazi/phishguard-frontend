export default function Threats() {
  return (
    <>
      <h1>Threat Monitor</h1>

      <table style={{ width: "100%", marginTop: "20px" }}>
        <tbody>
          <tr>
            <td>john@company.com</td>
            <td>Phishing Link</td>
            <td style={{ color: "red" }}>Blocked</td>
          </tr>

          <tr>
            <td>sarah@company.com</td>
            <td>Fake Login</td>
            <td style={{ color: "red" }}>Blocked</td>
          </tr>
        </tbody>
      </table>
    </>
  );
}