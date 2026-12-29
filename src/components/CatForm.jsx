import React from 'react';

export default function CatForm({
  name,
  setName,
  trait,
  setTrait,
  scientificName,
  setScientificName,
  origin,
  setOrigin,
  description,
  setDescription,
  lifespan,
  setLifespan,
  aiPrompt,
  setAiPrompt,
  onGenerate,
  aiLoading,
  onSubmit,
}) {
  return (
    <form className="add-cat-form ai-cat-form" onSubmit={onSubmit}>
      <div className="ai-cat-heading">
        <div>
          <h3>Tambah ras kucing</h3>
          <p>
            Tambahkan data ras kucing secara manual atau
            gunakan bantuan AI.
          </p>
        </div>
      </div>

      <section className="ai-generator-panel">
        <div className="ai-generator-heading">
          <span className="ai-generator-icon">✨</span>
          <div>
            <h4>Bantuan AI</h4>
            <p>
              Jelaskan karakteristik kucing untuk membuat
              draft profil secara otomatis.
            </p>
          </div>
        </div>

        <label htmlFor="aiPrompt">Deskripsi untuk AI</label>

        <textarea
          id="aiPrompt"
          className="ai-prompt-input"
          value={aiPrompt}
          onChange={(event) => setAiPrompt(event.target.value)}
          placeholder="Contoh: Kucing berbulu panjang, wajah bulat, berasal dari Persia, dan memiliki sifat tenang."
          rows={3}
        />

        <button
          className="button ai-generate-button"
          type="button"
          onClick={onGenerate}
          disabled={aiLoading || aiPrompt.trim().length < 10}
        >
          {aiLoading
            ? 'Sedang membuat draft...'
            : '✨ Generate dengan AI'}
        </button>
      </section>

      <div className="ai-cat-field">
        <label htmlFor="catName">Nama ras kucing</label>
        <input
          id="catName"
          name="catName"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Contoh: Anggora"
          required
        />
      </div>

      <div className="ai-cat-field">
        <label htmlFor="scientificName">Nama ilmiah</label>
        <input
          id="scientificName"
          value={scientificName}
          onChange={(event) => setScientificName(event.target.value)}
          placeholder="Contoh: Felis catus"
        />
      </div>

      <div className="ai-cat-field">
        <label htmlFor="catOrigin">Asal ras</label>
        <input
          id="catOrigin"
          value={origin}
          onChange={(event) => setOrigin(event.target.value)}
          placeholder="Contoh: Persia"
        />
      </div>

      <div className="ai-cat-field">
        <label htmlFor="catLifespan">
          Perkiraan usia hidup (tahun)
        </label>
        <input
          id="catLifespan"
          type="number"
          min="1"
          max="40"
          value={lifespan}
          onChange={(event) => setLifespan(event.target.value)}
        />
      </div>

      <div className="ai-cat-field ai-cat-description">
        <label htmlFor="catDescription">Deskripsi ras kucing</label>
        <textarea
          id="catDescription"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Tuliskan deskripsi singkat tentang ras kucing..."
          rows={4}
          required
        />
      </div>

      <div className="ai-cat-field">
        <label htmlFor="catTrait">Karakter kucing</label>
        <select
          id="catTrait"
          value={trait}
          onChange={(event) => setTrait(event.target.value)}
        >
          <option value="Ramah">Ramah</option>
          <option value="Aktif">Aktif</option>
          <option value="Tenang">Tenang</option>
        </select>
      </div>

      <div className="ai-cat-submit">
        <button className="button button-coral" type="submit">
          + Tambah ke Meowpedia
        </button>
      </div>
    </form>
  );
}