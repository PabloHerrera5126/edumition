function Home() {
  return (
    <div>

      {/* HERO */}
      <div className="hero-section text-white text-center d-flex align-items-center justify-content-center">

        <div>
          <h1 className="display-3 fw-bold">Aprende Tecnología del Futuro</h1>
          <p className="lead">Programación • IA • Diseño UX/UI • Desarrollo Web</p>

          <button className="btn btn-light btn-lg mt-3">
            Explorar Cursos
          </button>
        </div>

      </div>

      {/* INFO */}
      <div className="container text-center my-5">

        <h2 className="fw-bold">¿Por qué Edumotion Pro?</h2>

        <p className="text-muted">
          Plataforma educativa moderna con enfoque práctico, diseñada para formar desarrolladores profesionales.
        </p>

      </div>

      {/* FEATURES */}
      <div className="container my-5">

        <div className="row text-center g-4">

          <div className="col-md-4">
            <div className="card p-4 shadow-sm">
              <h4>🚀 Aprendizaje rápido</h4>
              <p>Contenido directo al grano sin teoría innecesaria.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-4 shadow-sm">
              <h4>💻 Proyectos reales</h4>
              <p>Aprende construyendo aplicaciones reales.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-4 shadow-sm">
              <h4>🎯 Nivel profesional</h4>
              <p>Prepárate para trabajar en tecnología.</p>
            </div>
          </div>

        </div>

      </div>

      {/* TESTIMONIOS */}
      <div className="bg-light py-5">

        <div className="container text-center">

          <h2 className="mb-4 fw-bold">Testimonios</h2>

          <div className="row g-4">

            <div className="col-md-4">
              <div className="card p-3 shadow-sm">
                "La mejor plataforma que he usado"
                <h6 className="mt-2">- Laura Gómez</h6>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-3 shadow-sm">
                "Aprendí React en semanas"
                <h6 className="mt-2">- Carlos Pérez</h6>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card p-3 shadow-sm">
                "Excelente contenido práctico"
                <h6 className="mt-2">- Ana Torres</h6>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Home;