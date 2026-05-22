function Courses() {
  return (
    <div className="container my-5">

      <h1 className="text-center mb-4">Cursos Disponibles</h1>

      <div className="row g-4">

        <div className="col-md-3">
          <div className="card p-3 shadow">
            <h5>HTML & CSS</h5>
            <p>Base del desarrollo web</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-3 shadow">
            <h5>JavaScript</h5>
            <p>Lógica de programación</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-3 shadow">
            <h5>React</h5>
            <p>Frontend profesional</p>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card p-3 shadow">
            <h5>Node.js</h5>
            <p>Backend moderno</p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Courses;