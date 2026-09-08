/**
 * Wolof Voice - Widget de Navigation Universel & Bidirectionnel
 * Permet de lier tous les écrans du projet, de naviguer entre étapes logiques (Précédent / Suivant)
 * et de revenir au Portail Frontend Maître à tout moment.
 */
(function () {
  'use strict';

  // 1. Définition des 5 Flux Logiques et de leurs écrans
  const FLOWS = [
    {
      id: 'auth_payment',
      title: '🔑 Authentification & Monétisation',
      color: '#3b82f6',
      screens: [
        { file: "Ecran d'inscription.html", title: "Inscription & Bienvenue", badge: "Accès" },
        { file: "détail des forfait.html", title: "Choix des Forfaits (Standard/Premium)", badge: "Offres" },
        { file: "paiement par carte bancaire.html", title: "Paiement par Carte Bancaire", badge: "Checkout" },
        { file: "paiement par mobile monney.html", title: "Paiement par Mobile Money (Wave/OM)", badge: "Checkout" },
        { file: "reussite de paiement standard.html", title: "Succès Paiement Standard", badge: "Succès" },
        { file: "réussite de paiement.html", title: "Succès Paiement VIP / Premium", badge: "Succès" },
        { file: "echec de paiement.html", title: "Gestion d'Échec de Paiement", badge: "Alerte" },
        { file: "app.html", title: "Hub Applicatif Membre (App)", badge: "Hub" }
      ]
    },
    {
      id: 'avatars_veo',
      title: '🎬 Avatars 3D & Vidéo Veo 3',
      color: '#a855f7',
      screens: [
        { file: "Studio-avatar-cartoon3D.html", title: "Studio Avatars Cartoon 3D", badge: "Studio" },
        { file: "Studio-avatar-humanoide.html", title: "Studio Avatars Humanoïdes", badge: "Studio" },
        { file: "Script to vidéo cartoon 3D Sira.html", title: "Script to Vidéo — Sira (3D)", badge: "Personnage" },
        { file: "Script to vidéo cartoon Modou le sage.html", title: "Script to Vidéo — Modou le Sage", badge: "Personnage" },
        { file: "Script to vidéo Seynabou 3D cartoon.html", title: "Script to Vidéo — Seynabou (3D)", badge: "Personnage" },
        { file: "mode génération vidéo avatar script.html", title: "Mode Génération Vidéo Script", badge: "Génération" },
        { file: "mode génération vidéo d'aperçu avatar Moussa.html", title: "Aperçu Avatar Moussa", badge: "Aperçu" },
        { file: "Liste d'extension des autres avatar.html", title: "Extension & Catalogue Avatars", badge: "Catalogue" },
        { file: "Veo 3 de Wolof_Voice.html", title: "Moteur Vidéo Veo 3 Wolof Voice", badge: "Moteur IA" },
        { file: "Exemple vidéo génèré par Véo_Wolof_Voice.html", title: "Rendu Vidéo Finalisé Veo 3", badge: "Rendu" }
      ]
    },
    {
      id: 'voice_cloning',
      title: '🎙️ Synthèse Vocale & Clonage',
      color: '#10b981',
      screens: [
        { file: "text to speech.html", title: "Synthèse Vocale Standard (TTS)", badge: "TTS" },
        { file: "synthèse vocale premum.html", title: "Synthèse Vocale Wolof Premium", badge: "TTS HD" },
        { file: "lecteurs.html", title: "Écran Lecteurs Audio Principal", badge: "Lecteur" },
        { file: "profil d'artiste.html", title: "Profils Artistes & Animateurs", badge: "Artistes" },
        { file: "studio d'enrigistrement.html", title: "Studio d'Enregistrement Voix", badge: "Studio" },
        { file: "Colonage.html", title: "Lancement du Clonage de Voix", badge: "Clonage" },
        { file: "traitement du colone.html", title: "Traitement du Clonage IA", badge: "En cours" },
        { file: "confirmation colone réussi.html", title: "Confirmation Clonage Réussi", badge: "Succès" },
        { file: "bibliothèque colonage.html", title: "Bibliothèque des Voix Clonées", badge: "Bibliothèque" }
      ]
    },
    {
      id: 'music_stories',
      title: '🪘 Musique AI & Contes Africains',
      color: '#f59e0b',
      screens: [
        { file: "Studio création music AI.html", title: "Studio de Création Musique AI", badge: "Studio" },
        { file: "Création de music d'arrière plan AI.html", title: "Création Musique de Fond AI", badge: "Fond AI" },
        { file: "Studio de crétion music AI d'arrière plan.html", title: "Mixage & Arrière-Plan AI", badge: "Mixage" },
        { file: "Musique d'arrière plan tradi rythme du saloum.html", title: "Rythme Traditionnel du Saloum", badge: "Saloum" },
        { file: "Music d'arrière mélodie Mandingue.html", title: "Mélodie Mandingue Traditionnelle", badge: "Mandingue" },
        { file: "Conte africain avec music d'arrière plan kora.html", title: "Contes Africains & Kora", badge: "Contes" },
        { file: "Script synthèse conte africaine.html", title: "Script & Synthèse du Conte", badge: "Script" },
        { file: "lecture audio conte.html", title: "Lecture Audio Conte Brut", badge: "Lecture" },
        { file: "lecture audio conte avec music arrière plan djiémé posé.html", title: "Conte + Musique Djembé Posé", badge: "Mix Final" },
        { file: "Studio de création livre audio.html", title: "Studio Création Livres Audio", badge: "Studio" },
        { file: "Exemple de livre audio.html", title: "Exemple de Livre Audio Wolof", badge: "Rendu" }
      ]
    },
    {
      id: 'translation_tools',
      title: '🗣️ Traduction & Outils Système',
      color: '#06b6d4',
      screens: [
        { file: "Studio de traducteur trilingue.html", title: "Traducteur IA Trilingue (Wolof/FR/EN)", badge: "Traduction" },
        { file: "Agent Support AI trilingle.html", title: "Agent Support Client AI", badge: "Support" },
        { file: "bibliothèque projet.html", title: "Bibliothèque Générale Projets", badge: "Projets" },
        { file: "historique.html", title: "Historique Utilisateur & Activité", badge: "Historique" }
      ]
    }
  ];

  // 2. Détection de la page actuelle
  const currentPath = decodeURIComponent(window.location.pathname).replace(/\\/g, '/');
  const currentFileName = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';

  let currentFlow = null;
  let currentIndexInFlow = -1;
  let currentScreenInfo = null;

  for (const flow of FLOWS) {
    const idx = flow.screens.findIndex(s => s.file.toLowerCase() === currentFileName.toLowerCase());
    if (idx !== -1) {
      currentFlow = flow;
      currentIndexInFlow = idx;
      currentScreenInfo = flow.screens[idx];
      break;
    }
  }

  const prevScreen = (currentFlow && currentIndexInFlow > 0) ? currentFlow.screens[currentIndexInFlow - 1] : null;
  const nextScreen = (currentFlow && currentIndexInFlow < currentFlow.screens.length - 1) ? currentFlow.screens[currentIndexInFlow + 1] : null;

  // 3. Injection des Styles CSS Isolés
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    #wv-nav-root * {
      box-sizing: border-box;
      font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif;
    }
    #wv-nav-pill {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 9999999;
      display: flex;
      align-items: center;
      gap: 10px;
      background: rgba(15, 18, 28, 0.85);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 40px;
      padding: 10px 18px;
      color: #fff;
      cursor: pointer;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(16, 185, 129, 0.3);
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      user-select: none;
    }
    #wv-nav-pill:hover {
      transform: translateY(-3px) scale(1.02);
      box-shadow: 0 14px 35px rgba(0, 0, 0, 0.6), 0 0 25px rgba(16, 185, 129, 0.5);
      border-color: rgba(16, 185, 129, 0.6);
    }
    #wv-nav-pill .wv-pulse-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #10b981;
      box-shadow: 0 0 10px #10b981;
      animation: wv-pulse 2s infinite;
    }
    @keyframes wv-pulse {
      0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
      70% { transform: scale(1.1); box-shadow: 0 0 0 8px rgba(16, 185, 129, 0); }
      100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
    }
    #wv-nav-pill .wv-pill-label {
      font-size: 13px;
      font-weight: 600;
      letter-spacing: 0.3px;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    #wv-nav-pill .wv-pill-sub {
      font-size: 11px;
      color: #9ca3af;
      max-width: 140px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    /* Backdrop */
    #wv-drawer-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(4, 7, 15, 0.65);
      backdrop-filter: blur(6px);
      z-index: 9999998;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s ease;
    }
    #wv-drawer-backdrop.wv-open {
      opacity: 1;
      pointer-events: auto;
    }
    /* Drawer */
    #wv-drawer {
      position: fixed;
      top: 0;
      right: -480px;
      width: 440px;
      max-width: 90vw;
      height: 100vh;
      background: #0d111a;
      border-left: 1px solid rgba(255, 255, 255, 0.12);
      box-shadow: -15px 0 45px rgba(0, 0, 0, 0.7);
      z-index: 9999999;
      display: flex;
      flex-direction: column;
      transition: right 0.35s cubic-bezier(0.16, 1, 0.3, 1);
      color: #f3f4f6;
    }
    #wv-drawer.wv-open {
      right: 0;
    }
    /* Drawer Header */
    .wv-drawer-header {
      padding: 20px;
      background: linear-gradient(180deg, rgba(16, 185, 129, 0.15) 0%, rgba(13, 17, 26, 0.8) 100%);
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .wv-header-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .wv-brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .wv-brand-icon {
      width: 32px;
      height: 32px;
      border-radius: 8px;
      background: linear-gradient(135deg, #10b981, #059669);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      box-shadow: 0 4px 12px rgba(16, 185, 129, 0.4);
    }
    .wv-brand-title {
      font-size: 16px;
      font-weight: 700;
      color: #fff;
      letter-spacing: 0.5px;
    }
    .wv-close-btn {
      background: rgba(255, 255, 255, 0.08);
      border: none;
      color: #9ca3af;
      width: 32px;
      height: 32px;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      transition: all 0.2s;
    }
    .wv-close-btn:hover {
      background: rgba(239, 68, 68, 0.2);
      color: #ef4444;
    }
    .wv-hub-link {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 10px 14px;
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(6, 182, 212, 0.2));
      border: 1px solid rgba(16, 185, 129, 0.4);
      border-radius: 8px;
      color: #34d399;
      text-decoration: none;
      font-size: 13px;
      font-weight: 600;
      transition: all 0.2s;
    }
    .wv-hub-link:hover {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.35), rgba(6, 182, 212, 0.35));
      border-color: #34d399;
      color: #fff;
    }
    /* Flow Step Navigation */
    .wv-step-nav {
      display: flex;
      gap: 8px;
      margin-top: 4px;
    }
    .wv-step-btn {
      flex: 1;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 12px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 6px;
      color: #d1d5db;
      text-decoration: none;
      font-size: 12px;
      font-weight: 500;
      transition: all 0.2s;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .wv-step-btn:hover {
      background: rgba(255, 255, 255, 0.12);
      color: #fff;
      border-color: rgba(255, 255, 255, 0.25);
    }
    .wv-step-btn.wv-disabled {
      opacity: 0.35;
      pointer-events: none;
    }
    /* Search Bar */
    .wv-search-box {
      padding: 12px 20px 8px 20px;
    }
    .wv-search-input {
      width: 100%;
      padding: 9px 14px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      color: #fff;
      font-size: 13px;
      outline: none;
      transition: border-color 0.2s;
    }
    .wv-search-input:focus {
      border-color: #10b981;
      background: rgba(255, 255, 255, 0.08);
    }
    /* Drawer Body */
    .wv-drawer-body {
      flex: 1;
      overflow-y: auto;
      padding: 10px 20px 30px 20px;
    }
    .wv-drawer-body::-webkit-scrollbar {
      width: 6px;
    }
    .wv-drawer-body::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.15);
      border-radius: 3px;
    }
    /* Flow Section */
    .wv-flow-section {
      margin-bottom: 18px;
      background: rgba(255, 255, 255, 0.02);
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 10px;
      overflow: hidden;
    }
    .wv-flow-title {
      padding: 10px 14px;
      font-size: 13px;
      font-weight: 700;
      color: #e5e7eb;
      background: rgba(255, 255, 255, 0.03);
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .wv-screen-list {
      list-style: none;
      padding: 4px;
      margin: 0;
    }
    .wv-screen-item {
      margin: 2px 0;
    }
    .wv-screen-link {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 7px 10px;
      border-radius: 6px;
      color: #9ca3af;
      text-decoration: none;
      font-size: 12px;
      transition: all 0.15s;
    }
    .wv-screen-link:hover {
      background: rgba(255, 255, 255, 0.08);
      color: #fff;
    }
    .wv-screen-link.wv-current {
      background: rgba(16, 185, 129, 0.18);
      color: #34d399;
      font-weight: 600;
      border-left: 3px solid #10b981;
    }
    .wv-screen-badge {
      font-size: 10px;
      padding: 2px 6px;
      border-radius: 4px;
      background: rgba(255, 255, 255, 0.08);
      color: #d1d5db;
    }
    .wv-screen-link.wv-current .wv-screen-badge {
      background: #10b981;
      color: #000;
      font-weight: bold;
    }
  `;
  document.head.appendChild(styleEl);

  // 4. Construction du DOM du Widget
  const rootEl = document.createElement('div');
  rootEl.id = 'wv-nav-root';

  // Déterminer le lien vers l'index maître (à la racine ou dans le dossier)
  const isInsideStitchDir = currentPath.includes('Forme.google.stich');
  const masterHubHref = isInsideStitchDir ? '../index.html' : './index.html';
  const stitchHubHref = isInsideStitchDir ? './index.html' : './Forme.google.stich/index.html';

  const pillLabel = currentScreenInfo ? currentScreenInfo.title : "Menu Wolof Voice";

  rootEl.innerHTML = `
    <!-- Bouton Flottant -->
    <div id="wv-nav-pill" title="Ouvrir la navigation de l'application">
      <div class="wv-pulse-dot"></div>
      <div class="wv-pill-label">
        <span>🧭 Wolof Voice</span>
        <span class="wv-pill-sub">• ${escapeHtml(pillLabel)}</span>
      </div>
    </div>

    <!-- Backdrop -->
    <div id="wv-drawer-backdrop"></div>

    <!-- Tiroir Latéral -->
    <div id="wv-drawer">
      <div class="wv-drawer-header">
        <div class="wv-header-top">
          <div class="wv-brand">
            <div class="wv-brand-icon">⚡</div>
            <div class="wv-brand-title">Wolof Voice UI</div>
          </div>
          <button class="wv-close-btn" id="wv-close-drawer" title="Fermer">✕</button>
        </div>

        <a href="${masterHubHref}" class="wv-hub-link">
          <span>🏠</span>
          <span>Accéder au Portail Frontend Maître</span>
        </a>

        <!-- Étapes Précédent / Suivant dans le flux en cours -->
        <div class="wv-step-nav">
          <a href="${prevScreen ? prevScreen.file : '#'}" class="wv-step-btn ${!prevScreen ? 'wv-disabled' : ''}" title="${prevScreen ? prevScreen.title : 'Aucun'}">
            <span>⬅️</span>
            <span>${prevScreen ? escapeHtml(prevScreen.title) : 'Début du flux'}</span>
          </a>
          <a href="${nextScreen ? nextScreen.file : '#'}" class="wv-step-btn ${!nextScreen ? 'wv-disabled' : ''}" title="${nextScreen ? nextScreen.title : 'Aucun'}">
            <span>${nextScreen ? escapeHtml(nextScreen.title) : 'Fin du flux'}</span>
            <span>➡️</span>
          </a>
        </div>
      </div>

      <!-- Recherche Rapide -->
      <div class="wv-search-box">
        <input type="text" id="wv-search-input" class="wv-search-input" placeholder="🔍 Rechercher parmi les 43 écrans..." />
      </div>

      <!-- Liste des Parcours et Écrans -->
      <div class="wv-drawer-body" id="wv-drawer-body">
        ${FLOWS.map(flow => `
          <div class="wv-flow-section" data-flow-id="${flow.id}">
            <div class="wv-flow-title" style="border-left: 3px solid ${flow.color};">
              <span>${escapeHtml(flow.title)}</span>
              <span style="font-size: 11px; opacity: 0.7;">${flow.screens.length} écrans</span>
            </div>
            <ul class="wv-screen-list">
              ${flow.screens.map(screen => {
    const isCurrent = screen.file.toLowerCase() === currentFileName.toLowerCase();
    return `
                  <li class="wv-screen-item" data-title="${escapeHtml(screen.title.toLowerCase())}">
                    <a href="${screen.file}" class="wv-screen-link ${isCurrent ? 'wv-current' : ''}">
                      <span>${isCurrent ? '👉 ' : ''}${escapeHtml(screen.title)}</span>
                      <span class="wv-screen-badge">${escapeHtml(screen.badge)}</span>
                    </a>
                  </li>
                `;
  }).join('')}
            </ul>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  document.body.appendChild(rootEl);

  // 5. Gestion des Événements
  const pillBtn = document.getElementById('wv-nav-pill');
  const drawer = document.getElementById('wv-drawer');
  const backdrop = document.getElementById('wv-drawer-backdrop');
  const closeBtn = document.getElementById('wv-close-drawer');
  const searchInput = document.getElementById('wv-search-input');

  function openDrawer() {
    drawer.classList.add('wv-open');
    backdrop.classList.add('wv-open');
    searchInput.focus();
  }

  function closeDrawer() {
    drawer.classList.remove('wv-open');
    backdrop.classList.remove('wv-open');
  }

  pillBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });

  // Filtrage en temps réel
  searchInput.addEventListener('input', function () {
    const q = this.value.trim().toLowerCase();
    const sections = document.querySelectorAll('.wv-flow-section');

    sections.forEach(section => {
      const items = section.querySelectorAll('.wv-screen-item');
      let sectionHasMatch = false;

      items.forEach(item => {
        const text = item.getAttribute('data-title') || '';
        if (text.includes(q)) {
          item.style.display = 'block';
          sectionHasMatch = true;
        } else {
          item.style.display = 'none';
        }
      });

      section.style.display = sectionHasMatch ? 'block' : 'none';
    });
  });

  function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

})();
