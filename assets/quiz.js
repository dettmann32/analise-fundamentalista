// Fundamentos — Quiz (fácil e difícil)
(function () {
  const DATA = {
    easy: [
      {
        q: "Como se calcula o ROE?",
        options: [
          "Lucro Líquido ÷ Patrimônio Líquido",
          "Lucro Líquido ÷ Receita Líquida",
          "Dívida Líquida ÷ EBITDA",
          "Ativo Circulante ÷ Passivo Circulante"
        ],
        answer: 0,
        explain: "ROE = Lucro Líquido ÷ Patrimônio Líquido. Ele mede o retorno sobre o capital dos sócios."
      },
      {
        q: "O que o P/L (Preço/Lucro) representa?",
        options: [
          "Quantos anos de lucro atual seriam necessários para pagar o preço da ação",
          "O percentual do lucro distribuído em dividendos",
          "A dívida da empresa em relação ao patrimônio",
          "A eficiência da empresa em gerar receita"
        ],
        answer: 0,
        explain: "P/L = Preço ÷ Lucro por ação. Em termos simples, indica quantos anos de lucro atual 'pagariam' o preço pago."
      },
      {
        q: "O Dividend Yield é calculado como:",
        options: [
          "Dividendos por ação ÷ Preço da ação",
          "Preço da ação ÷ Dividendos por ação",
          "Lucro Líquido ÷ Número de ações",
          "Dividendos ÷ Dívida Líquida"
        ],
        answer: 0,
        explain: "DY = Dividendos por ação (12 meses) ÷ Preço da ação × 100. É o retorno em proventos em relação ao preço."
      },
      {
        q: "Um payout acima de 100% significa que a empresa:",
        options: [
          "Distribui mais do que lucra, o que pode ser insustentável",
          "Está crescendo muito rápido",
          "Tem dívida líquida negativa",
          "Está recomprando ações"
        ],
        answer: 0,
        explain: "Payout = Dividendos ÷ Lucro Líquido. Acima de 100% a empresa paga mais do que ganha, podendo usar caixa, reservas ou dívida."
      },
      {
        q: "A Margem Bruta é calculada como:",
        options: [
          "(Receita Líquida − CMV) ÷ Receita Líquida",
          "Lucro Líquido ÷ Receita Líquida",
          "EBITDA ÷ Receita Líquida",
          "Receita Líquida ÷ Ativo Total"
        ],
        answer: 0,
        explain: "Margem Bruta = (Receita Líquida − Custo das Mercadorias/Produtos Vendidos) ÷ Receita Líquida × 100."
      },
      {
        q: "A Dívida Líquida é obtida por:",
        options: [
          "Dívida Bruta − Caixa e equivalentes",
          "Dívida Bruta + Patrimônio Líquido",
          "Ativo Total − Passivo Circulante",
          "Dívida Bruta ÷ EBITDA"
        ],
        answer: 0,
        explain: "Dívida Líquida = Dívida Bruta − Caixa e aplicações de curto prazo. Pode ser negativa (caixa líquido)."
      },
      {
        q: "A Liquidez Corrente é a razão entre:",
        options: [
          "Ativo Circulante e Passivo Circulante",
          "Ativo Total e Passivo Total",
          "Caixa e Dívida Bruta",
          "Lucro Líquido e Receita"
        ],
        answer: 0,
        explain: "Liquidez Corrente = Ativo Circulante ÷ Passivo Circulante. Mede a capacidade de honrar obrigações de curto prazo."
      },
      {
        q: "O EV/EBITDA tem uma vantagem sobre o P/L porque:",
        options: [
          "Considera a dívida e o caixa, neutralizando a estrutura de capital",
          "Ignora o lucro da empresa",
          "É sempre menor que o P/L",
          "Só funciona para bancos"
        ],
        answer: 0,
        explain: "EV = Valor de Mercado + Dívida Bruta − Caixa. O EV/EBITDA permite comparar empresas com níveis de dívida diferentes."
      },
      {
        q: "O CAGR serve para medir:",
        options: [
          "A taxa anual composta de crescimento ao longo de um período",
          "O lucro do último trimestre",
          "A dívida de curto prazo",
          "O preço justo de uma ação hoje"
        ],
        answer: 0,
        explain: "CAGR = (Valor final ÷ Valor inicial)^(1/n) − 1. Suaviza oscilações e mostra o ritmo médio de crescimento anual."
      },
      {
        q: "O ROIC mede o retorno sobre:",
        options: [
          "Todo o capital investido (próprio e de terceiros)",
          "Apenas o patrimônio líquido",
          "Apenas a receita líquida",
          "O caixa disponível em conta"
        ],
        answer: 0,
        explain: "ROIC = NOPAT ÷ Capital Investido. Diferente do ROE, ele considera também o capital de terceiros (dívida)."
      },
      {
        q: "O Preço Justo de Graham é calculado por:",
        options: [
          "√(22,5 × LPA × VPA)",
          "DPA ÷ 0,06",
          "LPA ÷ Preço da ação",
          "Preço da ação ÷ LPA"
        ],
        answer: 0,
        explain: "Preço Justo de Graham = √(22,5 × LPA × VPA), em que 22,5 vem de um P/L máximo de 15 e um P/VP máximo de 1,5."
      },
      {
        q: "O Preço Teto de Bazin com yield mínimo de 6% é:",
        options: [
          "DPA ÷ 0,06",
          "DPA × 0,06",
          "LPA ÷ VPA",
          "√(22,5 × LPA × VPA)"
        ],
        answer: 0,
        explain: "Preço Teto de Bazin = DPA ÷ yield mínimo. Com 6%, divide-se o dividendo por ação por 0,06."
      }
    ],

    hard: [
      {
        q: "Uma empresa apresenta ROE de 30% e ROIC de 8%, com dívida líquida crescente. Qual a leitura mais correta?",
        options: [
          "O ROE alto é sustentado principalmente pela alavancagem, não pela operação",
          "A empresa é excelente porque o ROE é alto",
          "O ROIC baixo não importa quando o ROE é alto",
          "A empresa deve aumentar ainda mais a dívida"
        ],
        answer: 0,
        explain: "O spread entre ROE (30%) e ROIC (8%) indica que o retorno aos acionistas vem da alavancagem. Se o custo da dívida subir, o ROE pode desabar."
      },
      {
        q: "O P/L de uma empresa caiu para 5x, mas o lucro do ano incluiu a venda de uma divisão. O que fazer?",
        options: [
          "Normalizar o lucro, retirando o ganho não recorrente, e recalcular o P/L",
          "Comprar imediatamente, pois P/L 5x é sempre barato",
          "Ignorar, pois P/L não considera eventos não recorrentes",
          "Usar o P/VP no lugar, que nunca distorce"
        ],
        answer: 0,
        explain: "Ganhos não recorrentes inflam o lucro e derrubam o P/L artificialmente. Sem normalizar, a ação parece mais barata do que é."
      },
      {
        q: "Dividend Yield de 15%, payout de 120% e dívida líquida crescendo. Qual o risco principal?",
        options: [
          "O dividendo pode ser insustentável e ser cortado no futuro",
          "A empresa está crescendo e vai aumentar o dividendo",
          "O yield alto garante retorno mesmo se o preço cair",
          "O payout acima de 100% é sempre sinal de solidez"
        ],
        answer: 0,
        explain: "Payout acima de 100% com endividamento crescente sugere dividendo financiado por dívida. O risco de corte é alto — o 'yield gordo' pode ser uma armadilha."
      },
      {
        q: "EBITDA crescendo, EBIT caindo e capex alto. O que isso sugere?",
        options: [
          "A depreciação/capex está crescendo e o caixa livre pode estar sob pressão",
          "A empresa está mais lucrativa do que nunca",
          "O EBITDA é sempre igual ao caixa livre",
          "O EBIT caiu por causa do aumento de caixa"
        ],
        answer: 0,
        explain: "Se o EBITDA sobe mas o EBIT cai, a depreciação (ligada ao capex) aumentou. O negócio precisa investir mais para gerar o mesmo resultado, e o caixa livre pode estar caindo."
      },
      {
        q: "Uma ação tem P/VP de 0,6 e ROE de 4%. Qual a interpretação mais cuidadosa?",
        options: [
          "Pode ser armadilha: o patrimônio rende pouco, e o 'desconto' pode refletir baixa rentabilidade",
          "É compra certa, pois P/VP abaixo de 1 é sempre oportunidade",
          "O ROE baixo garante que a ação vai subir",
          "P/VP e ROE não têm relação entre si"
        ],
        answer: 0,
        explain: "P/VP baixo com ROE baixo costuma indicar que o mercado desconta um patrimônio pouco produtivo. A relação de referência é P/VP justo ≈ ROE ÷ custo de capital."
      },
      {
        q: "Receita crescendo 20% ao ano, margem líquida caindo e ROIC abaixo do custo de capital. O que ocorre?",
        options: [
          "Crescimento que destrói valor: cada real reinvestido rende menos que o custo do dinheiro",
          "Crescimento saudável, pois receita é o que importa",
          "A empresa está ficando mais eficiente",
          "O ROIC não tem relação com a criação de valor"
        ],
        answer: 0,
        explain: "Crescer só cria valor se o ROIC superar o custo de capital. Receita subindo com margem caindo e ROIC abaixo do WACC significa destruição de valor."
      },
      {
        q: "Lucro líquido crescendo 25% ao ano, mas o Fluxo de Caixa Operacional está estagnado. Qual o alerta?",
        options: [
          "Qualidade do lucro: pode haver capital de giro inflado, recebíveis ruins ou práticas contábeis agressivas",
          "Nada, pois o lucro é o que importa",
          "O FCO estagnado prova que a empresa está saudável",
          "O lucro contábil é sempre igual ao caixa"
        ],
        answer: 0,
        explain: "Lucro contábil sem geração de caixa é um dos maiores alertas. O teste FCO ÷ Lucro Líquido ajuda a confirmar se o lucro vira caixa."
      },
      {
        q: "Uma empresa cíclica de commodities mostra P/L de 4x no pico do ciclo. Qual o erro comum?",
        options: [
          "Achar que está barata: no pico do lucro o P/L cai, mas o lucro pode despencar na virada",
          "Achar que está caríssima: P/L baixo sempre indica prejuízo",
          "Ignorar o ciclo, pois ele não afeta o lucro",
          "Usar o P/L do pico como lucro normalizado"
        ],
        answer: 0,
        explain: "Empresas cíclicas parecem baratas no pico porque o lucro está inflado. O certo é normalizar o lucro ao longo do ciclo antes de concluir que há barganha."
      },
      {
        q: "Qual conjunto de dados confirma que um dividendo é sustentável?",
        options: [
          "Caixa livre (FCO − capex) cobrindo o dividendo, com payout razoável e dívida controlada",
          "Apenas o Dividend Yield alto",
          "Apenas o payout baixo",
          "O preço da ação ter caído nos últimos meses"
        ],
        answer: 0,
        explain: "Dividendo sustentável precisa ser coberto pelo caixa livre após o capex e acompanhado de payout razoável e endividamento sob controle. Yield alto sozinho não prova nada."
      },
      {
        q: "EV/EBITDA de 4x numa empresa intensiva em capital. Por que o múltiplo pode enganar?",
        options: [
          "Porque o EBITDA ignora o capex, que pode ser enorme e consumir quase todo o caixa",
          "Porque o EV/EBITDA sempre superestima o lucro",
          "Porque empresas intensivas em capital não têm dívida",
          "Porque o EBITDA já desconta o capex"
        ],
        answer: 0,
        explain: "O EBITDA é antes do capex. Em negócios intensivos em capital, o investimento necessário pode transformar um múltiplo baixo numa geração de caixa livre muito fraca."
      },
      {
        q: "P/Receita de 0,5x, mas margem líquida de 1%. O que isso indica?",
        options: [
          "Pode ser caro: receita alta com margem baixíssima gera pouco lucro",
          "É barato, pois P/Receita abaixo de 1 é sempre oportunidade",
          "A margem não influencia o valor da empresa",
          "O P/Receita substitui o P/L em qualquer caso"
        ],
        answer: 0,
        explain: "P/Receita só faz sentido com margem. Receita grande com margem de 1% pode significar volume sem lucro — o múltiplo baixo esconde baixa rentabilidade."
      },
      {
        q: "Dívida Bruta/Patrimônio de 150%, mas a empresa tem caixa equivalente a 60% da dívida bruta. Qual análise é mais correta?",
        options: [
          "Olhar também a dívida líquida: parte da dívida é coberta pelo caixa, então a alavancagem real pode ser menor",
          "Ignorar o caixa, pois só a dívida bruta importa",
          "Concluir que a empresa está insolvente",
          "DB/PL de 150% é sempre proibido para qualquer setor"
        ],
        answer: 0,
        explain: "DB/PL ignora o caixa. A Dívida Líquida (dívida bruta − caixa) mostra a alavancagem real. Mesmo assim, é preciso checar se o caixa é realmente disponível e os vencimentos."
      },
      {
        q: "Uma empresa pagou DPA de R$ 3,00 no último ano, mas R$ 2,00 vieram de um dividendo extraordinário. Com yield mínimo de 6%, qual é a leitura mais cuidadosa do Preço Teto de Bazin?",
        options: [
          "Recalcular com o DPA recorrente de R$ 1,00: o teto cai para R$ 16,67, em vez dos R$ 50,00 ilusórios com o DPA inflado",
          "Usar os R$ 3,00, pois o Preço Teto de Bazin sempre considera os últimos 12 meses",
          "Ignorar o dividendo e calcular o teto pelo Lucro Líquido",
          "O Preço Teto de Bazin não depende do dividendo pago"
        ],
        answer: 0,
        explain: "DPA ÷ 0,06: com R$ 3,00 chega-se a R$ 50,00, mas R$ 2,00 são extraordinários. Usando o DPA recorrente de R$ 1,00, o preço teto real é R$ 16,67. Sempre normalize o DPA (por exemplo, com a média de 3 a 5 anos)."
      }
    ]
  };

  // ---------- Estado ----------
  const state = { level: null, questions: [], index: 0, score: 0, answered: false };

  // ---------- Elementos ----------
  const picker = document.getElementById('level-picker');
  const shell = document.getElementById('quiz-shell');
  const setup = document.getElementById('quiz-setup');
  const stage = document.getElementById('quiz-stage');
  const area = document.getElementById('question-area');
  const resultBox = document.getElementById('quiz-result');
  const progressBar = document.getElementById('progress-bar');
  const counter = document.getElementById('counter');
  const scoreLabel = document.getElementById('score-label');
  const levelLabel = document.getElementById('level-label');

  // ---------- Utilidades ----------
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildQuestions(level) {
    // Embaralha perguntas e também a ordem das alternativas
    return shuffle(DATA[level]).map(item => {
      const opts = item.options.map((text, i) => ({ text, correct: i === item.answer }));
      return {
        q: item.q,
        explain: item.explain,
        options: shuffle(opts)
      };
    });
  }

  const LETTERS = ['A', 'B', 'C', 'D'];

  // ---------- Fluxo ----------
  function start(level) {
    state.level = level;
    state.questions = buildQuestions(level);
    state.index = 0;
    state.score = 0;
    state.answered = false;

    setup.classList.add('hidden');
    resultBox.classList.remove('show');
    stage.classList.remove('hidden');
    levelLabel.textContent = level === 'easy' ? 'Nível Fácil' : 'Nível Difícil';
    render();
  }

  function render() {
    const q = state.questions[state.index];
    const total = state.questions.length;
    state.answered = false;

    counter.textContent = `Pergunta ${state.index + 1} de ${total}`;
    scoreLabel.textContent = `Acertos: ${state.score}`;
    progressBar.style.width = `${(state.index / total) * 100}%`;

    area.innerHTML = '';

    const h = document.createElement('h3');
    h.textContent = q.q;
    area.appendChild(h);

    const opts = document.createElement('div');
    opts.className = 'options';

    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option';
      btn.innerHTML = `<span class="letter">${LETTERS[i]}</span><span>${opt.text}</span>`;
      btn.addEventListener('click', () => answer(btn, opt, opts));
      opts.appendChild(btn);
    });

    area.appendChild(opts);

    const explain = document.createElement('div');
    explain.className = 'explain';
    explain.id = 'explain';
    area.appendChild(explain);

    const actions = document.createElement('div');
    actions.className = 'quiz-actions';
    const next = document.createElement('button');
    next.type = 'button';
    next.className = 'btn primary';
    next.id = 'next-btn';
    next.textContent = state.index === total - 1 ? 'Ver resultado →' : 'Próxima →';
    next.style.display = 'none';
    next.addEventListener('click', nextQuestion);
    actions.appendChild(next);
    area.appendChild(actions);
  }

  function answer(btn, opt, optsContainer) {
    if (state.answered) return;
    state.answered = true;

    const explain = document.getElementById('explain');
    const nextBtn = document.getElementById('next-btn');

    // Marca todas
    Array.from(optsContainer.children).forEach((el, i) => {
      el.classList.add('disabled');
      if (state.questions[state.index].options[i].correct) {
        el.classList.add('correct');
      }
    });

    if (opt.correct) {
      state.score++;
      scoreLabel.textContent = `Acertos: ${state.score}`;
    } else {
      btn.classList.add('wrong');
    }

    explain.innerHTML = `<b>${opt.correct ? 'Correto!' : 'Não exatamente.'}</b> ${state.questions[state.index].explain}`;
    explain.classList.add('show');
    nextBtn.style.display = 'inline-flex';
  }

  function nextQuestion() {
    state.index++;
    if (state.index >= state.questions.length) {
      showResult();
    } else {
      render();
    }
  }

  function showResult() {
    const total = state.questions.length;
    const pct = Math.round((state.score / total) * 100);

    stage.classList.add('hidden');
    resultBox.classList.add('show');
    progressBar.style.width = '100%';

    let msg, grade;
    if (pct >= 90) {
      msg = 'Excelente! Você domina os indicadores e as armadilhas. Agora o próximo passo é aplicar em empresas reais, sempre cruzando os dados.';
      grade = 'Analista sênior';
    } else if (pct >= 70) {
      msg = 'Muito bom! Você já entende o essencial. Reforce os pontos de interpretação e as combinações que revelam armadilhas.';
      grade = 'Analista em formação';
    } else if (pct >= 50) {
      msg = 'Bom começo. Você conhece os conceitos, mas precisa praticar a leitura cruzada dos indicadores e as pegadinhas.';
      grade = 'Iniciante avançado';
    } else {
      msg = 'Vale revisar o guia com calma. A base está nos conceitos e fórmulas — depois volte ao quiz e tente de novo.';
      grade = 'Iniciante';
    }

    resultBox.innerHTML = `
      <div class="ring" style="--p:${pct}">
        <b>${pct}%</b>
      </div>
      <div class="score">${state.score}<small> / ${total} acertos</small></div>
      <p class="msg">${msg}</p>
      <p style="color:var(--accent);font-weight:700;letter-spacing:.04em;text-transform:uppercase;font-size:13px">${grade}</p>
      <div class="quiz-actions" style="justify-content:center;margin-top:20px">
        <button type="button" class="btn primary" id="retry">Jogar de novo</button>
        <button type="button" class="btn" id="switch">Trocar de nível</button>
        <a class="btn" href="index.html">Voltar ao guia</a>
      </div>
    `;

    document.getElementById('retry').addEventListener('click', () => start(state.level));
    document.getElementById('switch').addEventListener('click', reset);
  }

  function reset() {
    state.level = null;
    state.questions = [];
    state.index = 0;
    state.score = 0;
    stage.classList.add('hidden');
    resultBox.classList.remove('show');
    setup.classList.remove('hidden');
    progressBar.style.width = '0%';
  }

  // ---------- Bind ----------
  document.querySelectorAll('.level-btn').forEach(btn => {
    btn.addEventListener('click', () => start(btn.dataset.level));
  });
  const backBtn = document.getElementById('back-home');
  if (backBtn) backBtn.addEventListener('click', reset);
})();
