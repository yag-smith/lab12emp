import axios from "axios";
import { useEffect, useState } from "react";
import CharacterCard from "../components/CharacterCard";

function Entities() {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [info, setInfo] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const { data } = await axios.get(`https://rickandmortyapi.com/api/character?page=${page}`);
      setCharacters(data.results);
      setInfo(data.info);
      setLoading(false);
    };
    fetchData();
  }, [page]);

  return (
    <section className="py-4">
      <div className="container">
        <h2 className="text-center mb-3">Personajes</h2>

        {loading ? (
          <div className="text-center">
            <div className="spinner-border text-success" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : (
          <>
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
              {characters.map((char) => (
                <CharacterCard key={char.id} character={char} />
              ))}
            </div>

            <nav className="d-flex justify-content-center mt-4" aria-label="Paginación">
              <ul className="pagination">
                <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setPage(page - 1)} aria-label="Anterior">&laquo;</button>
                </li>

                {(() => {
                  const totalPages = info?.pages || 1;
                  const maxButtons = 7;
                  if (totalPages <= maxButtons) {
                    return Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                      <li key={p} className={`page-item ${p === page ? 'active' : ''}`}>
                        <button className="page-link" onClick={() => setPage(p)}>{p}</button>
                      </li>
                    ));
                  }

                  // ventana deslizante cuando hay muchas páginas
                  let start = Math.max(1, page - Math.floor(maxButtons / 2));
                  let end = Math.min(totalPages, start + maxButtons - 1);
                  if (end - start < maxButtons - 1) start = Math.max(1, end - maxButtons + 1);

                  return Array.from({ length: end - start + 1 }, (_, i) => start + i).map((p) => (
                    <li key={p} className={`page-item ${p === page ? 'active' : ''}`}>
                      <button className="page-link" onClick={() => setPage(p)}>{p}</button>
                    </li>
                  ));
                })()}

                <li className={`page-item ${page === (info?.pages || 1) ? 'disabled' : ''}`}>
                  <button className="page-link" onClick={() => setPage(page + 1)} aria-label="Siguiente">&raquo;</button>
                </li>
              </ul>
            </nav>
          </>
        )}
      </div>
    </section>
  );
}

export default Entities;
