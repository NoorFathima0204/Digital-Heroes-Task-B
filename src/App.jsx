import BeforeSection from "./components/BeforeSection";
import OptimizedSection from "./components/OptimizedSection";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <header className="hero">
        <h1>National Geographic Performance Optimization Demo</h1>

        <p>
          Before vs After implementation showing recommended mobile
          performance improvements.
        </p>
      </header>

      <main>
        <BeforeSection />

        <OptimizedSection />

        <section className="metrics">
          <h2>Performance Comparison</h2>

          <table>
            <thead>
              <tr>
                <th>Metric</th>
                <th>Before</th>
                <th>After</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Performance Score</td>
                <td>26</td>
                <td>55</td>
              </tr>

              <tr>
                <td>First Contentful Paint</td>
                <td>4.8s</td>
                <td>10.2s</td>
              </tr>

              <tr>
                <td>Largest Contentful Paint</td>
                <td>19.4s</td>
                <td>18.6s</td>
              </tr>

              <tr>
                <td>Total Blocking Time</td>
                <td>4100ms</td>
                <td>20ms</td>
              </tr>

              <tr>
                <td>Network Payload</td>
                <td>9MB</td>
                <td>3.3MB</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default App;