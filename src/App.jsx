
import React, { useEffect, useState } from "react";
import { supabase } from "./supabase.js";
import "./style.css";

export default function App() {
  const [language, setLanguage] = useState("ha");

  const [counts, setCounts] = useState({
    states: 0,
    leaders: 0,
    projects: 0,
    budgets: 0
  });

  const [connection, setConnection] = useState("checking");
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let mounted = true;

    async function loadData() {
      if (!supabase) {
        if (mounted) {
          setConnection("missing");
          setLoading(false);
        }
        return;
      }

      const tables = [
        "states",
        "leaders",
        "projects",
        "budgets"
      ];

      try {
        const results = await Promise.all(
          tables.map((table) => {
            let query = supabase
              .from(table)
              .select("*");

            if (table !== "states") {
              query = query.eq("status", "published");
            }

            return query;
          })
        );

        const failed = results.find(
          (result) => result.error
        );

        if (failed) {
          throw failed.error;
        }

        if (mounted) {
          setCounts({
            states: results[0].data?.length || 0,
            leaders: results[1].data?.length || 0,
            projects: results[2].data?.length || 0,
            budgets: results[3].data?.length || 0
          });

          setConnection("connected");
        }

      } catch (error) {
        console.error("NGPD Database Error:", error);

        if (mounted) {
          setConnection("error");
        }

      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      mounted = false;
    };
  }, []);

  const content = {
    ha: {
      title: "Nigeria Government Performance Database",
      subtitle: "Bayanan Ayyukan Gwamnati a Najeriya",
      description:
        "Dandalin samun sahihan bayanai kan shugabanni, ayyukan gwamnati, kasafin kudi da ayyukan raya kasa.",
      search: "Nemo shugaba, jiha ko aikin gwamnati...",
      leaders: "Shugabanni",
      projects: "Ayyukan Gwamnati",
      budgets: "Kasafin Kudi",
      states: "Jihohi da FCT",
      latest: "Sabbin Bayanai",
      connected: "An hada da database cikin nasara.",
      checking: "Ana duba hadin database...",
      missing: "Ba a samu bayanan hadin Supabase ba.",
      error: "An samu matsala wajen hada database.",
      note:
        "Ana tantance bayanai ta hanyar amfani da sahihan majiyoyi.",
      loading: "Ana loda bayanai...",
      retry: "Sake bude shafin",
      welcome: "Barka da zuwa NGPD"
    },

    en: {
      title: "Nigeria Government Performance Database",
      subtitle: "Government Performance Information",
      description:
        "A platform for accessing reliable information about leaders, government projects, budgets and national development.",
      search: "Search for a leader, state or government project...",
      leaders: "Government Leaders",
      projects: "Government Projects",
      budgets: "Budgets",
      states: "States and FCT",
      latest: "Latest Information",
      connected: "Database connected successfully.",
      checking: "Checking database connection...",
      missing: "Supabase connection details are missing.",
      error: "There was a problem connecting to the database.",
      note:
        "Information is checked using reliable sources.",
      loading: "Loading information...",
      retry: "Reload page",
      welcome: "Welcome to NGPD"
    }
  };

  const t = content[language];

  const connectionText = {
    connected: t.connected,
    checking: t.checking,
    missing: t.missing,
    error: t.error
  };

  return (
    <main className="app">

      <header className="header">
        <div className="logo">NGPD</div>

        <button
          className="language"
          onClick={() =>
            setLanguage(
              language === "ha" ? "en" : "ha"
            )
          }
        >
          {language === "ha" ? "English" : "Hausa"}
        </button>
      </header>

      <section className="hero">

        <p className="tag">
          NGPD • NIGERIA
        </p>

        <h1>{t.title}</h1>

        <h2>{t.subtitle}</h2>

        <p>{t.description}</p>

        <input
          className="search"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t.search}
        />

      </section>

      <section className="dashboard">

        <div className="dashboard-card">
          <h3>{t.leaders}</h3>
          <p>👤</p>
          <strong>{counts.leaders}</strong>
        </div>

        <div className="dashboard-card">
          <h3>{t.projects}</h3>
          <p>🏗️</p>
          <strong>{counts.projects}</strong>
        </div>

        <div className="dashboard-card">
          <h3>{t.budgets}</h3>
          <p>💰</p>
          <strong>{counts.budgets}</strong>
        </div>

        <div className="dashboard-card">
          <h3>{t.states}</h3>
          <p>🇳🇬</p>
          <strong>{counts.states}</strong>
        </div>

      </section>

      <section className="latest">

        <h2>{t.latest}</h2>

        <p>
          {loading
            ? t.loading
            : connectionText[connection]}
        </p>

        {connection === "error" && (
          <button
            onClick={() => window.location.reload()}
          >
            {t.retry}
          </button>
        )}

      </section>

      <footer>

        <p>{t.note}</p>

        <strong>NGPD © 2026</strong>

      </footer>

    </main>
  );
}
