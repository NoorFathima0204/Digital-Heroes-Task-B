function OptimizedSection() {
  return (
    <section className="section optimized">
      <h2>After Optimization</h2>

      <p>
        Improved version using performance-focused implementation
        techniques.
      </p>

     <img
  src="/images/hero.webp"
  alt="Optimized landscape example"
  loading="lazy"
  width="800"
  height="500"
/>

      <div className="card">
        <h3>Applied Improvements</h3>

        <ul>
          <li>Responsive optimized image delivery</li>
          <li>Lazy loading enabled</li>
          <li>Explicit image dimensions added</li>
          <li>Reduced unnecessary page elements</li>
          <li>Improved mobile loading experience</li>
        </ul>
      </div>
    </section>
  );
}

export default OptimizedSection;