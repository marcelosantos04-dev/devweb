// Funções de interatividade do site

function mudarModo(novoModo) {
    modoAtual = novoModo;
    
    // Atualizar botões ativos
    document.querySelectorAll('.btn-demo').forEach(btn => {
        btn.classList.remove('ativo');
    });
    event.target.classList.add('ativo');
    
    // Atualizar informações
    const informacoes = {
        'geometria': 'Modo Geometria: Explorando formas geométricas básicas com p5.js',
        'particulas': 'Modo Partículas: Simulação de movimento de partículas em 2D',
        'onda': 'Modo Onda: Visualizando funções trigonométricas (seno, cosseno)',
        'grafico': 'Modo Gráfico: Representando dados em formato de gráfico de barras'
    };
    
    document.getElementById('info-modo').textContent = informacoes[novoModo];
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Resetar partículas quando mudar de modo
function resetarSketch() {
    if (modoAtual === 'particulas') {
        particulas = [];
    }
}

// Adicionar listener ao botão de partículas
setTimeout(() => {
    const botaoParticulas = document.querySelector('.btn-demo:nth-child(2)');
    if (botaoParticulas) {
        botaoParticulas.addEventListener('click', resetarSketch);
    }
}, 1000);

// Detectar scroll para ativar animações
const observador = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .recurso-item').forEach(element => {
    observador.observe(element);
});

// Ativação do primeiro botão ao carregar
window.addEventListener('load', () => {
    setTimeout(() => {
        const primeiroBotao = document.querySelector('.btn-demo');
        if (primeiroBotao) {
            primeiroBotao.click();
        }
    }, 500);
});