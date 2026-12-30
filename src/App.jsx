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
import AuthPanel from './components/AuthPanel.jsx';

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:3000'
).replace(/\/$/, '');

const API_URL = `${API_BASE_URL}/cats`;
const AI_URL = `${API_BASE_URL}/ai/cat-draft`;

function mapCat(cat) {
  const localCat = initialCats.find(
    (item) => item.name.toLowerCase() === cat.name.toLowerCase()
  );

  return {
    ...localCat,
    id: cat.id,
    name: cat.name,
    trait: localCat?.trait || 'Ramah',
    emoji: localCat?.emoji || '🐈',
    care: localCat?.care || 'Sedang',
    description: cat.description,
    image:
      localCat?.image ||
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=700&q=80',
    detail: localCat?.detail || cat.description,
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

function getSavedUser() {
  try {
    return JSON.parse(sessionStorage.getItem('meowpedia_user'));
  } catch {
    return null;
  }
}

export default function App() {
  const [token, setToken] = useState(
    () => sessionStorage.getItem('meowpedia_token')
  );
  const [user, setUser] = useState(getSavedUser);

  const [cats, setCats] = useState(initialCats);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Semua');
  const [favorites, setFavorites] = useState([]);

  const [name, setName] = useState('');
  const [trait, setTrait] = useState('Ramah');
  const [scientificName, setScientificName] = useState('Felis catus');
  const [origin, setOrigin] = useState('');
  const [description, setDescription] = useState('');
  const [lifespan, setLifespan] = useState('15');

  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const [dark, setDark] = useState(false);
  const [selectedCat, setSelectedCat] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);

  function handleLogin(data) {
    sessionStorage.setItem('meowpedia_token', data.accessToken);
    sessionStorage.setItem('meowpedia_user', JSON.stringify(data.user));

    setToken(data.accessToken);
    setUser(data.user);
  }

  function handleLogout() {
    sessionStorage.removeItem('meowpedia_token');
    sessionStorage.removeItem('meowpedia_user');

    setToken(null);
    setUser(null);
    setCats(initialCats);
    setFavorites([]);
    setSelectedCat(null);
  }

  async function apiRequest(url, options = {}) {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...(options.headers || {}),
        Authorization: `Bearer ${token}`,
      },
    });

    if (response.status === 401) {
      handleLogout();
      throw new Error('Sesi login berakhir. Silakan login kembali.');
    }

    if (!response.ok) {
      throw new Error(await readError(response));
    }

    if (response.status === 204) {
      return null;
    }

    return response.json();
  }

  useEffect(() => {
    if (!token) return;

    async function loadCats() {
      try {
        const data = await apiRequest(API_URL);
        setCats(data.map(mapCat));
      } catch (error) {
        console.error('Gagal mengambil data kucing:', error);
        window.alert(error.message);
      }
    }

    loadCats();
  }, [token]);

  function toggleFavorite(id) {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  async function generateCatDraft() {
    if (aiPrompt.trim().length < 10) {
      window.alert('Deskripsi minimal 10 karakter.');
      return;
    }

    setAiLoading(true);

    try {
      const result = await apiRequest(AI_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description: aiPrompt.trim(),
        }),
      });

      const draft = result.data;

      setName(draft.name || '');
      setScientificName(draft.scientificName || 'Felis catus');
      setOrigin(draft.origin || '');
      setDescription(draft.description || '');

      const parsedLifespan = Number.parseInt(
        String(draft.lifespan || '').match(/\d+/)?.[0] || '15',
        10
      );

      setLifespan(
        parsedLifespan >= 1 && parsedLifespan <= 40
          ? String(parsedLifespan)
          : '15'
      );

      window.alert(
        'Draft profil berhasil dibuat. Periksa dan edit hasilnya sebelum menyimpan.'
      );
    } catch (error) {
      window.alert(`Gagal membuat draft AI: ${error.message}`);
    } finally {
      setAiLoading(false);
    }
  }

  async function addCat(event) {
    event.preventDefault();

    const cleanName = name.trim();
    const cleanDescription = description.trim();
    const numericLifespan = Number(lifespan);

    if (!cleanName || !cleanDescription) {
      window.alert('Nama ras dan deskripsi wajib diisi.');
      return;
    }

    if (
      !Number.isInteger(numericLifespan) ||
      numericLifespan < 1 ||
      numericLifespan > 40
    ) {
      window.alert('Usia hidup harus berupa angka antara 1 sampai 40 tahun.');
      return;
    }

    try {
      const createdCat = await apiRequest(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          scientificName: scientificName.trim() || 'Felis catus',
          origin: origin.trim() || 'Belum diketahui',
          description: cleanDescription,
          lifespan: numericLifespan,
        }),
      });

      setCats((current) => [...current, mapCat(createdCat)]);

      setName('');
      setTrait('Ramah');
      setScientificName('Felis catus');
      setOrigin('');
      setDescription('');
      setLifespan('15');
      setAiPrompt('');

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
      const updatedCat = await apiRequest(`${API_URL}/${cat.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newName.trim(),
          description: newDescription.trim(),
        }),
      });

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
      await apiRequest(`${API_URL}/${cat.id}`, {
        method: 'DELETE',
      });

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

  if (!token) {
    return <AuthPanel onLogin={handleLogin} />;
  }

  return (
    <div className={`app ${dark ? 'dark-theme' : ''}`}>
      <Header
        dark={dark}
        onToggleTheme={() => setDark((value) => !value)}
        user={user}
        onLogout={handleLogout}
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
          scientificName={scientificName}
          setScientificName={setScientificName}
          origin={origin}
          setOrigin={setOrigin}
          description={description}
          setDescription={setDescription}
          lifespan={lifespan}
          setLifespan={setLifespan}
          aiPrompt={aiPrompt}
          setAiPrompt={setAiPrompt}
          onGenerate={generateCatDraft}
          aiLoading={aiLoading}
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