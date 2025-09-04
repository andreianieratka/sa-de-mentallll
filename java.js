// Banco de perguntas sobre saúde mental
const perguntas = [
    {
        pergunta: "Como você tem se sentido emocionalmente nos últimos dias?",
        tipo: "escala",
        opcoes: ["Muito mal", "Mal", "Neutro", "Bem", "Muito bem"],
        peso: 1
    },
    {
        pergunta: "Com que frequência você tem tido dificuldades para dormir?",
        tipo: "escala",
        opcoes: ["Nunca", "Raramente", "Às vezes", "Frequentemente", "Sempre"],
        peso: 1
    },
    {
        pergunta: "Você tem se sentido ansioso ou preocupado ultimamente?",
        tipo: "escala",
        opcoes: ["Nunca", "Raramente", "Às vezes", "Frequentemente", "Sempre"],
        peso: 1
    },
    {
        pergunta: "Como está seu apetite recentemente?",
        tipo: "escala",
        opcoes: ["Muito reduzido", "Reduzido", "Normal", "Aumentado", "Muito aumentado"],
        peso: 1
    },
    {
        pergunta: "Você tem conseguido realizar suas atividades diárias?",
        tipo: "escala",
        opcoes: ["Nunca", "Raramente", "Às vezes", "Quase sempre", "Sempre"],
        peso: 1
    }
];

let respostas = [];
let perguntaAtual = 0;

function iniciarQuestionario() {
    document.getElementById('welcome-screen').style.display = 'none';
    document.getElementById('question-screen').style.display = 'block';
    mostrarPergunta();
}

function mostrarPergunta() {
    const container = document.getElementById('question-screen');
    const pergunta = perguntas[perguntaAtual];
    
    container.innerHTML = `
        <div class="question-container">
            <h2>Pergunta ${perguntaAtual + 1} de ${perguntas.length}</h2>
            <p>${pergunta.pergunta}</p>
            
            ${pergunta.tipo === 'escala' ? criarEscala(pergunta.opcoes) : ''}
            
            <div style="margin-top: 20px;">
                ${perguntaAtual > 0 ? 
                    `<button onclick="voltarPergunta()" class="btn">Voltar</button>` : ''}
                <button onclick="avancarPergunta()" class="btn btn-primary">
                    ${perguntaAtual === perguntas.length - 1 ? 'Finalizar' : 'Próxima'}
                </button>
            </div>
        </div>
    `;
}

function criarEscala(opcoes) {
    return opcoes.map((opcao, index) => `
        <label style="display: block; margin: 10px 0;">
            <input type="radio" name="resposta" value="${index}" 
                   ${respostas[perguntaAtual] === index ? 'checked' : ''}>
            ${opcao}
        </label>
    `).join('');
}

function avancarPergunta() {
    const respostaSelecionada = document.querySelector('input[name="resposta"]:checked');
    
    if (!respostaSelecionada) {
        alert('Por favor, selecione uma resposta');
        return;
    }
    
    respostas[perguntaAtual] = parseInt(respostaSelecionada.value);
    
    if (perguntaAtual < perguntas.length - 1) {
        perguntaAtual++;
        mostrarPergunta();
    } else {
        mostrarResultado();
    }
}

function voltarPergunta() {
    if (perguntaAtual > 0) {
        perguntaAtual--;
        mostrarPergunta();
    }
}

function mostrarResultado() {
    const container = document.getElementById('question-screen');
    container.style.display = 'none';
    
    const resultadoContainer = document.getElementById('result-screen');
    resultadoContainer.style.display = 'block';
    
    // Calcular pontuação
    const pontuacao = calcularPontuacao();
    const resultado = interpretarResultado(pontuacao);
    
    resultadoContainer.innerHTML = `
        <div class="question-container">
            <h2>Seu Resultado</h2>
            <p>Sua pontuação: ${pontuacao}/${perguntas.length * 4}</p>
            <h3>${resultado.titulo}</h3>
            <p>${resultado.descricao}</p>
            <p><strong>${resultado.recomendacao}</strong></p>
            
            <div style="margin-top: 30px;">
                <button onclick="reiniciarQuestionario()" class="btn btn-primary">
                    Fazer Novamente
                </button>
            </div>
            
            <div style="margin-top: 20px; font-size: 14px; color: #666;">
                <p><strong>Importante:</strong> Este questionário não substitui 
                uma avaliação profissional. Procure ajuda especializada se necessário.</p>
            </div>
        </div>
    `;
}

function calcularPontuacao() {
    return respostas.reduce((total, resposta, index) => {
        return total + (resposta * perguntas[index].peso);
    }, 0);
}

function interpretarResultado(pontuacao) {
    const maxPontuacao = perguntas.length * 4;
    const percentual = (pontuacao / maxPontuacao) * 100;
    
    if (percentual < 25) {
        return {
            titulo: "Bem-estar Emocional",
            descricao: "Seus indicativos sugerem que você está se sentindo bem emocionalmente.",
            recomendacao: "Continue mantendo hábitos saudáveis e pratique o autocuidado."
        };
    } else if (percentual < 50) {
        return {
            titulo: "Alerta Moderado",
            descricao: "Alguns sinais indicam que você pode estar passando por momentos desafiadores.",
            recomendacao: "Considere praticar mais atividades relaxantes e converse com alguém de confiança."
        };
    } else {
        return {
            titulo: "Atenção Necessária",
            descricao: "Seus respostas indicam que você pode estar enfrentando dificuldades significativas.",
            recomendacao: "Recomendamos procurar apoio profissional. Você não precisa passar por isso sozinho(a)."
        };
    }
}

function reiniciarQuestionario() {
    respostas = [];
    perguntaAtual = 0;
    document.getElementById('result-screen').style.display = 'none';
    document.getElementById('welcome-screen').style.display = 'block';
}
// Adicione estas funções para expandir o programa

// Sistema de salvamento local
function salvarProgresso() {
    localStorage.setItem('questionarioSaudeMental', JSON.stringify({
        respostas: respostas,
        perguntaAtual: perguntaAtual,
        timestamp: new Date().toISOString()
    }));
}

// Recursos de acessibilidade
function melhorarAcessibilidade() {
    // Adicionar suporte a teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') avancarPergunta();
        if (e.key === 'ArrowLeft') voltarPergunta();
    });
}

// Exportar resultados
function exportarResultado() {
    const resultado = {
        pontuacao: calcularPontuacao(),
        respostas: respostas,
        data: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(resultado, null, 2)], {
        type: 'application/json'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'resultado-saude-mental.json';
    a.click();
}