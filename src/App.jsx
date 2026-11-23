import React, { useState, useEffect } from 'react';
import initialCats from './data/cats.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import CatSection from './components/CatSection.jsx';
import CareGuide from './components/CareGuide.jsx';
import ArticleSection from './components/ArticleSection.jsx';
import Adoption from './components/Adoption.jsx';
import Footer from './components/Footer.jsx';
import Modal from './components/Modal.jsx';

const API_URL = 'http://localhost:3000/cats';

function mapCat(cat) {
  const localCat = initialCats.find(
    (item) => item.name.toLowerCase() === cat.name.toLowerCase()
  );

  return {
    ...localCat,
    id: cat.id,
    name: cat.name,
    trait: localCat?.trait || 'Ramah',
    emoji: localCat?.emoji || '🧡',
    care: localCat?.care || 'Sedang',
    description: cat.description,
    image:
      localCat?.image ||
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=700&q=80',
    detail:
      localCat?.detail ||
      cat.description,
    scientificName: cat.scientificName,
    origin: cat.origin,
    lifespan: cat.lifespan,
  };
}

async function readError(response) {
  const data = await response.json();
  const message = Array.isArray(data.message)
    ? data.message.join('\n')
    : data.message || 'Terjadi kesalahan.';
  return message;
}

export default function App() {
  const [cats, setCats] = useState(initialCats);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Semua');
  const [favorites, setFavorites] = useState([]);
  const [name, setName] = useState('');
  const [trait, setTrait] = useState('Ramah');
  const [dark, setDark] = useState(false);
  const [selectedCat, setSelectedCat] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);

  useEffect(() => {
    async function loadCats() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(await readError(response));
        }

        const data = await response.json();
        setCats(data.map(mapCat));
      } catch (error) {
        console.error('Gagal mengambil data kucing:', error);
        window.alert('Tidak dapat terhubung ke backend. Pastikan NestJS berjalan.');
      }
    }

    loadCats();
  }, []);

  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  async function addCat(event) {
    event.preventDefault();

    const cleanName = name.trim();

    if (!cleanName) return;

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          scientificName: 'Felis catus',
          origin: 'Belum diketahui',
          description: `Ras ${cleanName} yang ditambahkan oleh pengunjung Meowpedia.`,
          lifespan: 15,
        }),
      });

      if (!response.ok) {
        throw new Error(await readError(response));
      }

      const createdCat = await response.json();
      setCats((current) => [...current, mapCat(createdCat)]);
      setName('');
      setFilter('Semua');
      setSearch('');
      window.alert('Ras kucing berhasil ditambahkan!');
    } catch (error) {
      window.alert(error.message);
    }
  }

  async function editCat(cat) {
    const newName = window.prompt('Masukkan nama ras baru:', cat.name);

    if (newName === null || !newName.trim()) return;

    const newDescription = window.prompt(
      'Masukkan deskripsi ras:',
      cat.description
    );

    if (newDescription === null || !newDescription.trim()) return;

    try {
      const response = await fetch(`${API_URL}/${cat.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newName.trim(),
          description: newDescription.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(await readError(response));
      }

      const updatedCat = await response.json();

      setCats((current) =>
        current.map((item) =>
          item.id === cat.id ? mapCat(updatedCat) : item
        )
      );

      if (selectedCat?.id === cat.id) {
        setSelectedCat(mapCat(updatedCat));
      }

      window.alert('Data kucing berhasil diperbarui!');
    } catch (error) {
      window.alert(error.message);
    }
  }

  async function deleteCat(cat) {
    const confirmed = window.confirm(
      `Yakin ingin menghapus ras ${cat.name}?`
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/${cat.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error(await readError(response));
      }

      setCats((current) =>
        current.filter((item) => item.id !== cat.id)
      );

      setFavorites((current) =>
        current.filter((id) => id !== cat.id)
      );

      if (selectedCat?.id === cat.id) {
        setSelectedCat(null);
      }

      window.alert('Data kucing berhasil dihapus!');
    } catch (error) {
      window.alert(error.message);
    }
  }

  function closeModal() {
    setSelectedCat(null);
    setShowQuiz(false);
  }

  return (
    <div className={`app ${dark ? 'dark-theme' : ''}`}>
      <Header
        dark={dark}
        onToggleTheme={() => setDark((value) => !value)}
      />

      <main>
        <Hero onQuiz={() => setShowQuiz(true)} />

        <section className="wrap stats">
          <div><b>01</b><span>Kenali ras</span></div>
          <div><b>02</b><span>Rawat dengan tepat</span></div>
          <div><b>03</b><span>Baca cerita baru</span></div>
          <div><b>04</b><span>Adopsi, jangan beli</span></div>
        </section>

        <CatSection
          cats={cats}
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
          favorites={favorites}
          onFavorite={toggleFavorite}
          onDetail={setSelectedCat}
          onEdit={editCat}
          onDelete={deleteCat}
          name={name}
          setName={setName}
          trait={trait}
          setTrait={setTrait}
          onSubmit={addCat}
        />

        <CareGuide />
        <ArticleSection />
        <Adoption />
      </main>

      <Footer />

      <Modal
        cat={selectedCat}
        quiz={showQuiz}
        onClose={closeModal}
      />
    </div>
  );
}