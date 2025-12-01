    // --- DADOS DO CSV (Preenchidos Manualmente com base no arquivo) ---
    const initialData = {
      situacoes: [
        "Supermercado lotado", "Fila de banco", "Consultório médico", "Farmácia procurando remédio",
        "Ônibus/metrô em horário de pico", "Elevador cheio", "Entrevista de emprego", "Primeiro dia de trabalho",
        "Reunião online que trava", "Prova/vestibular/simulados", "Biblioteca silenciosa", "Cinema com gente falando",
        "Restaurante chique (gafe)", "Barzinho com amigos", "Academia (pagando mico)", "Parque público/piquenique",
        "Praia lotada", "Churrasco de família", "Casamento de conhecido", "Velório (constrangimento)",
        "Sala de espera de dentista", "Loja de roupas (provador)", "Salão de cabeleireiro/barbeiro",
        "Correio/entrega para país errado", "Consulta de terapia", "Escola/curso técnico", "Trabalho voluntário",
        "ONG/adoção de pets", "Pet shop/veterinário", "Igreja/templo", "Banco digital/app travando",
        "Lotérica/bilhetes", "Cartório/registro", "Condomínio/reunião de síndico", "Obra/reforma em casa",
        "Oficina mecânica", "Posto de gasolina", "Blitz policial", "Aeroporto/avião (medo)", "Hotel/motel",
        "Feira livre/pastel", "Shopping center no natal", "Show/festival de música", "Estádio de futebol",
        "Clube/piscina pública", "Karaokê vergonhoso", "Encontro às cegas", "Jantar romântico que dá errado",
        "Mudança de casa", "Limpeza de casa/faxina"
      ],
      piadas: [
        "Namoro casual e expectativas", "Ciúmes e paranoia", "Consentimento e limites", "Sexting entre adultos",
        "Nudes enviados por engano", "Histórico de busca constrangedor", "Camisinha/planejamento familiar",
        "Pílula do dia seguinte", "Testes e clínicas de IST", "Fetiche leve/roleplay (consensual)",
        "Brinquedos adultos encontrados", "Barulho na hora H", "Flagra dos pais/filhos", "Performance ruim/broxada",
        "Tamanho/inseguranças", "Ex que reaparece", "Poliamor/relacionamento aberto (confusão)",
        "App de namoro (Tinder/Grindr)", "Ghosting", "Date ruim/catfish", "Beijo ruim", "Cheiro/higiene íntima",
        "Depilação que dá errado", "Menstruação em hora inoportuna", "Ereção involuntária (situação pública)",
        "Falar nome de outro(a)", "Roupa íntima velha/furada", "Preferências divergentes (noite/dia)",
        "Ciúme de amigo próximo", "Teste de compatibilidade", "Terapia de casal", "Crush mais velho/mais novo (adultos)",
        "Anonimato em fóruns NSFW (adulto)", "Metas de autoajuda sexual ridículas", "Ciúmes de celebridade/influencer",
        "Desculpas absurdas pós-traição (satírico)", "Ex que vira colega de casa (adultos)", "Abstinência temporária por escolha",
        "Conversa suja que vira comédia", "Medo de compromisso", "Desejo por personagem fictício", "Sonho erótico com pessoa errada",
        "Confusão de orientação", "Friendzone eterna", "Triângulo amoroso desastroso", "Alguém ouve gemidos através da parede",
        "Esquecer nome do parceiro", "Roupa que rasga no encontro", "Mãe/Pai dando conselho amoroso ruim", "Tentativa de ser sexy que falha"
      ],
      enredo: [
        "Gael tenta recuperar o selo de verificação perdido", "Tom aceita um bico humilhante por dinheiro",
        "Gael compra um curso de 'rebrand' duvidoso", "Memes antigos do Gael voltam a circular",
        "Reality show de fantasmas convida o Gael", "Evento de nostalgia 2000s quer a presença dele",
        "Gael vira motorista de app (assombrando o carro)", "Tom precisa consertar o celular urgente",
        "Contrato velho do Gael tem cláusula absurda", "Gael tenta tirar um documento do além",
        "Tom acha um objeto amaldiçoado no lixo", "Gael decide virar 'coach' espiritual",
        "Tom tenta ensinar tecnologia para o Gael", "Gael possui um objeto ridículo (ex: torradeira)",
        "Uma fofoca antiga volta para assombrar", "Gael tenta viralizar no TikTok", "Tom precisa de fiador para aluguel",
        "Gael reencontra um rival da época de vivo", "Festa de Halloween (Gael se ofende com fantasias)",
        "Tom traz um date para casa (Gael atrapalha)", "Gael tenta escrever uma biografia", "Tom adota um animal que vê fantasmas",
        "Gael fica preso num espelho de banheiro público", "Tom tenta exorcizar o apartamento (sem querer)",
        "Gael descobre que virou estampa de camiseta pirata", "Processo contra coach charlatão",
        "Gael vira tutor de calouro tímido", "Surge um rival fantasma fake", "Collab com banda indie",
        "Tom tenta vender a história pra streaming", "Gael vira dublê em filme B", "Guia turístico histórico do bairro",
        "Crise existencial: 'ninguém me reconhece'", "Gael se infiltra num jogo de futebol", "Jejum de redes sociais por uma semana",
        "Meditação que termina em desmaterialização", "Tom tenta cozinhar para impressionar", "Gael tenta ajudar em lição de casa alheia",
        "Invasão de domicílio por engano", "Gael tenta ser super-herói de bairro", "Tom perde a chave de casa",
        "Gael fica viciado em novela atual", "Tom tenta ser influencer fitness", "Gael dá entrevista para podcast amador",
        "Tom tenta esconder que mora com fantasma", "Gael tenta aprender gírias novas (cringe)", "Reunião de ex-alunos (Gael vai de penetra)",
        "Tom tenta vender arte na praça", "Gael decide mudar o visual (ectoplasma)", "Tom faz greve de silêncio"
      ],
      complica: [
        "Fiscal do SIA apreende ectoplasma", "Influencer rival deturpa tudo em live", "Contrato com multa impossível",
        "Hater organiza boicote coordenado", "Mãe do Tom chega na pior hora", "Bug do 'modo sólido' em público",
        "Local exige CNPJ do além", "Aparece um fake do Gael e bomba", "Imprensa resgata frase fora de contexto",
        "Vaza DM com piada ruim", "Fã clube obcecado invade o local", "Equipamento eletrônico explode",
        "Gael começa a desaparecer (falta de likes)", "Tom perde a voz/fica rouco", "Vizinho chato chama a polícia",
        "Cachorro morde o 'ar' (o Gael)", "Chuva torrencial/inundação", "Corte de luz no meio da live",
        "Alguém filma e viraliza o mico", "O objeto possuído é roubado", "Médium charlatão aparece para 'ajudar'",
        "Criança vê o Gael e grita", "Ex-namorada do Tom aparece", "Internet cai na hora H",
        "Gael fica preso no plano astral temporariamente", "Telefone de contato cai em call center",
        "Rival compra ads com o nome dele", "SIA exige serviço comunitário", "'Cola' paranormal não funciona no exame",
        "Entrevista vira pegadinha", "ONG de pets é fantasma também", "Diretora exige laudo do além",
        "Solicitam que ele exorcize a si mesmo", "Aparece 'Gael do futuro' (charlatão)",
        "Público só quer cancelamento, não redenção", "Gael fica gago ou mudo de repente", "Roupa do Tom rasga ou mancha",
        "Alarme de incêndio dispara", "Comida estragada/intoxicação", "Gael atravessa parede e cai no vizinho pelado",
        "Tom esquece a carteira", "Bateria do celular acaba", "GPS manda para lugar perigoso", "Confundem Gael com holograma 3D",
        "Perdem o último ônibus", "Ficam trancados no local", "Gael espirra ectoplasma em alguém importante",
        "Tom tem crise de riso nervosa", "Aparece um padre para benzer o local", "Gato preto dá azar (superstição real)"
      ]
    };

    // Estado da Aplicação
    // Clona os dados iniciais para permitir exclusão sem perder o original se recarregar a página
    let currentData = JSON.parse(JSON.stringify(initialData));
    let activeCategory = 'situacoes';
    let isSpinning = false;
    let currentRotation = 0;
    let selectedItem = null;

    // Elementos do DOM
    const wheelCanvas = document.getElementById('wheelCanvas');
    const ctx = wheelCanvas.getContext('2d');
    const resultModal = document.getElementById('resultModal');
    const spinBtn = document.getElementById('spinButton');
    const countDisplay = document.getElementById('count-display');

    // Configuração de Cores da Roleta
    const colors = [
      '#ef4444', // Red 500
      '#f97316', // Orange 500
      '#eab308', // Yellow 500
      '#22c55e', // Green 500
      '#06b6d4', // Cyan 500
      '#3b82f6', // Blue 500
      '#a855f7', // Purple 500
      '#ec4899'  // Pink 500
    ];

    // --- SISTEMA DE ÁUDIO (Web Audio API) ---
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    function playTickSound() {
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.1);

      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);

      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.1);
    }

    function playWinSound() {
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;

      // Acorde de vitória (C Major)
      [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.value = freq;

        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.1, now + 0.1 + (i * 0.05));
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.5);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now);
        osc.stop(now + 1.5);
      });
    }

    // --- LÓGICA DA ROLETA ---

    function drawWheel() {
      const items = currentData[activeCategory];
      const numSegments = items.length;
      const arcSize = (2 * Math.PI) / numSegments;
      const centerX = wheelCanvas.width / 2;
      const centerY = wheelCanvas.height / 2;
      const radius = wheelCanvas.width / 2;

      ctx.clearRect(0, 0, wheelCanvas.width, wheelCanvas.height);

      // Se não houver itens
      if (numSegments === 0) {
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        ctx.fill();
        ctx.fillStyle = '#94a3b8';
        ctx.font = '30px Bangers';
        ctx.textAlign = 'center';
        ctx.fillText("Sem itens!", centerX, centerY);
        return;
      }

      ctx.save();
      // Aplica a rotação atual
      ctx.translate(centerX, centerY);
      ctx.rotate(currentRotation);
      ctx.translate(-centerX, -centerY);

      for (let i = 0; i < numSegments; i++) {
        const angle = i * arcSize;

        // Desenhar fatia
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, angle, angle + arcSize);
        ctx.closePath();
        ctx.fillStyle = colors[i % colors.length];
        ctx.fill();
        ctx.stroke();

        // Desenhar Texto (Se forem muitos itens, desenhamos apenas números ou abreviações para performance/visual)
        // Com 50 itens, o texto não cabe. Vamos desenhar bolinhas ou linhas decorativas se for > 20 itens
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(angle + arcSize / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = "#fff";
        ctx.font = numSegments > 20 ? "10px Roboto" : "bold 14px Roboto";

        if (numSegments > 30) {
          // Apenas linhas marcadoras para muitas opções
          ctx.fillRect(40, -1, radius - 60, 2);
        } else {
          const text = items[i].length > 15 ? items[i].substring(0, 15) + "..." : items[i];
          ctx.fillText(text, radius - 20, 5);
        }

        ctx.restore();
      }
      ctx.restore();

      // Atualizar contador na UI
      countDisplay.innerText = numSegments;
    }

    function setCategory(cat) {
      if (isSpinning) return;
      activeCategory = cat;

      // Atualizar botões UI
      document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.style.background = '';
        btn.style.borderLeft = '';
      });
      const activeBtn = document.getElementById(`btn-${cat}`);
      activeBtn.classList.add('active');

      // Resetar rotação visualmente suave
      currentRotation = 0;
      drawWheel();
    }

    function resetCurrentCategory() {
      if (confirm("Deseja restaurar todos os itens desta categoria?")) {
        currentData[activeCategory] = [...initialData[activeCategory]];
        drawWheel();
      }
    }

    function spinWheel() {
      if (isSpinning) return;
      const items = currentData[activeCategory];
      if (items.length === 0) {
        alert("Sem itens nesta categoria! Restaure a lista.");
        return;
      }

      isSpinning = true;
      spinBtn.disabled = true;

      // Lógica Matemática do Sorteio
      // Queremos girar pelo menos 3 a 5 vezes (360 * 5) + um valor aleatório
      const minSpins = 5;
      const maxSpins = 8;
      const spinRotations = (Math.random() * (maxSpins - minSpins) + minSpins) * (2 * Math.PI);

      // Calcular onde parar para cair em um item aleatório
      // O ponteiro está no topo (270 graus ou -90 graus visualmente no canvas padrão sem rotação,
      // mas como desenhamos 0 no 3 horas, o topo é -PI/2).
      // Simplificação: Somamos rotação aleatória e calculamos o vencedor depois.

      const targetRotation = currentRotation + spinRotations + (Math.random() * 2 * Math.PI);

      const duration = 4000; // 4 segundos
      const startTime = performance.now();

      function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function (easeOutCubic) para desacelerar suavemente
        const ease = 1 - Math.pow(1 - progress, 3);

        const previousRotation = currentRotation;
        currentRotation = previousRotation + (targetRotation - previousRotation) * (ease * 0.1);
        // A linha acima é uma interpolação simplificada, vamos usar o valor absoluto do ease:
        // currentRotation = startRot + (diff * ease) é o correto.
        // Mas como estamos acumulando `currentRotation` globalmente, faremos diferente:

        // Recalculando corretamente com ease
        // Precisamos salvar o startRotation antes do loop, mas para simplificar aqui:
        // Vamos usar velocidade.

        // Abordagem Alternativa mais simples:
        // Vamos usar requestAnimationFrame com interpolação de valor
      }

      // Nova abordagem de animação mais limpa
      const startRot = currentRotation;
      const totalChange = spinRotations + (Math.random() * 2 * Math.PI);
      let lastSoundTrigger = 0;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = (timestamp - startTime) / duration;

        if (progress < 1) {
          const ease = 1 - Math.pow(1 - progress, 4); // Quartic ease out
          currentRotation = startRot + (totalChange * ease);
          drawWheel();

          // Som de tick (baseado na velocidade angular)
          // A cada X radianos percorridos, toca som.
          // Para simplificar: tocaremos aleatoriamente com frequência diminuindo
          if (progress < 0.9 && Math.random() > progress) { // Menos chance no final
            // Tocar som de forma controlada
            if (timestamp - lastSoundTrigger > (50 + (progress * 300))) {
              playTickSound();
              lastSoundTrigger = timestamp;
            }
          }

          requestAnimationFrame(step);
        } else {
          isSpinning = false;
          spinBtn.disabled = false;
          playWinSound();
          determineWinner();
        }
      }
      requestAnimationFrame((t) => { startTime = t; step(t); });
    }

    function determineWinner() {
      const items = currentData[activeCategory];
      const numSegments = items.length;
      const arcSize = (2 * Math.PI) / numSegments;

      // Normalizar a rotação para 0 - 2PI
      // A seta está no topo. O canvas começa a desenhar 0 graus na direita (3 horas).
      // Topo = 270 graus ou 3PI/2.
      // Para saber qual fatia está tocando o topo, precisamos inverter a rotação da roda.

      let rotation = currentRotation % (2 * Math.PI);

      // O ponteiro aponta para o topo (ângulo visual -PI/2 ou 270deg)
      // A posição da fatia i começa em i * arcSize.
      // Com a roda girada em 'rotation', a fatia i está visualmente em (i * arcSize) + rotation
      // Queremos saber qual i satisfaz: (i * arcSize + rotation) contém o ângulo do ponteiro?

      // Matemática simplificada: Pense na roda parada e o ponteiro girando ao contrário.
      // Ponteiro efetivo = (3*Math.PI/2 - rotation) % (2PI)

      let pointerAngle = (3 * Math.PI / 2 - rotation) % (2 * Math.PI);
      if (pointerAngle < 0) pointerAngle += 2 * Math.PI;

      const winningIndex = Math.floor(pointerAngle / arcSize);

      // Proteção contra índice fora (arredondamento)
      const index = Math.min(items.length - 1, Math.max(0, winningIndex));

      selectedItem = items[index];
      showResult(selectedItem);
    }

    function showResult(text) {
      document.getElementById('resultText').innerText = text;
      resultModal.style.display = 'flex';
    }

    function closeModal() {
      resultModal.style.display = 'none';
      // Nada acontece com os dados
    }

    function deleteAndClose() {
      if (!selectedItem) return;

      const arr = currentData[activeCategory];
      const idx = arr.indexOf(selectedItem);

      if (idx > -1) {
        arr.splice(idx, 1);
        drawWheel();

        // Feedback visual de exclusão
        const btn = document.querySelector('#resultModal button.bg-red-600');
        const originalText = btn.innerHTML;
        btn.innerText = "Excluído!";
        setTimeout(() => {
          closeModal();
          btn.innerHTML = originalText;
        }, 500);
      } else {
        closeModal();
      }
    }

    // Inicializar
    drawWheel();

    // Redimensionar Canvas se a janela mudar
    window.addEventListener('resize', drawWheel);

    // Fechar modal clicando fora
    resultModal.addEventListener('click', (e) => {
      if (e.target === resultModal) closeModal();
    });
