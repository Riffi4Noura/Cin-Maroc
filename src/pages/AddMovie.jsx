import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMovies } from "../context/MovieContext";

function AddMovie() {
  const navigate = useNavigate();
  const { addMovie } = useMovies();

  const [formData, setFormData] = useState({
    title: "",
    overview: "",
    release_date: "",
    poster_path: ""
  });

  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }


    function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (!formData.title.trim()) {
        newErrors.title = "Le titre est obligatoire.";
    }

    if (!formData.overview.trim()) {
        newErrors.overview = "La description est obligatoire.";
    }

    if (Object.keys(newErrors).length > 0) {
        setErrors(newErrors);
        return;
    }

    const newMovie = addMovie(formData);

    navigate(`/film/${newMovie.id}`);
    }


  return (
    <section className="form-container">
      <h1>➕ Ajouter un film</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Titre du film *</label>

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Nom du film"
          />

          {errors.title && (
            <p className="error">{errors.title}</p>
          )}
        </div>

        <div className="form-group">
          <label>Description *</label>

          <textarea
            name="overview"
            value={formData.overview}
            onChange={handleChange}
            placeholder="Description du film"
          />

          {errors.overview && (
            <p className="error">{errors.overview}</p>
          )}
        </div>

        <div className="form-group">
          <label>Date de sortie</label>

          <input
            type="date"
            name="release_date"
            value={formData.release_date}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Image URL (optionnel)</label>

          <input
            type="url"
            name="poster_path"
            value={formData.poster_path}
            onChange={handleChange}
            placeholder="https://..."
          />
        </div>

        <button type="submit" className="primary-btn">
          Ajouter le film
        </button>
      </form>
    </section>
  );
}

export default AddMovie;