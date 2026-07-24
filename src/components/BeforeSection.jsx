function BeforeSection() {
  return (
    <section className="section before">
      <h2>Before Optimization</h2>

      <p>
        Original implementation simulation with heavy assets and
        inefficient loading practices.
      </p>

     <img
  src="/images/hero.webp"
  alt="Large landscape example"
  width="800"
  height="500"
/>


      <div className="card">
        <h3>Problems Identified</h3>
        <ul>
          <li>Large unoptimized image loading</li>
          <li>No lazy loading strategy</li>
          <li>Heavy page resources</li>
          <li>Slow Largest Contentful Paint</li>
        </ul>
      </div>
    </section>
  );
}

export default BeforeSection;