import React, { useState } from "react";

export default function App() {
  const [language, setLanguage] = useState("ha");

  const content = {
    ha: {
      name: "Nigeria Government Performance Database",
      subtitle: "Bayanan Ayyukan Gwamnati a Najeriya",
      description:
        "Dandalin samun sahihan bayanai kan shugabanni, ayyukan gwamnati, kasafin kuɗi da ayyukan raya ƙasa.",
      search: "Nemo shugaba, jiha ko aikin gwamnati...",
      leaders: "Shugabanni",
      projects: "Ayyukan Gwamnati",
      budgets: "Kasafin Kuɗi",
      states: "Jihohi da FCT",
      latest: "Sabbin Bayanai",
      message: "Bayanan da aka tantance za su bayyana a nan.",
      note: "Muna ƙoƙarin tabbatar da sahihancin kowane bayani ta hanyar amfani da majiyoyi masu inganci."
    },
    en: {
      name: "Nigeria Government Performance Database",
      subtitle: "Government Performance Information",
      description:
        "A platform for accessing reliable information about leaders, government projects, budgets and national development.",
      search: "Search for a leader, state or government project...",
      leaders: "Government Leaders",
      projects: "Government Projects",
      budgets: "Budgets",
      states: "States and FCT",
      latest: "Latest Information",
      message: "Verified information will appear here.",
      note: "We aim to verify every piece of information using reliable sources."
    }
  };

  const t = content[language];

  return (
    <main className="app">
      <header className="header">
        <div className="logo">NGPD</div>
        <button
          className="language"
          onClick={() =>
            setLanguage(language === "ha" ? "en" : "ha")
          }
        >
          {language === "ha" ? "English" : "Hausa"}
        </button>
      </header>

      <section className="hero">
        <p className="tag">NGPD • NIGERIA</p>
        <h1>{t.name}</h1>
        <h2>{t.subtitle}</h2>
        <p>{t.description}</p>

        <input
          className="search"
          type="search"
          placeholder={t.search}
        />
      </section>

      <section className="dashboard">
        <div className="dashboard-card">
          <h3>{t.leaders}</h3>
          <p>👤</p>
        </div>

        <div className="dashboard-card">
          <h3>{t.projects}</h3>
          <p>🏗️</p>
        </div>

        <div className="dashboard-card">
          <h3>{t.budgets}</h3>
          <p>💰</p>
        </div>

        <div className="dashboard-card">
          <h3>{t.states}</h3>
          <p>🇳🇬</p>
        </div>
      </section>

      <section className="latest">
        <h2>{t.latest}</h2>
        <p>{t.message}</p>
      </section>

      <footer>
        <p>{t.note}</p>
        <strong>NGPD © 2026</strong>
      </footer>
    </main>
  );
}
