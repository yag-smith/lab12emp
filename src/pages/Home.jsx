function Home() {
  return (
    <section className="text-center p-5 bg-light">
      <div className="container">
        <h1 className="display-5 fw-bold">Rick and Morty Explorer</h1>
        <p className="lead text-muted">
          Descubre personajes, ubicaciones y episodios del universo de Rick & Morty.
        </p>
        {/* Elemento decorativo sencillo en lugar de imagen externa */}
        <div className="hero-decor my-4">
          <div className="logo-badge">R &amp; M</div>
        </div>
      </div>
    </section>
  );
}

export default Home;
