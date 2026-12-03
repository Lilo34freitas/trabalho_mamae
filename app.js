(() => {
  'use strict';

  const GALLERY_PHOTOS = [
    {
      src: 'assets/fotos/sala-mesas.jpg',
      cat: 'sala',
      catLabel: 'Sala & Materiais',
      title: 'Sala de Referência · Jardim I',
      desc: 'Mobiliário adaptado à altura das crianças e estante acessível no cotidiano da turma observada durante o estágio.'
    },
    {
      src: 'assets/fotos/estante-materiais.jpg',
      cat: 'sala',
      catLabel: 'Sala & Materiais',
      title: 'Estante Pedagógica Organizada',
      desc: 'Tintas guache, lápis de cor, livros infantis e jogos dispostos para favorecer a autonomia e as vivências em sala.'
    },
    {
      src: 'assets/fotos/parede-pedagogica.jpg',
      cat: 'sala',
      catLabel: 'Sala & Materiais',
      title: 'Ambiente Alfabetizador e Projetos',
      desc: 'Alfabeto ilustrado pelas crianças, produções culturais e o projeto “Eleição das Brincadeiras” na sala do Jardim I.'
    },
    {
      src: 'assets/fotos/relato-do-dia.jpg',
      cat: 'equipe',
      catLabel: 'Equipe & Rotina',
      title: 'Relato do Dia · Grupo Joaninha',
      desc: 'Documentação pedagógica compartilhada com as famílias sobre brincadeiras, adaptações em dias de chuva e descobertas.'
    },
    {
      src: 'assets/fotos/mesa-equipe.jpg',
      cat: 'equipe',
      catLabel: 'Equipe & Rotina',
      title: 'Cuidado e Acolhimento entre a Equipe',
      desc: 'Mesa preparada com carinho para os profissionais do CEI — reflexo do vínculo e da parceria que sustentam a rotina.'
    },
    {
      src: 'assets/fotos/equipe-cozinha.jpg',
      cat: 'equipe',
      catLabel: 'Equipe & Rotina',
      title: 'Equipe da Cozinha no Período Integral',
      desc: 'Profissionais em pleno preparo das refeições para cerca de 115 crianças atendidas das 07h00 às 19h00.'
    },
    {
      src: 'assets/fotos/patio-arvore.jpg',
      cat: 'espacos',
      catLabel: 'Espaços & Estrutura',
      title: 'Pátio Coberto e Árvore das Famílias',
      desc: 'Espaço de recreação com mural coletivo construído com as famílias, gangorras e triciclos.'
    },
    {
      src: 'assets/fotos/residencia-adaptada.jpg',
      cat: 'espacos',
      catLabel: 'Espaços & Estrutura',
      title: 'Arquitetura de Residência Adaptada',
      desc: 'Escada residencial protegida por portãozinho, brinquedos de madeira e pia rebaixada para uso das crianças.'
    },
    {
      src: 'assets/fotos/area-externa-drenagem.jpg',
      cat: 'espacos',
      catLabel: 'Espaços & Estrutura',
      title: 'Área Externa, Carretéis e Drenagem',
      desc: 'Reaproveitamento criativo de carretéis junto ao muro pintado e grelha de escoamento na área sujeita a chuvas fortes.'
    },
    {
      src: 'assets/fotos/armazenamento-compacto.jpg',
      cat: 'espacos',
      catLabel: 'Espaços & Estrutura',
      title: 'Aproveitamento de Espaço Compacto',
      desc: 'Organização vertical de brinquedos e materiais evidenciando o limite físico da casa adaptada.'
    }
  ];

  // Roteiro privado alinhado exatamente aos 12 novos slides
  const SPEECH_SCRIPT = [
    {
      slide: 1,
      title: '1. Capa',
      time: '1 min',
      text: 'Boa noite. Meu nome é Maria Isabel, sou estudante de Pedagogia, e hoje venho socializar o Estágio II, realizado no CEI Professora Rosemary Klock, com orientação da professora Fabiana Teles. O foco do trabalho foi observação e diagnóstico escolar: olhar a rotina da Educação Infantil com atenção antes de propor qualquer intervenção. Nos próximos minutos quero mostrar o que vi, o que compreendi e o que isso mudou na minha formação. Começo situando vocês na escola.'
    },
    {
      slide: 2,
      title: '2. A instituição observada',
      time: '1 min',
      text: 'O CEI Professora Rosemary Klock atende cerca de 115 crianças, do berçário ao Jardim I, das sete da manhã às sete da noite, sob a direção da Monalisa. É Educação Infantil em período integral, ou seja, a equipe acompanha praticamente o dia inteiro da criança. E aqui está um dado que atravessa toda a análise: o prédio é uma residência adaptada. O espaço é compacto, e isso ajuda a explicar tanto a proximidade da equipe quanto os limites físicos que vou apresentar adiante.'
    },
    {
      slide: 3,
      title: '3. Como o estágio foi realizado',
      time: '1 min 15 s',
      text: 'Meu percurso começou pelo pedido de autorização à diretora, que me apresentou à equipe. Depois veio a observação direta no Jardim I: a chegada das crianças, a rotina de sala, o parque e as refeições. Em paralelo, conversei informalmente com professoras, agentes e funcionários da cozinha e da limpeza, e foi ali que muitas informações apareceram. Tudo foi registrado em diário de campo e depois organizado em episódios para análise. Não fui para julgar a escola: fui para entender como ela funciona por dentro.'
    },
    {
      slide: 4,
      title: '4. O acolhimento de Pedro',
      time: '1 min 30 s',
      text: 'A cena que mais me marcou aconteceu por volta das 7h55. Pedro, uma criança com debilidade auditiva, chegou ao Jardim I e não queria deixar a mãe ir embora. O que me chamou a atenção não foi só a dificuldade dele, mas a resposta da escola: a agente Dani o acolheu com carinho e paciência, no tempo dele, até que se sentisse seguro para ficar. Isso me mostrou que o acolhimento não é intervalo entre atividades, é trabalho pedagógico. No mesmo dia, no parque, vi outra professora assumir a turma da colega sem ninguém precisar pedir.'
    },
    {
      slide: 5,
      title: '5. Três aprendizados da situação',
      time: '1 min',
      text: 'Dessa cena tirei três aprendizados. O primeiro: acolher é prática pedagógica, porque é o cuidado que abre espaço para a criança aprender. O segundo: adaptação não se resolve só com técnica, se resolve com carinho e paciência, porque cada criança tem seu tempo. O terceiro: a parceria entre os profissionais torna o trabalho mais leve. Quando uma professora cobriu a colega no parque, não foi favor pessoal, foi organização coletiva. E foi essa parceria que me levou ao próximo eixo.'
    },
    {
      slide: 6,
      title: '6. Uma potencialidade identificada',
      time: '1 min 15 s',
      text: 'A maior potencialidade que identifiquei foi a rede de parceria: não só entre professores e gestão, mas com toda a instituição. A evidência apareceu nas conversas. Funcionárias da limpeza e da cozinha, professoras e famílias falavam com carinho da diretora Monalisa e lamentavam sua transferência. Uma funcionária que limpava o Jardim I me contou isso enquanto trabalhava. Quando a equipe de apoio fala bem da gestão, isso indica vínculo, e vínculo sustenta a rotina. É uma infraestrutura invisível.'
    },
    {
      slide: 7,
      title: '7. Espaço e infraestrutura',
      time: '1 min',
      text: 'O desafio que observei é de espaço e infraestrutura. A escola está preparando a abertura da turma de Jardim II para 2027, informação que a diretora me deu na autorização e retomou no fechamento do relatório. O prédio é uma residência adaptada, com pouco espaço, e algumas áreas alagam em chuvas fortes. Faço essa leitura sem julgar: é uma escola que faz muito com o que tem e demonstra desejo de melhorar. O limite é físico, não de compromisso.'
    },
    {
      slide: 8,
      title: '8. Síntese do diagnóstico',
      time: '50 s',
      text: 'Juntando os dois lados, o diagnóstico fica assim. Nas potencialidades: parceria, vínculo com a direção e um acolhimento que é cotidiano, não exceção. Nas necessidades: ampliação de salas, drenagem das áreas afetadas pela chuva e mais espaço físico. Reparem que as duas colunas não se anulam. A escola tem uma base humana forte, e é justamente essa base que permite enfrentar as carências estruturais. O que falta é investimento; o que sobra é compromisso.'
    },
    {
      slide: 9,
      title: '9. Galeria do estágio (Registros reais)',
      time: 'Apoio visual',
      text: 'Aqui trago alguns registros fotográficos do CEI Professora Rosemary Klock que ilustram tudo o que analisei: a sala do Jardim I e seus materiais organizados, os murais de Relato do Dia, o cuidado entre a equipe e a cozinha, além da estrutura da residência adaptada e dos espaços externos.'
    },
    {
      slide: 10,
      title: '10. O que o estágio acrescentou',
      time: '1 min',
      text: 'Na minha formação, esse estágio acrescentou três coisas. Primeiro, um olhar integral: ver a criança por inteiro, corpo, afeto, rotina e participação, sem separar cuidado de ensino. Segundo, estratégias de participação em sala, nas recreações e nas vivências. Terceiro, e talvez o mais importante, entender o afeto como método: dedicação, paciência e amor altruísta, atentos aos mínimos detalhes, é o que faz diferença na vida do aluno. Aprendi a observar com atenção antes de intervir.'
    },
    {
      slide: 11,
      title: '11. Questão para a banca',
      time: '1 min',
      text: 'Dessa experiência nasceu a questão que trago para a banca: como olhar cada criança por inteiro, com paciência e afeto, para ampliar sua participação em sala, nas recreações e nas vivências? Não é uma pergunta com resposta fechada. Ela pede acolhimento, formação continuada e parceria com as famílias. E continua aberta na minha prática. Gostaria de ouvir como vocês veem isso.'
    },
    {
      slide: 12,
      title: '12. Considerações finais',
      time: '45 s',
      text: 'Fico com a sensação de que o estágio foi um encontro entre teoria e prática: a teoria ganhou corpo e a prática ganhou nome. Agradeço ao CEI Professora Rosemary Klock, à diretora Monalisa e a toda a equipe pela abertura; à professora Fabiana Teles pela orientação; e à banca pela escuta. Estou à disposição para as perguntas.'
    }
  ];

  const BANCA_QA = [
    {
      q: '1. Por que essa situação foi a mais significativa, se você observou outras?',
      a: 'Porque ela reuniu dois elementos ao mesmo tempo: a dificuldade real de uma criança na adaptação e a resposta coletiva da escola. O caso do Pedro mostra o acolhimento individual da agente Dani; a cena do parque mostra a parceria entre as professoras. Foi a situação que melhor revelou como a escola funciona por dentro.'
    },
    {
      q: '2. O que você faria diferente se pudesse refazer o estágio?',
      a: 'Eu ampliaria o tempo de observação em outros espaços além do Jardim I, como o berçário, e registraria mais falas literais da equipe no diário de campo. Isso daria mais material para comparar as práticas entre as turmas.'
    },
    {
      q: '3. Como você lidaria com o acolhimento de uma criança com debilidade auditiva na sua prática?',
      a: 'Começaria pelo vínculo: receber a criança no tempo dela, com apoio da família e da equipe, como fez a agente Dani. Depois buscaria orientação da rede de apoio do município e recursos visuais, como imagens e gestos, para garantir a comunicação e a participação nas atividades.'
    },
    {
      q: '4. O espaço físico prejudica o trabalho pedagógico?',
      a: 'Pressiona, mas não impede. O prédio é uma residência adaptada, com pouco espaço, e algumas áreas alagam em chuvas fortes. A equipe compensa parte disso com organização e parceria. O investimento necessário é estrutural: mais salas, como a do Jardim II prevista para 2027, e drenagem das áreas afetadas.'
    },
    {
      q: '5. O que você entende por “afeto como método”?',
      a: 'Entendo o afeto como parte do planejamento, não como algo separado dele. É a atenção aos mínimos detalhes da rotina, a paciência com o tempo de cada criança e a constância do cuidado. Sem isso, a atividade pedagógica não se sustenta.'
    }
  ];

  // Elementos principais
  const preloader = document.getElementById('preloader');
  const preloaderFill = document.getElementById('preloaderFill');
  const preloaderPercent = document.getElementById('preloaderPercent');
  const preloaderStatus = document.getElementById('preloaderStatus');
  const skipPreloaderBtn = document.getElementById('skipPreloader');

  const topProgressBar = document.getElementById('topProgressBar');
  const slides = Array.from(document.querySelectorAll('.slide'));
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const slideCounter = document.getElementById('slideCounter');
  const overviewBtn = document.getElementById('overviewBtn');
  const notesBtn = document.getElementById('notesBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');

  // Galeria
  const galleryFilters = document.getElementById('galleryFilters');
  const galleryStageBg = document.getElementById('galleryStageBg');
  const galleryStageImg = document.getElementById('galleryStageImg');
  const galleryBadge = document.getElementById('galleryBadge');
  const galleryInfo = document.getElementById('galleryInfo');
  const galleryCat = document.getElementById('galleryCat');
  const galleryTitle = document.getElementById('galleryTitle');
  const galleryDesc = document.getElementById('galleryDesc');
  const galleryPrev = document.getElementById('galleryPrev');
  const galleryNext = document.getElementById('galleryNext');
  const galleryZoomBtn = document.getElementById('galleryZoomBtn');
  const galleryStrip = document.getElementById('galleryStrip');

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCap = document.getElementById('lightboxCap');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  // Overview e Roteiro
  const overviewModal = document.getElementById('overviewModal');
  const overviewGrid = document.getElementById('overviewGrid');
  const overviewClose = document.getElementById('overviewClose');

  const notesDrawer = document.getElementById('notesDrawer');
  const notesClose = document.getElementById('notesClose');
  const notesBody = document.getElementById('notesBody');
  const tabSpeech = document.getElementById('tabSpeech');
  const tabBanca = document.getElementById('tabBanca');

  const timerDisplay = document.getElementById('timerDisplay');
  const timerToggle = document.getElementById('timerToggle');
  const timerReset = document.getElementById('timerReset');

  let currentIndex = 0;
  let preloaderDone = false;
  let activeNotesTab = 'speech';
  let counterTimer = null;

  // Estado da Galeria
  let currentFilter = 'all';
  let filteredPhotos = [...GALLERY_PHOTOS];
  let galleryIndex = 0;

  // =========================================================
  // MOTOR DE ROLAGEM SUAVE ESTILO ZEGGO (Lenis lerp + power4.out)
  // =========================================================
  const scroller = (() => {
    let currentY = 0;
    let targetY = 0;
    let isLocked = true;
    let programmaticAnim = null;
    let isSelfScrolling = false;
    let lastTime = performance.now();
    const LERP = 0.10;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const clampY = (y) => Math.max(0, Math.min(getMaxScroll(), y));

    const updateParallaxAndActive = () => {
      const vh = window.innerHeight || 1;
      const maxS = getMaxScroll();
      const pct = maxS > 0 ? Math.max(4, Math.min(100, (currentY / maxS) * 100)) : 100;
      topProgressBar.style.width = `${pct.toFixed(2)}%`;

      let closestIdx = 0;
      let closestDist = Infinity;
      const viewCenter = vh * 0.5;

      slides.forEach((s, idx) => {
        const rect = s.getBoundingClientRect();
        const slideCenter = rect.top + rect.height * 0.5;
        const dist = Math.abs(slideCenter - viewCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
        if (rect.bottom > -vh * 0.5 && rect.top < vh * 1.5) {
          const sp = Math.max(-1, Math.min(1, -rect.top / vh));
          s.style.setProperty('--sp', sp.toFixed(4));
        }
      });

      if (closestIdx !== currentIndex) {
        currentIndex = closestIdx;
        syncSlideUI();
      }
    };

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isLocked) {
        if (programmaticAnim) {
          const t = Math.min((now - programmaticAnim.startTime) / programmaticAnim.duration, 1);
          const eased = 1 - Math.pow(1 - t, 4); // power4.out do ZEGGO
          currentY = programmaticAnim.startY + (programmaticAnim.endY - programmaticAnim.startY) * eased;
          targetY = currentY;
          if (t >= 1) {
            currentY = programmaticAnim.endY;
            targetY = currentY;
            programmaticAnim = null;
          }
          isSelfScrolling = true;
          window.scrollTo(0, currentY);
          isSelfScrolling = false;
          updateParallaxAndActive();
        } else {
          const diff = targetY - currentY;
          if (Math.abs(diff) > 0.25) {
            const factor = 1 - Math.exp(-LERP * 60 * dt);
            currentY += diff * factor;
            isSelfScrolling = true;
            window.scrollTo(0, currentY);
            isSelfScrolling = false;
            updateParallaxAndActive();
          } else if (diff !== 0) {
            currentY = targetY;
            isSelfScrolling = true;
            window.scrollTo(0, currentY);
            isSelfScrolling = false;
            updateParallaxAndActive();
          }
        }
      }

      requestAnimationFrame(tick);
    };

    window.addEventListener('wheel', (e) => {
      if (isLocked) {
        if (!e.target.closest('[data-lenis-prevent]')) {
          e.preventDefault();
        }
        return;
      }
      if (e.target.closest('[data-lenis-prevent]')) return;

      e.preventDefault();
      programmaticAnim = null;

      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= window.innerHeight;

      targetY = clampY(targetY + delta);
    }, { passive: false });

    window.addEventListener('scroll', () => {
      if (isSelfScrolling || programmaticAnim || isLocked) return;
      currentY = window.scrollY;
      targetY = currentY;
      updateParallaxAndActive();
    }, { passive: true });

    window.addEventListener('resize', () => {
      targetY = clampY(targetY);
      currentY = clampY(currentY);
      updateParallaxAndActive();
    }, { passive: true });

    requestAnimationFrame(tick);

    return {
      lock() {
        isLocked = true;
        document.documentElement.classList.add('is-scroll-locked');
      },
      unlock() {
        isLocked = false;
        document.documentElement.classList.remove('is-scroll-locked');
        currentY = window.scrollY;
        targetY = currentY;
        updateParallaxAndActive();
      },
      scrollTo(destY, duration = 1250) {
        const endY = clampY(destY);
        if (duration <= 0) {
          programmaticAnim = null;
          currentY = endY;
          targetY = endY;
          isSelfScrolling = true;
          window.scrollTo(0, endY);
          isSelfScrolling = false;
          updateParallaxAndActive();
          return;
        }
        programmaticAnim = {
          startY: currentY,
          endY,
          startTime: performance.now(),
          duration
        };
      },
      sync() {
        updateParallaxAndActive();
      }
    };
  })();

  const syncSlideUI = () => {
    const numStr = String(currentIndex + 1).padStart(2, '0');
    const totalStr = String(slides.length).padStart(2, '0');
    slideCounter.textContent = `${numStr} / ${totalStr}`;
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === slides.length - 1;
    renderOverviewGrid();
    if (activeNotesTab === 'speech') renderNotesContent();
  };

  // Pré-carregamento paralelo
  const preloadImages = () => {
    const srcs = new Set([
      ...Array.from(document.querySelectorAll('img')).map((el) => el.getAttribute('src')).filter(Boolean),
      ...GALLERY_PHOTOS.map((p) => p.src)
    ]);
    srcs.forEach((src) => {
      const im = new Image();
      im.src = src;
    });
  };

  // Contador animado (Slide 2: ~115 crianças) sincronizado com entrada
  const animateCountersInSlide = (slideEl) => {
    if (counterTimer) {
      clearTimeout(counterTimer);
      counterTimer = null;
    }
    const counters = slideEl.querySelectorAll('.js-count');
    if (!counters.length) return;
    counters.forEach((el) => { el.textContent = '0'; });

    counterTimer = setTimeout(() => {
      counters.forEach((el) => {
        const target = Number(el.dataset.target || '0');
        const duration = 1200;
        const start = performance.now();

        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 4);
          el.textContent = String(Math.round(eased * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, 220);
  };

  // Scroll-Triggered Reveals estilo ZEGGO (IntersectionObserver)
  const revealObserver = new IntersectionObserver((entries) => {
    if (!preloaderDone) return;
    entries.forEach((entry) => {
      const el = entry.target;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.22) {
        if (!el.classList.contains('is-revealed')) {
          el.classList.add('is-revealed');
          animateCountersInSlide(el);
        }
      } else if (!entry.isIntersecting) {
        const rect = el.getBoundingClientRect();
        if (Math.abs(rect.top) > window.innerHeight * 0.9) {
          el.classList.remove('is-revealed');
        }
      }
    });
  }, { threshold: [0, 0.22] });

  slides.forEach((s) => revealObserver.observe(s));

  const finishPreloader = () => {
    if (preloaderDone) return;
    preloaderDone = true;
    preloaderFill.style.width = '100%';
    preloaderPercent.textContent = '100%';
    preloaderStatus.textContent = 'Apresentação pronta!';
    setTimeout(() => {
      window.scrollTo(0, 0);
      preloader.classList.add('is-leaving');
      scroller.unlock();
      scroller.scrollTo(0, 0);
      slides[0].classList.add('is-revealed');
      currentIndex = 0;
      syncSlideUI();
    }, 220);
  };

  const startPreloader = () => {
    window.scrollTo(0, 0);
    scroller.lock();
    preloadImages();
    const DURATION_MS = 4350; // Garante >= 4s antes da capa
    const startTime = performance.now();

    const step = (now) => {
      if (preloaderDone) return;
      const elapsed = now - startTime;
      const raw = Math.min(elapsed / DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - raw, 1.75);
      const pct = Math.min(100, Math.round(eased * 100));

      preloaderFill.style.width = `${pct}%`;
      preloaderPercent.textContent = `${pct}%`;

      if (pct < 30) {
        preloaderStatus.textContent = 'Carregando identidade visual UNIAVAN...';
      } else if (pct < 65) {
        preloaderStatus.textContent = 'Organizando registros do CEI Prof.ª Rosemary Klock...';
      } else if (pct < 92) {
        preloaderStatus.textContent = 'Preparando rolagem suave e animações...';
      } else {
        preloaderStatus.textContent = 'Abrindo apresentação...';
      }

      if (raw < 1) requestAnimationFrame(step);
      else finishPreloader();
    };

    requestAnimationFrame(step);
  };

  skipPreloaderBtn.addEventListener('click', finishPreloader);

  const goToSlide = (index) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, index));
    currentIndex = clamped;
    syncSlideUI();
    scroller.scrollTo(slides[clamped].offsetTop, 1250);
  };

  const nextSlide = () => {
    if (currentIndex < slides.length - 1) goToSlide(currentIndex + 1);
  };

  const prevSlide = () => {
    if (currentIndex > 0) goToSlide(currentIndex - 1);
  };

  prevBtn.addEventListener('click', prevSlide);
  nextBtn.addEventListener('click', nextSlide);

  // =========================================================
  // GALERIA INTERATIVA DO ESTÁGIO (SLIDE 9)
  // =========================================================
  const renderGalleryStrip = () => {
    galleryStrip.innerHTML = '';
    filteredPhotos.forEach((photo, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `gallery-thumb${idx === galleryIndex ? ' is-active' : ''}`;
      btn.style.setProperty('--ti', String(idx));
      btn.setAttribute('aria-label', `Ver foto: ${photo.title}`);
      btn.innerHTML = `<img src="${photo.src}" alt="${photo.title}" />`;
      btn.addEventListener('click', () => setGalleryPhoto(idx));
      galleryStrip.appendChild(btn);
    });
  };

  const setGalleryPhoto = (idx, animate = true) => {
    if (!filteredPhotos.length) return;
    galleryIndex = (idx + filteredPhotos.length) % filteredPhotos.length;
    const item = filteredPhotos[galleryIndex];

    const applyPhoto = () => {
      galleryStageBg.src = item.src;
      galleryStageImg.src = item.src;
      galleryStageImg.alt = item.title;
      galleryCat.textContent = item.catLabel;
      galleryTitle.textContent = item.title;
      galleryDesc.textContent = item.desc;
      galleryBadge.textContent = `${String(galleryIndex + 1).padStart(2, '0')} / ${String(filteredPhotos.length).padStart(2, '0')}`;

      galleryStrip.querySelectorAll('.gallery-thumb').forEach((el, i) => {
        el.classList.toggle('is-active', i === galleryIndex);
      });
      const activeThumb = galleryStrip.children[galleryIndex];
      activeThumb?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });

      if (lightbox.classList.contains('is-open')) {
        lightboxImg.src = item.src;
        lightboxImg.alt = item.title;
        lightboxCap.textContent = `${item.title} — ${item.desc}`;
      }
    };

    if (animate) {
      galleryStageImg.classList.add('is-switching');
      galleryInfo.classList.add('is-text-switching');
      setTimeout(() => {
        applyPhoto();
        requestAnimationFrame(() => {
          galleryStageImg.classList.remove('is-switching');
          galleryInfo.classList.remove('is-text-switching');
        });
      }, 180);
    } else {
      applyPhoto();
    }
  };

  galleryFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    currentFilter = btn.dataset.filter;
    galleryFilters.querySelectorAll('.gallery-filter').forEach((el) => {
      el.classList.toggle('is-active', el === btn);
    });
    filteredPhotos = currentFilter === 'all'
      ? [...GALLERY_PHOTOS]
      : GALLERY_PHOTOS.filter((p) => p.cat === currentFilter);
    galleryIndex = 0;
    renderGalleryStrip();
    setGalleryPhoto(0, true);
  });

  galleryPrev.addEventListener('click', () => setGalleryPhoto(galleryIndex - 1));
  galleryNext.addEventListener('click', () => setGalleryPhoto(galleryIndex + 1));

  const openGalleryLightbox = () => {
    const item = filteredPhotos[galleryIndex];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxCap.textContent = `${item.title} — ${item.desc}`;
    lightbox.classList.add('is-open');
    scroller.lock();
  };

  const closeLightbox = () => {
    lightbox.classList.remove('is-open');
    if (!overviewModal.classList.contains('is-open')) scroller.unlock();
  };

  galleryStageImg.addEventListener('click', openGalleryLightbox);
  galleryZoomBtn.addEventListener('click', openGalleryLightbox);
  lightboxPrev.addEventListener('click', () => setGalleryPhoto(galleryIndex - 1, false));
  lightboxNext.addEventListener('click', () => setGalleryPhoto(galleryIndex + 1, false));
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Grade de slides (G)
  const renderOverviewGrid = () => {
    overviewGrid.innerHTML = '';
    slides.forEach((s, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `overview-item${idx === currentIndex ? ' is-current' : ''}`;
      const num = String(idx + 1).padStart(2, '0');
      const title = s.dataset.title || `Slide ${num}`;
      const time = s.dataset.time || '';
      btn.innerHTML = `
        <span class="overview-item__num">SLIDE ${num}${time ? ` · ${time}` : ''}</span>
        <span class="overview-item__title">${title}</span>
      `;
      btn.addEventListener('click', () => {
        closeOverview();
        goToSlide(idx);
      });
      overviewGrid.appendChild(btn);
    });
  };

  const openOverview = () => {
    renderOverviewGrid();
    overviewModal.classList.add('is-open');
    scroller.lock();
  };

  const closeOverview = () => {
    overviewModal.classList.remove('is-open');
    if (!lightbox.classList.contains('is-open')) scroller.unlock();
  };

  overviewBtn.addEventListener('click', openOverview);
  overviewClose.addEventListener('click', closeOverview);
  overviewModal.addEventListener('click', (e) => {
    if (e.target === overviewModal) closeOverview();
  });

  // Painel privado de roteiro (R)
  const renderNotesContent = () => {
    if (activeNotesTab === 'speech') {
      const entry = SPEECH_SCRIPT[currentIndex] || SPEECH_SCRIPT[0];
      notesBody.innerHTML = `
        <span class="notes-speech__meta">Slide ${String(entry.slide).padStart(2, '0')} · Tempo sugerido: ${entry.time}</span>
        <h3 class="notes-speech__heading">${entry.title}</h3>
        <p class="notes-speech__text">${entry.text}</p>
      `;
    } else {
      notesBody.innerHTML = BANCA_QA.map((item, i) => `
        <details class="qa-item" ${i === 0 ? 'open' : ''}>
          <summary>${item.q}</summary>
          <p>${item.a}</p>
        </details>
      `).join('');
    }
  };

  const toggleNotes = (forceState) => {
    const open = typeof forceState === 'boolean' ? forceState : !notesDrawer.classList.contains('is-open');
    notesDrawer.classList.toggle('is-open', open);
    if (open) renderNotesContent();
  };

  notesBtn.addEventListener('click', () => toggleNotes());
  notesClose.addEventListener('click', () => toggleNotes(false));

  tabSpeech.addEventListener('click', () => {
    activeNotesTab = 'speech';
    tabSpeech.classList.add('is-active');
    tabBanca.classList.remove('is-active');
    tabSpeech.setAttribute('aria-selected', 'true');
    tabBanca.setAttribute('aria-selected', 'false');
    renderNotesContent();
  });

  tabBanca.addEventListener('click', () => {
    activeNotesTab = 'banca';
    tabBanca.classList.add('is-active');
    tabSpeech.classList.remove('is-active');
    tabBanca.setAttribute('aria-selected', 'true');
    tabSpeech.setAttribute('aria-selected', 'false');
    renderNotesContent();
  });

  // Cronômetro
  let timerSeconds = 0;
  let timerInterval = null;

  const updateTimerText = () => {
    const mins = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
    const secs = String(timerSeconds % 60).padStart(2, '0');
    timerDisplay.textContent = `${mins}:${secs}`;
  };

  timerToggle.addEventListener('click', () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerToggle.textContent = 'Continuar';
    } else {
      timerInterval = setInterval(() => {
        timerSeconds += 1;
        updateTimerText();
      }, 1000);
      timerToggle.textContent = 'Pausar';
    }
  });

  timerReset.addEventListener('click', () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerSeconds = 0;
    timerToggle.textContent = 'Iniciar';
    updateTimerText();
  });

  // Tela cheia
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  fullscreenBtn.addEventListener('click', toggleFullscreen);

  // Atalhos de teclado
  document.addEventListener('keydown', (e) => {
    if (!preloaderDone && (e.key === 'Escape' || e.key === 'Enter')) {
      finishPreloader();
      return;
    }

    if (e.key === 'Escape') {
      if (lightbox.classList.contains('is-open')) closeLightbox();
      else if (overviewModal.classList.contains('is-open')) closeOverview();
      else if (notesDrawer.classList.contains('is-open')) toggleNotes(false);
      return;
    }

    if (lightbox.classList.contains('is-open')) {
      if (e.key === 'ArrowRight') setGalleryPhoto(galleryIndex + 1, false);
      else if (e.key === 'ArrowLeft') setGalleryPhoto(galleryIndex - 1, false);
      return;
    }

    if (overviewModal.classList.contains('is-open')) return;

    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
        e.preventDefault();
        nextSlide();
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
      case 'PageUp':
        e.preventDefault();
        prevSlide();
        break;
      case 'Home':
        e.preventDefault();
        goToSlide(0);
        break;
      case 'End':
        e.preventDefault();
        goToSlide(slides.length - 1);
        break;
      case 'g':
      case 'G':
        openOverview();
        break;
      case 'r':
      case 'R':
        toggleNotes();
        break;
      case 'f':
      case 'F':
        toggleFullscreen();
        break;
    }
  });

  // Inicialização
  renderGalleryStrip();
  setGalleryPhoto(0, false);
  renderOverviewGrid();
  renderNotesContent();
  startPreloader();
})();
