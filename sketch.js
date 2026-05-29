// Variáveis globais para p5.js
let modoAtual = 'geometria';
let sketchInstance = null;

// Função para criar o sketch do p5.js
function criarSketch() {
    sketchInstance = new p5((p) => {
        p.setup = function() {
            const container = document.getElementById('p5-sketch');
            const width = container.offsetWidth;
            const height = 400;
            let canvas = p.createCanvas(width, height);
            canvas.parent('p5-sketch');
        };

        p.draw = function() {
            p.background(255);
            p.noStroke();

            switch(modoAtual) {
                case 'geometria':
                    desenharGeometria(p);
                    break;
                case 'particulas':
                    desenharParticulas(p);
                    break;
                case 'onda':
                    desenharOnda(p);
                    break;
                case 'grafico':
                    desenharGrafico(p);
                    break;
            }
        };

        p.windowResized = function() {
            if (p.windowWidth > 0 && p.windowHeight > 0) {
                const container = document.getElementById('p5-sketch');
                if (container && p.width !== container.offsetWidth) {
                    p.resizeCanvas(container.offsetWidth, 400);
                }
            }
        };
    });
}

// Modo Geometria
function desenharGeometria(p) {
    p.fill(37, 99, 235);
    p.rect(50, 50, 100, 100);
    
    p.fill(245, 158, 11);
    p.circle(200, 100, 100);
    
    p.fill(34, 197, 94);
    p.triangle(300, 50, 400, 150, 200, 150);
    
    p.fill(239, 68, 68);
    p.ellipse(100, 250, 80, 120);
    
    p.fill(139, 92, 246);
    p.arc(250, 280, 100, 100, p.PI, p.TWO_PI, p.CHORD);
    
    p.fill(8, 145, 178);
    p.polygon(350, 250, 40, 6);
}

// Função auxiliar para desenhar polígono
if (typeof p !== 'undefined' && !p.prototype.polygon) {
    p5.prototype.polygon = function(x, y, radius, npoints) {
        let angle = p.TWO_PI / npoints;
        p.beginShape();
        for (let a = 0; a < p.TWO_PI; a += angle) {
            let sx = x + p.cos(a) * radius;
            let sy = y + p.sin(a) * radius;
            p.vertex(sx, sy);
        }
        p.endShape(p.CLOSE);
    };
}

// Modo Partículas
let particulas = [];

function desenharParticulas(p) {
    // Inicializar partículas
    if (particulas.length === 0) {
        for (let i = 0; i < 50; i++) {
            particulas.push({
                x: p.random(p.width),
                y: p.random(p.height),
                vx: p.random(-2, 2),
                vy: p.random(-2, 2),
                tamanho: p.random(5, 15),
                cor: p.color(p.random(100, 255), p.random(100, 255), p.random(100, 255))
            });
        }
    }

    // Atualizar e desenhar partículas
    particulas.forEach(part => {
        part.x += part.vx;
        part.y += part.vy;

        // Bouncing nas bordas
        if (part.x < 0 || part.x > p.width) part.vx *= -1;
        if (part.y < 0 || part.y > p.height) part.vy *= -1;

        part.x = p.constrain(part.x, 0, p.width);
        part.y = p.constrain(part.y, 0, p.height);

        p.fill(part.cor);
        p.circle(part.x, part.y, part.tamanho);
    });
}

// Modo Onda
let fase = 0;

function desenharOnda(p) {
    p.stroke(37, 99, 235);
    p.strokeWeight(3);
    p.noFill();

    // Senóide
    p.beginShape();
    for (let x = 0; x < p.width; x += 5) {
        let y = 100 + p.sin(fase + x * 0.02) * 50;
        p.vertex(x, y);
    }
    p.endShape();

    // Cossenóide
    p.stroke(245, 158, 11);
    p.beginShape();
    for (let x = 0; x < p.width; x += 5) {
        let y = 200 + p.cos(fase + x * 0.02) * 50;
        p.vertex(x, y);
    }
    p.endShape();

    // Onda complexa
    p.stroke(34, 197, 94);
    p.beginShape();
    for (let x = 0; x < p.width; x += 5) {
        let y = 300 + p.sin(fase + x * 0.02) * 30 + p.cos(fase * 0.5 + x * 0.01) * 20;
        p.vertex(x, y);
    }
    p.endShape();

    fase += 0.05;
}

// Modo Gráfico
function desenharGrafico(p) {
    // Eixos
    p.stroke(0);
    p.strokeWeight(2);
    p.line(50, 350, 50, 50);
    p.line(50, 350, p.width - 50, 350);

    // Labels dos eixos
    p.fill(0);
    p.textAlign(p.CENTER);
    p.text('X', p.width - 30, 370);
    p.text('Y', 20, 30);

    // Dados de exemplo
    let dados = [30, 50, 40, 60, 45, 55, 70, 65];
    let larguraBarras = (p.width - 100) / dados.length;
    let escala = 200 / 100;

    // Desenhar barras
    dados.forEach((valor, index) => {
        let x = 50 + index * larguraBarras + larguraBarras / 2;
        let altura = valor * escala;
        let y = 350 - altura;

        p.fill(37, 99, 235);
        p.rect(x - larguraBarras / 3, y, larguraBarras * 0.6, altura);

        // Valores acima das barras
        p.fill(0);
        p.textAlign(p.CENTER);
        p.text(valor, x, y - 10);
    });
}

// Inicializar quando a página carregar
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', criarSketch);
} else {
    criarSketch();
}