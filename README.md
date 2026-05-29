# Tecnologias de Modelo - Website Educativo

Website interativo sobre tecnologias de modelo para alunos de primeiro ano do ensino médio, com integração completa da biblioteca p5.js.

## 📋 Características

### Seções Principais

1. **Início (Hero)**
   - Apresentação atrativa do tema
   - Call-to-action para começar a aprender

2. **Conceitos Fundamentais**
   - Modelagem de Dados
   - Visualização com p5.js
   - Modelos 3D e Físicos
   - Programação Criativa

3. **Demonstração Interativa**
   - 4 modos diferentes:
     - **Geometria**: Formas geométricas básicas
     - **Partículas**: Simulação de movimento de partículas
     - **Onda**: Funções trigonométricas (seno, cosseno)
     - **Gráfico**: Visualização de dados em barras

4. **Recursos Educativos**
   - Tutoriais
   - Materiais de apoio
   - Links úteis

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Estilo responsivo com Grid e Flexbox
- **JavaScript**: Interatividade e manipulação do DOM
- **p5.js**: Criação de visualizações gráficas interativas

## 🚀 Como Usar

1. Abra o arquivo `index.html` em um navegador moderno
2. Navegue pelas diferentes seções
3. Interaja com a demonstração p5.js usando os botões
4. Explore os recursos educativos disponibilizados

## 📁 Estrutura de Arquivos

```
├── index.html      # Arquivo principal HTML
├── styles.css      # Estilos CSS
├── sketch.js       # Código p5.js (sketches)
├── app.js          # JavaScript de interatividade
└── README.md       # Este arquivo
```

## 🎨 Paleta de Cores

- **Primária**: #2563eb (Azul)
- **Secundária**: #1e40af (Azul Escuro)
- **Acento**: #f59e0b (Amarelo/Ouro)
- **Fundo**: #f9fafb (Cinza Claro)
- **Texto**: #1f2937 (Cinza Escuro)

## 🔧 Personalizações Possíveis

### Adicionar novos modos p5.js:

1. Adicione um novo caso no `switch` da função `draw()` em `sketch.js`
2. Crie uma função para seu modo: `function desenharSeuModo(p) {...}`
3. Adicione um novo botão em `index.html`
4. Atualize o array de informações em `app.js`

### Modificar cores:

Altere as variáveis CSS em `:root` em `styles.css`

## 📚 Recursos Externos

- [Documentação p5.js](https://p5js.org/)
- [Processing](https://processing.org/)
- [Repositório p5.js no GitHub](https://github.com/processing/p5.js)

## 👨‍🎓 Público-alvo

Alunos de primeiro ano do ensino médio com interesse em:
- Tecnologia e programação
- Visualização de dados
- Arte digital
- Conceitos matemáticos aplicados

## 📝 Licença

Este projeto é de código aberto e pode ser utilizado livremente para fins educativos.

## 🤝 Contribuições

Sugestões de melhorias e contribuições são bem-vindas!

---

**Desenvolvido com ❤️ para educação**