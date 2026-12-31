/* ==========================================================================
   HUDA PHILOSOPHY — POKÉMON-STYLE CARD GENERATOR (app.js)
   Generates 10 random Pokémon TCG style cards tailored for the Classification
   Game («هل المفاهيم الرياضية في أصلها ترجع إلى العقل أم التجربة الحسية؟»).
   ========================================================================== */

(() => {
  "use strict";

  /* ---------- 1. Official Classification Game Content (36 Blocks) ---------- */
  const CLASSIFICATION_GAME = {
    feature: "classification_game",
    topic: "هل المفاهيم الرياضية في أصلها ترجع إلى العقل أم التجربة الحسية؟",
    total_blocks: 36,
    blocks: [
      { id: "B01", text: "الرياضيات علم الكمّ المتصل وهو الهندسة والكمّ المنفصل وهو الجبر والحساب.", target: "Z1-1" },
      { id: "B02", text: "مصدر المفاهيم الرياضية ونشأتها الأولى بين كونها فطرية قبْلية أو مكتسبة من الواقع.", target: "Z1-2" },
      { id: "B03", text: "هل المفاهيم الرياضية في أصلها ترجع إلى العقل أم التجربة الحسية؟", target: "Z1-3" },
      { id: "B04", text: "هل المفاهيم الرياضية فطرية مجردة أم مكتسبة من الواقع المحسوس؟", target: "Z1-3" },
      { id: "B05", text: "الأطروحة القائلة إنّ المفاهيم الرياضية فطرية قبْلية ومجردة ابتكرها العقل بعيداً عن التجربة الحسية.", target: "Z2-1" },
      { id: "B06", text: "مسلّمة فطرية العقل وقبْلية مبادئه السابقة على كلّ تجربة حسية في بناء المعرفة الرياضية.", target: "Z2-1" },
      { id: "B07", text: "أفلاطون", target: "Z2-2" },
      { id: "B08", text: "رينيه ديكارت", target: "Z2-2" },
      { id: "B09", text: "إيمانويل كانط", target: "Z2-2" },
      { id: "B10", text: "إدموند غوبلو", target: "Z2-2" },
      { id: "B11", text: "المفاهيم الرياضية حقائق أزلية ثابتة في عالم المثل يتذكّرها الإنسان بالعقل في عالم الحس.", target: "Z2-3" },
      { id: "B12", text: "المبادئ الرياضية أفكار فطرية واضحة وبديهية أودعها الله في العقل منذ البداية ولا يمكن الشك فيها.", target: "Z2-3" },
      { id: "B13", text: "المفاهيم الرياضية تقوم على صورتَي الزمان والمكان القبْليتين في العقل، والعدد معطى عقلي سابق على التجربة.", target: "Z2-3" },
      { id: "B14", text: "المفاهيم الرياضية عالم افتراضي عقلي مستقل عن الواقع الحسي وتختلف موضوعاته عن المحسوسات في الدقة والثبات.", target: "Z2-3" },
      { id: "B15", text: "«المعرفة تذكر والجهل نسيان»", target: "Z2-4" },
      { id: "B16", text: "«المعاني الرياضية فطرية أودعها الله فينا منذ البداية»", target: "Z2-4" },
      { id: "B17", text: "«العدد معطى عقلي وليس وجوداً مستقلاً»", target: "Z2-4" },
      { id: "B18", text: "«الرياضيات مستقلة عن الواقع، ولا تشترط مطابقتها له لتكون صحيحة»", target: "Z2-4" },
      { id: "B19", text: "لو كانت المفاهيم الرياضية فطرية وموزّعة بالتساوي لتساوى الناس في فهمها، وهو ما يكذّبه الواقع.", target: "Z2-5" },
      { id: "B20", text: "المبالغة في تقديس العقل وإغفال حاجة الطفل الصغير إلى الأصابع والخشيبات في تعلّم الأعداد.", target: "Z2-5" },
      { id: "B21", text: "الأطروحة القائلة إنّ المفاهيم الرياضية مكتسبة من الواقع الخارجي ومستمدة من الحواس والممارسة الميدانية.", target: "Z3-1" },
      { id: "B22", text: "مسلّمة أنّ العقل يولد صفحة بيضاء خالية من أيّة مفاهيم رياضية فطرية مسبقة.", target: "Z3-1" },
      { id: "B23", text: "إقليدس", target: "Z3-2" },
      { id: "B24", text: "جون لوك", target: "Z3-2" },
      { id: "B25", text: "ديفيد هيوم", target: "Z3-2" },
      { id: "B26", text: "جون ستيوارت ميل", target: "Z3-2" },
      { id: "B27", text: "الرياضيات ممارسة ميدانية وتجريبية تحتاج إلى رسم الأشكال وملاحظتها واقعياً لا الاكتفاء بالتصوّر والخيال.", target: "Z3-3" },
      { id: "B28", text: "يكتسب الإنسان فكرة العدد تدريجياً من التجربة الحسية والاحتكاك بالمعدودات، وتفتقر الشعوب البدائية للأعداد الكبيرة.", target: "Z3-3" },
      { id: "B29", text: "لا يملك العقل قدرة على ابتكار المفاهيم الرياضية بمعزل عن الحواس، بل يستمدّها من الانطباعات الحسية.", target: "Z3-3" },
      { id: "B30", text: "المفاهيم والأشكال الهندسية والأعداد ليست إلا نسخاً وتعميمات مستوحاة من مظاهر الطبيعة المحسوسة.", target: "Z3-3" },
      { id: "B31", text: "«لا يدرس الرياضيات من لا يلطخ ثيابه»", target: "Z3-4" },
      { id: "B32", text: "«التجربة هي المصدر الوحيد لمعرفتنا»", target: "Z3-4" },
      { id: "B33", text: "«الحواس هي الوسائل الوحيدة للمعرفة»", target: "Z3-4" },
      { id: "B34", text: "«الرياضيات وليدة البيئة»", target: "Z3-4" },
      { id: "B35", text: "لو كانت الحواس وحدها مصدر الرياضيات لاستطاع الحيوان إنتاج هذا العلم لاشتراكه مع الإنسان فيها.", target: "Z3-5" },
      { id: "B36", text: "عجز التجربة الحسية عن تفسير المفاهيم المجردة التي لا نظير لها في الواقع كالصفر والأعداد السالبة.", target: "Z3-5" }
    ]
  };

  /* ---------- 2. 10 Authentic Pokémon TCG Card Archetypes ---------- */
  const ELEMENT_ICONS = {
    water: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.4C12 2.4 5.2 10.3 5.2 14.9A6.8 6.8 0 0 0 18.8 14.9C18.8 10.3 12 2.4 12 2.4Zm-2.4 13.7a3.2 3.2 0 0 1-1.3-2.9c0-.4.5-.5.7-.2.7 1.1 1.4 2 2.5 2.5.4.2.2.8-.2.8a3.2 3.2 0 0 1-1.7-.2Z"/></svg>`,
    fire: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.6 2.2c.4 3-1.4 4.9-2.8 6.5-1.6 1.8-2.8 3.3-2.8 5.8a4 4 0 0 0 8 0c0-1.6-.7-2.9-1.7-4.1-.2-.3.1-.7.5-.6 2.7.9 4.7 3.5 4.7 6.5a7.5 7.5 0 0 1-15 0c0-4.4 3.4-7.1 5.6-9.8 1.2-1.4 2.4-2.8 2.8-4.5.1-.4.6-.4.7.2Z"/></svg>`,
    grass: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.8 4.2C13 3.9 7.6 7.4 5.5 13.1c-.8 2.2-.6 4.4-.2 5.6l4.9-4.9c.4-.4 1-.4 1.4 0s.4 1 0 1.4l-4.9 4.9c1.2.4 3.4.6 5.6-.2 5.7-2.1 9.2-7.5 8.9-14.3a1.4 1.4 0 0 0-1.4-1.4Z"/></svg>`,
    psychic: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 5.5C6.8 5.5 2.7 9.4 1.5 12c1.2 2.6 5.3 6.5 10.5 6.5s9.3-3.9 10.5-6.5C21.3 9.4 17.2 5.5 12 5.5Zm0 10.2a3.7 3.7 0 1 1 0-7.4 3.7 3.7 0 0 1 0 7.4Zm0-5.7a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"/></svg>`,
    lightning: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.8 2 4.5 13.2h6.4L9.7 22l9.8-11.6h-6.3L13.8 2Z"/></svg>`,
    vstar: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2 14.5 9.5 21.8 12 14.5 14.5 12 21.8 9.5 14.5 2.2 12 9.5 9.5 12 2.2Z"/></svg>`,
    trainer: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-11A2.5 2.5 0 0 1 6.5 4Zm1.5 4v2h8V8H8Zm0 4v2h8v-2H8Zm0 4v2h5v-2H8Z"/></svg>`,
    fairy: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5 14.3 8.2 20.5 7.5 16.2 12 20.5 16.5 14.3 15.8 12 21.5 9.7 15.8 3.5 16.5 7.8 12 3.5 7.5 9.7 8.2 12 2.5Z"/></svg>`,
    dragon: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.8 19.6 7v10L12 21.2 4.4 17V7L12 2.8Zm0 4L8.2 9v6l3.8 2.2 3.8-2.2V9L12 6.8Z"/></svg>`,
    metal: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.4 20.4 7.2v9.6L12 21.6 3.6 16.8V7.2L12 2.4Zm0 3.4L6.8 8.8v6.4l5.2 3 5.2-3V8.8L12 5.8Zm0 2.8a3.4 3.4 0 1 1 0 6.8 3.4 3.4 0 0 1 0-6.8Z"/></svg>`
  };

  const CARD_ARCHETYPES = [
    {
      id: "water-classic",
      nameAr: "كلاسيك الماء · هدى",
      editionAr: "إصدار السماء",
      icon: "water",
      rarity: "●",
      dotColor: "#48b2e6"
    },
    {
      id: "fire-ember",
      nameAr: "لهيب النار · Holo",
      editionAr: "لهيب نادر",
      icon: "fire",
      rarity: "◆",
      dotColor: "#eb5522"
    },
    {
      id: "grass-meadow",
      nameAr: "أوراق الطبيعة",
      editionAr: "أوراق الطبيعة",
      icon: "grass",
      rarity: "●",
      dotColor: "#5aa838"
    },
    {
      id: "psychic-v",
      nameAr: "الأثير الفلسفي · V",
      editionAr: "إصدار V لامع",
      icon: "psychic",
      rarity: "★",
      dotColor: "#9b45d8"
    },
    {
      id: "lightning-goldstar",
      nameAr: "نجمة البرق الذهبية",
      editionAr: "النجمة الذهبية ★",
      icon: "lightning",
      rarity: "★",
      dotColor: "#eab308"
    },
    {
      id: "vstar-celestial",
      nameAr: "نجم الهدهد · VSTAR",
      editionAr: "إصدار VSTAR",
      icon: "vstar",
      rarity: "✦",
      dotColor: "#389ee0"
    },
    {
      id: "trainer-supporter",
      nameAr: "بطاقة الفيلسوف · Supporter",
      editionAr: "بطاقة الفيلسوف",
      icon: "trainer",
      rarity: "◆",
      dotColor: "#ec5b22"
    },
    {
      id: "fairy-light",
      nameAr: "النور الحالم · Light",
      editionAr: "النور الحالم",
      icon: "fairy",
      rarity: "★",
      dotColor: "#e84fa3"
    },
    {
      id: "dragon-gilded",
      nameAr: "التنين المذهّب · Gilded",
      editionAr: "التنين المذهّب",
      icon: "dragon",
      rarity: "★",
      dotColor: "#b68d23"
    },
    {
      id: "metal-prism",
      nameAr: "معدن المنطق · Prism",
      editionAr: "معدن منشوري",
      icon: "metal",
      rarity: "✦",
      dotColor: "#7f8fa2"
    }
  ];

  /* ---------- 3. Curated Pool of 32 Iconic Pokémon ---------- */
  const POKEMON_POOL = [
    { id: 25, name: "Pikachu" },
    { id: 6, name: "Charizard" },
    { id: 1, name: "Bulbasaur" },
    { id: 7, name: "Squirtle" },
    { id: 94, name: "Gengar" },
    { id: 133, name: "Eevee" },
    { id: 448, name: "Lucario" },
    { id: 150, name: "Mewtwo" },
    { id: 658, name: "Greninja" },
    { id: 282, name: "Gardevoir" },
    { id: 197, name: "Umbreon" },
    { id: 196, name: "Espeon" },
    { id: 700, name: "Sylveon" },
    { id: 149, name: "Dragonite" },
    { id: 384, name: "Rayquaza" },
    { id: 131, name: "Lapras" },
    { id: 65, name: "Alakazam" },
    { id: 376, name: "Metagross" },
    { id: 39, name: "Jigglypuff" },
    { id: 143, name: "Snorlax" },
    { id: 393, name: "Piplup" },
    { id: 249, name: "Lugia" },
    { id: 493, name: "Arceus" },
    { id: 778, name: "Mimikyu" },
    { id: 257, name: "Blaziken" },
    { id: 181, name: "Ampharos" },
    { id: 350, name: "Milotic" },
    { id: 571, name: "Zoroark" },
    { id: 445, name: "Garchomp" },
    { id: 468, name: "Togekiss" },
    { id: 212, name: "Scizor" },
    { id: 151, name: "Mew" }
  ];

  /* ---------- 4. Helper Utilities ---------- */
  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function getPokemonLocalUrl(id) {
    return `assets/pokemon/${id}.png`;
  }

  function getPokemonPrimaryUrl(id) {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  }

  function getPokemonFallbackUrl(id) {
    return `https://assets.pokemon.com/assets/cms2/img/pokedex/full/${String(id).padStart(3, "0")}.png`;
  }

  function getTextLengthClass(text) {
    const len = (text || "").trim().length;
    if (len <= 22) return "is-short";
    if (len <= 62) return "is-medium";
    if (len <= 95) return "is-long";
    return "is-xlarge";
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  /* ---------- 5. Reusable Pokémon Card DOM Factory ---------- */
  function createPokemonCardElement(cardData, options = {}) {
    const {
      emptyMode = false,
      showBlockId = false,
      dealIndex = 0,
      interactive = true,
      onInspect = null
    } = options;

    const archetype =
      CARD_ARCHETYPES.find((a) => a.id === cardData.archetypeId) || CARD_ARCHETYPES[0];
    const pokemon = cardData.pokemon;
    const text = cardData.text || "";
    const cardNumber = pad2(cardData.collectorNum || 1);

    const wrap = document.createElement("div");
    wrap.className = "poke-card-wrap";
    wrap.style.setProperty("--deal-index", dealIndex);
    if (interactive) {
      wrap.setAttribute("role", "button");
      wrap.setAttribute("tabindex", "0");
      wrap.setAttribute("aria-label", `بطاقة ${archetype.nameAr} — ${pokemon.name}`);
    }

    const card = document.createElement("article");
    card.className = `poke-card poke-card--${archetype.id}`;

    const inner = document.createElement("div");
    inner.className = "poke-card__inner";

    // Layered textures & subtle brand watermark
    const texture = document.createElement("div");
    texture.className = "poke-card__texture";
    const grain = document.createElement("div");
    grain.className = "poke-card__grain";

    const watermark = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    watermark.setAttribute("class", "poke-card__watermark");
    watermark.setAttribute("aria-hidden", "true");
    watermark.innerHTML = `<use href="#huda-hoopoe-mono"></use>`;

    // Header: SaaS Logo Pill + Elemental Orb
    const header = document.createElement("header");
    header.className = "poke-card__header";
    header.innerHTML = `
      <div class="poke-card__brand-pill">
        <svg class="poke-card__logo-mark" viewBox="0 0 54 54" aria-hidden="true">
          <use href="#huda-hoopoe-tile"></use>
        </svg>
        <span class="poke-card__brand-text">الفلسفة مع هدى</span>
      </div>
      <div class="poke-card__type-orb" aria-hidden="true">
        ${ELEMENT_ICONS[archetype.icon]}
      </div>
    `;

    // SECTION 1: Illustration Window (Random Pokémon + Scenic Stage + Ribbon)
    const artSection = document.createElement("section");
    artSection.className = "poke-card__art-section";
    artSection.setAttribute("aria-label", "صورة البطاقة");

    const artFrame = document.createElement("div");
    artFrame.className = "poke-card__art-frame";

    const artStage = document.createElement("div");
    artStage.className = "poke-card__art-stage";

    const rays = document.createElement("div");
    rays.className = "poke-card__art-rays";
    const aura = document.createElement("div");
    aura.className = "poke-card__art-aura";
    const horizon = document.createElement("div");
    horizon.className = "poke-card__art-horizon";
    const gloss = document.createElement("div");
    gloss.className = "poke-card__art-gloss";

    const img = document.createElement("img");
    img.className = "poke-card__pokemon-img";
    img.src = getPokemonLocalUrl(pokemon.id);
    img.alt = pokemon.name;
    img.loading = "lazy";
    img.decoding = "async";
    img.dataset.fallbackStep = "0";
    img.addEventListener("error", () => {
      if (img.dataset.fallbackStep === "0") {
        img.dataset.fallbackStep = "1";
        img.src = getPokemonPrimaryUrl(pokemon.id);
      } else if (img.dataset.fallbackStep === "1") {
        img.dataset.fallbackStep = "2";
        img.src = getPokemonFallbackUrl(pokemon.id);
      } else {
        img.remove();
        const fallback = document.createElement("div");
        fallback.className = "poke-card__pokemon-fallback";
        fallback.innerHTML = `
          <svg viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <circle cx="32" cy="32" r="26" stroke="currentColor" stroke-width="4"/>
            <path d="M6 32h52" stroke="currentColor" stroke-width="4"/>
            <circle cx="32" cy="32" r="8" fill="currentColor" fill-opacity="0.25" stroke="currentColor" stroke-width="4"/>
          </svg>
          <span>${pokemon.name} #${String(pokemon.id).padStart(3, "0")}</span>
        `;
        artStage.appendChild(fallback);
      }
    });

    artStage.append(rays, aura, horizon, img, gloss);
    artFrame.appendChild(artStage);

    const captionBar = document.createElement("div");
    captionBar.className = "poke-card__caption-bar";
    captionBar.innerHTML = `
      <span class="poke-card__caption-meta">
        <span>${archetype.editionAr}</span>
      </span>
      <span class="poke-card__pokemon-tag">${pokemon.name} · #${String(pokemon.id).padStart(3, "0")}</span>
    `;

    artSection.append(artFrame, captionBar);

    // SECTION 2: Spacious Game Text Area (Classification Game Content)
    const textSection = document.createElement("section");
    textSection.className = "poke-card__text-section";
    textSection.setAttribute("aria-label", "نص بطاقة لعبة التصنيف");

    const textBox = document.createElement("div");
    textBox.className = "poke-card__text-box" + (emptyMode ? " is-empty-mode" : "");

    const textAccent = document.createElement("div");
    textAccent.className = "poke-card__text-accent";
    textBox.appendChild(textAccent);

    if (emptyMode) {
      const emptySlot = document.createElement("div");
      emptySlot.className = "poke-card__empty-slot";
      emptySlot.innerHTML = `
        <strong>مساحة نص لعبة التصنيف</strong>
        <span>تتسع لجملة أو حجة فلسفية كاملة بوضوح تام</span>
      `;
      textBox.appendChild(emptySlot);
    } else {
      const p = document.createElement("p");
      p.className = `poke-card__game-text ${getTextLengthClass(text)}`;
      p.textContent = text;
      textBox.appendChild(p);
    }

    textSection.appendChild(textBox);

    // Slim Collector Footer with Huda Hoopoe Set Stamp
    const footer = document.createElement("footer");
    footer.className = "poke-card__footer";
    footer.innerHTML = `
      <span class="poke-card__footer-brand">
        <svg class="poke-card__set-stamp" viewBox="0 0 54 54" aria-hidden="true">
          <use href="#huda-hoopoe-tile"></use>
        </svg>
        <span>الفلسفة مع هدى</span>
      </span>
      <span class="poke-card__footer-meta">
        ${showBlockId && cardData.blockId ? `<span class="poke-card__block-id">${cardData.blockId}</span>` : ""}
        <span>${cardNumber}/${CLASSIFICATION_GAME.total_blocks}</span>
        <span class="poke-card__rarity-pip" aria-hidden="true">${archetype.rarity}</span>
      </span>
    `;

    // Holographic Foil & Glare Overlays
    const holo = document.createElement("div");
    holo.className = "poke-card__holo";
    const glare = document.createElement("div");
    glare.className = "poke-card__glare";

    inner.append(texture, grain, watermark, header, artSection, textSection, footer);
    card.append(inner, holo, glare);
    wrap.appendChild(card);

    // Interactive 3D Pointer Tilt & Holo Tracking
    attachTiltPhysics(wrap);

    if (interactive && typeof onInspect === "function") {
      wrap.addEventListener("click", () => onInspect(cardData));
      wrap.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onInspect(cardData);
        }
      });
    }

    return wrap;
  }

  /* ---------- 6. 3D Pointer-Tracking Tilt Physics ---------- */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function attachTiltPhysics(wrap) {
    let rafId = null;

    function updateTilt(clientX, clientY) {
      const rect = wrap.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const px = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const py = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

      const maxDeg = 11;
      const ry = (px - 0.5) * maxDeg * 2;
      const rx = (0.5 - py) * maxDeg * 2;

      wrap.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
      wrap.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      wrap.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      wrap.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      wrap.style.setProperty("--holo-opacity", "1");
    }

    wrap.addEventListener("pointerenter", () => {
      if (prefersReducedMotion.matches) return;
      wrap.classList.add("is-tilting");
    });

    wrap.addEventListener("pointermove", (e) => {
      if (prefersReducedMotion.matches || e.pointerType === "touch") return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => updateTilt(e.clientX, e.clientY));
    });

    wrap.addEventListener("pointerleave", () => {
      if (rafId) cancelAnimationFrame(rafId);
      wrap.classList.remove("is-tilting");
      wrap.style.setProperty("--rx", "0deg");
      wrap.style.setProperty("--ry", "0deg");
      wrap.style.setProperty("--mx", "50%");
      wrap.style.setProperty("--my", "50%");
      wrap.style.setProperty("--holo-opacity", "0");
    });
  }

  /* ---------- 7. Application State & Deck Generation ---------- */
  const state = {
    cards: [],
    textMode: "game", // "game" | "longest" | "empty"
    sizeMode: "showcase", // "showcase" | "board"
    showBlockId: false,
    inspectedIndex: null
  };

  function pickTenBlocks(mode) {
    if (mode === "longest") {
      const longestTen = CLASSIFICATION_GAME.blocks
        .slice()
        .sort((a, b) => b.text.length - a.text.length)
        .slice(0, 10);
      return shuffle(longestTen);
    }

    // Balanced realistic sample from the 36 blocks:
    // 2 short (philosophers), 3 medium (quotes/questions), 5 long (arguments/critiques)
    const shortBlocks = shuffle(CLASSIFICATION_GAME.blocks.filter((b) => b.text.length <= 24));
    const medBlocks = shuffle(
      CLASSIFICATION_GAME.blocks.filter((b) => b.text.length > 24 && b.text.length <= 72)
    );
    const longBlocks = shuffle(CLASSIFICATION_GAME.blocks.filter((b) => b.text.length > 72));

    const picked = [
      ...shortBlocks.slice(0, 2),
      ...medBlocks.slice(0, 3),
      ...longBlocks.slice(0, 5)
    ];

    return shuffle(picked);
  }

  function generateTenRandomCards() {
    const archetypes = shuffle(CARD_ARCHETYPES); // All 10 distinct styles in random order
    const pokemons = shuffle(POKEMON_POOL).slice(0, 10); // 10 unique random Pokémon
    const blocks = pickTenBlocks(state.textMode);

    state.cards = archetypes.map((archetype, idx) => {
      const block = blocks[idx];
      const blockIndex =
        CLASSIFICATION_GAME.blocks.findIndex((b) => b.id === block.id) + 1;
      return {
        archetypeId: archetype.id,
        pokemon: pokemons[idx],
        blockId: block.id,
        collectorNum: blockIndex > 0 ? blockIndex : idx + 1,
        text: block.text
      };
    });

    renderDeck();
  }

  /* ---------- 8. DOM Rendering ---------- */
  const gridEl = document.getElementById("cards-grid");

  function renderDeck() {
    if (!gridEl) return;
    gridEl.innerHTML = "";
    gridEl.classList.toggle("is-board-size", state.sizeMode === "board");

    const fragment = document.createDocumentFragment();

    state.cards.forEach((cardData, idx) => {
      const archetype =
        CARD_ARCHETYPES.find((a) => a.id === cardData.archetypeId) || CARD_ARCHETYPES[0];

      const slot = document.createElement("div");
      slot.className = "card-slot";

      const cardEl = createPokemonCardElement(cardData, {
        emptyMode: state.textMode === "empty",
        showBlockId: state.showBlockId,
        dealIndex: idx,
        interactive: true,
        onInspect: () => openInspector(idx)
      });

      const meta = document.createElement("div");
      meta.className = "card-slot__meta";
      meta.innerHTML = `
        <span class="card-slot__dot" style="background:${archetype.dotColor}"></span>
        <span>${archetype.nameAr}</span>
      `;

      slot.append(cardEl, meta);
      fragment.appendChild(slot);
    });

    gridEl.appendChild(fragment);
  }

  /* ---------- 9. Inspector & Live Text Tester Modal ---------- */
  const inspectorBackdrop = document.getElementById("inspector-backdrop");
  const inspectorCardSlot = document.getElementById("inspector-card-slot");
  const inspectorStyleBadge = document.getElementById("inspector-style-badge");
  const inspectorTextInput = document.getElementById("inspector-text-input");
  const inspectorBlockSelect = document.getElementById("inspector-block-select");
  const inspectorSwatches = document.getElementById("inspector-style-swatches");
  const inspectorCloseBtn = document.getElementById("inspector-close");
  const inspectorSwapPokemonBtn = document.getElementById("inspector-swap-pokemon");

  function populateInspectorControls() {
    if (inspectorBlockSelect) {
      inspectorBlockSelect.innerHTML = "";
      CLASSIFICATION_GAME.blocks.forEach((b) => {
        const opt = document.createElement("option");
        opt.value = b.id;
        const preview = b.text.length > 64 ? `${b.text.slice(0, 64)}…` : b.text;
        opt.textContent = `${b.id} — ${preview}`;
        inspectorBlockSelect.appendChild(opt);
      });
    }

    if (inspectorSwatches) {
      inspectorSwatches.innerHTML = "";
      CARD_ARCHETYPES.forEach((a) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "style-swatch";
        btn.dataset.archetypeId = a.id;
        btn.innerHTML = `
          <span class="style-swatch__dot" style="background:${a.dotColor}"></span>
          <span>${a.nameAr}</span>
        `;
        btn.addEventListener("click", () => {
          if (state.inspectedIndex === null) return;
          state.cards[state.inspectedIndex].archetypeId = a.id;
          renderInspectorCard();
          renderDeck();
        });
        inspectorSwatches.appendChild(btn);
      });
    }
  }

  function renderInspectorCard() {
    if (state.inspectedIndex === null || !inspectorCardSlot) return;
    const cardData = state.cards[state.inspectedIndex];
    const archetype =
      CARD_ARCHETYPES.find((a) => a.id === cardData.archetypeId) || CARD_ARCHETYPES[0];

    inspectorStyleBadge.textContent = `${archetype.nameAr} · ${cardData.pokemon.name}`;
    inspectorCardSlot.innerHTML = "";
    const cardEl = createPokemonCardElement(cardData, {
      emptyMode: state.textMode === "empty" && !cardData.text.trim(),
      showBlockId: state.showBlockId,
      dealIndex: 0,
      interactive: false
    });
    inspectorCardSlot.appendChild(cardEl);

    inspectorSwatches.querySelectorAll(".style-swatch").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.archetypeId === cardData.archetypeId);
    });
  }

  function openInspector(index) {
    state.inspectedIndex = index;
    const cardData = state.cards[index];
    inspectorTextInput.value = state.textMode === "empty" ? "" : cardData.text;
    if (cardData.blockId) {
      inspectorBlockSelect.value = cardData.blockId;
    }
    renderInspectorCard();
    inspectorBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    inspectorCloseBtn.focus();
  }

  function closeInspector() {
    state.inspectedIndex = null;
    inspectorBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  /* ---------- 10. Event Bindings & Theme Toggle ---------- */
  function initTheme() {
    const toggleBtn = document.getElementById("theme-toggle");
    const params = new URLSearchParams(window.location.search);
    const paramTheme = params.get("theme");
    if (paramTheme === "dark" || paramTheme === "light") {
      document.documentElement.setAttribute("data-theme", paramTheme);
    } else {
      try {
        const saved = localStorage.getItem("huda-theme");
        if (saved === "dark" || saved === "light") {
          document.documentElement.setAttribute("data-theme", saved);
        }
      } catch (_) {}
    }

    const paramMode = params.get("mode");
    if (paramMode === "game" || paramMode === "longest" || paramMode === "empty") {
      state.textMode = paramMode;
      document.querySelectorAll("[data-text-mode]").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.textMode === paramMode);
      });
    }

    const paramSize = params.get("size");
    if (paramSize === "showcase" || paramSize === "board") {
      state.sizeMode = paramSize;
      document.querySelectorAll("[data-size-mode]").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.sizeMode === paramSize);
      });
    }

    function syncAria() {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      toggleBtn.setAttribute(
        "aria-label",
        isDark ? "التبديل إلى الوضع النهاري" : "التبديل إلى الوضع الليلي"
      );
    }

    syncAria();
    toggleBtn.addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("huda-theme", next);
      } catch (_) {}
      syncAria();
    });
  }

  function initControls() {
    const btnRegen = document.getElementById("btn-regenerate");
    const btnRegenTop = document.getElementById("btn-regenerate-top");
    const btnToggleIds = document.getElementById("btn-toggle-ids");

    const triggerRegen = () => generateTenRandomCards();
    btnRegen.addEventListener("click", triggerRegen);
    btnRegenTop.addEventListener("click", triggerRegen);

    // Text mode switcher
    document.querySelectorAll("[data-text-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.dataset.textMode;
        if (state.textMode === nextMode) return;
        state.textMode = nextMode;
        document.querySelectorAll("[data-text-mode]").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.textMode === nextMode);
        });
        if (nextMode === "longest" || nextMode === "game") {
          const blocks = pickTenBlocks(nextMode);
          state.cards.forEach((card, i) => {
            card.blockId = blocks[i].id;
            card.text = blocks[i].text;
            card.collectorNum =
              CLASSIFICATION_GAME.blocks.findIndex((b) => b.id === blocks[i].id) + 1;
          });
        }
        renderDeck();
      });
    });

    // Size mode switcher
    document.querySelectorAll("[data-size-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextSize = btn.dataset.sizeMode;
        state.sizeMode = nextSize;
        document.querySelectorAll("[data-size-mode]").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.sizeMode === nextSize);
        });
        renderDeck();
      });
    });

    // Show/Hide Block IDs
    btnToggleIds.addEventListener("click", () => {
      state.showBlockId = !state.showBlockId;
      btnToggleIds.setAttribute("aria-pressed", String(state.showBlockId));
      renderDeck();
    });

    // Inspector modal events
    inspectorCloseBtn.addEventListener("click", closeInspector);
    inspectorBackdrop.addEventListener("click", (e) => {
      if (e.target === inspectorBackdrop) closeInspector();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !inspectorBackdrop.hidden) closeInspector();
    });

    inspectorTextInput.addEventListener("input", () => {
      if (state.inspectedIndex === null) return;
      state.cards[state.inspectedIndex].text = inspectorTextInput.value;
      renderInspectorCard();
      renderDeck();
    });

    inspectorBlockSelect.addEventListener("change", () => {
      if (state.inspectedIndex === null) return;
      const found = CLASSIFICATION_GAME.blocks.find((b) => b.id === inspectorBlockSelect.value);
      if (!found) return;
      const idx = CLASSIFICATION_GAME.blocks.findIndex((b) => b.id === found.id) + 1;
      state.cards[state.inspectedIndex].blockId = found.id;
      state.cards[state.inspectedIndex].text = found.text;
      state.cards[state.inspectedIndex].collectorNum = idx;
      inspectorTextInput.value = found.text;
      if (state.textMode === "empty") {
        state.textMode = "game";
        document.querySelectorAll("[data-text-mode]").forEach((b) => {
          b.classList.toggle("is-active", b.dataset.textMode === "game");
        });
      }
      renderInspectorCard();
      renderDeck();
    });

    inspectorSwapPokemonBtn.addEventListener("click", () => {
      if (state.inspectedIndex === null) return;
      const currentId = state.cards[state.inspectedIndex].pokemon.id;
      const candidates = POKEMON_POOL.filter((p) => p.id !== currentId);
      const next = candidates[Math.floor(Math.random() * candidates.length)];
      state.cards[state.inspectedIndex].pokemon = next;
      renderInspectorCard();
      renderDeck();
    });
  }

  /* ---------- 11. Export Public Reusable API & Boot ---------- */
  window.HudaPokeCards = {
    createCardElement: createPokemonCardElement,
    archetypes: CARD_ARCHETYPES,
    pokemonPool: POKEMON_POOL,
    gameData: CLASSIFICATION_GAME
  };

  initTheme();
  populateInspectorControls();
  initControls();
  generateTenRandomCards();
})();
