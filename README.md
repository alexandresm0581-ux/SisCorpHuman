# Anatomia 3D · Explorador do corpo humano

Explorador interativo do corpo humano em 3D, direto no navegador. Escolha uma camada, toque em um ponto luminoso e descubra para que serve cada região do corpo.

Feito com HTML, CSS, JavaScript puro e Three.js — sem build, sem instalação complicada.

## ✨ Como funciona

1. **Escolha uma camada** no menu da esquerda
2. O quadro da direita mostra **só os elementos daquela camada**
3. **Toque em um ponto luminoso** no corpo ou em um botão do quadro da direita
4. A câmera se aproxima e abre o quadro de detalhes com estatísticas, função, estruturas e curiosidade
5. Clique em **Voltar ao corpo inteiro** ou aperte **Esc** para voltar

> Cada camada tem seu próprio quadro. Os elementos só aparecem quando a camada é clicada. Nada fica misturado.

## 🧅 As 4 camadas e seus elementos

### 1. Órgãos Internos — 7 elementos
- Cérebro
- Pulmões
- Coração
- Fígado
- Estômago
- Rins
- Intestinos

### 2. Sistema Muscular — 6 elementos
- Músculos (visão geral)
- Bíceps e Tríceps
- Peitoral
- Quadríceps
- Glúteo Máximo
- Diafragma

### 3. Sistema Esquelético — 6 elementos
- Esqueleto (visão geral)
- Crânio
- Coluna Vertebral
- Caixa Torácica
- Pelve
- Fêmur

### 4. Sistema Circulatório — 5 elementos
- Aorta
- Artérias
- Veias
- Capilares
- Sangue

**Total: 24 pontos exploráveis.**

## 📋 O que mostra cada detalhe

Ao clicar em um elemento, o quadro da direita mostra:

- 2 estatísticas rápidas (ex: batimentos por dia, quantidade de neurônios)
- Função principal explicada de forma simples
- Estruturas em destaque
- Curiosidade "Você sabia?"

## 🎮 Como usar

- **Mova o mouse** para girar levemente a câmera
- **Clique em uma camada** para trocar de sistema
- **Clique em um ponto luminoso** ou em um botão do quadro da direita para focar
- **Esc** ou **Voltar ao corpo inteiro** volta para a visão geral

Funciona no celular também: o layout se adapta e a câmera se afasta automaticamente para caber o corpo inteiro na tela.

## 🚀 Como rodar

### Opção 1 — Com Python (recomendada)

```bash
python server.py
```

Isso vai abrir automaticamente: http://localhost:8000

Para parar o servidor, aperte Ctrl + C no terminal.


Com qualquer servidor estático:

```
 python -m http.server 8000
```

Depois abra http://localhost:8000 no navegador.


⚠️ Não abra o index.html direto com duplo clique. O navegador pode bloquear o carregamento do app.js por causa de CORS. Use sempre um servidor local.

🗂️ Estrutura do projeto

```
.
├── index.html   # Estrutura da página, painéis e botões
├── style.css    # Visual, glassmorphism, responsivo
├── app.js       # Dados dos 24 elementos + cena 3D com Three.js + filtro por camada
├── server.py    # Servidor local em Python (abre o navegador sozinho)
└── README.md    # Este arquivo

```

🛠️ Tecnologias

- Three.js r128 (via CDN) — renderização 3D;
- HTML / CSS / JavaScript puros — sem framework;
- Python — apenas para servir os arquivos localmente.


🎨 Como personalizar

```
{
  id: 'aorta',
  nome: 'Aorta',
  cor: '#ff3b5c',
  sis: 'Sistema circulatório',
  layer: 'cir', // org | mus | ske | cir
  lado: 'r', // r = etiqueta à direita, l = à esquerda
  pos: [.18, 1.05, .22], // posição do ponto luminoso
  foco: [.08, 1.0, .05], // onde a câmera vai focar
  dist: 2.4, // distância da câmera
  s1: ['Maior', 'artéria do corpo'],
  s2: ['≈ 2,5 cm', 'de diâmetro'],
  fn: 'Texto da função principal...',
  est: ['Aorta ascendente', 'Arco aórtico'],
  curi: 'Curiosidade...'
}

```

O ponto luminoso, o botão no quadro da direita e o quadro de 
detalhe são criados automaticamente a partir desse objeto.

Mudar cores / layout

Tudo está em style.css, nas variáveis em :root:

```
--ac: #5cc8ff; /* cor de destaque */
--tx: #e9f2ff; /* cor do texto */
```

📱 Compatibilidade

- Chrome, Edge, Firefox e Safari modernos;
- Desktop e mobile;
- Não precisa de internet, exceto para carregar o Three.js e a fonte Inter via CDN na primeira vez.