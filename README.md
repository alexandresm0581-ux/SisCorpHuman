# Anatomia 3D · Explorador do corpo humano

Explorador interativo do corpo humano em 3D, direto no navegador. Toque em um ponto luminoso para aproximar a câmera, destacar um órgão e descobrir para que ele serve.

Feito com HTML, CSS, JavaScript puro e Three.js — sem build, sem instalação complicada.

## ✨ O que dá para explorar

**10 regiões exploráveis:**

| Região | Sistema |
| --- | --- |
| Cérebro | Sistema nervoso |
| Pulmões | Sistema respiratório |
| Coração | Sistema circulatório |
| Fígado | Sistema digestório |
| Estômago | Sistema digestório |
| Rins | Sistema urinário |
| Intestinos | Sistema digestório |
| Músculos | Sistema muscular |
| Esqueleto | Sistema esquelético |
| Sistema circulatório | Sistema circulatório |

Para cada região você vê:
- 2 estatísticas rápidas (ex: batimentos por dia, quantidade de neurônios)
- Função principal explicada de forma simples
- Estruturas em destaque
- Curiosidade "Você sabia?"

## 🧅 Camadas

Você pode alternar a visualização entre 4 camadas:

- **Órgãos internos**
- **Sistema muscular**
- **Sistema esquelético**
- **Sistema circulatório**

Ao trocar de camada, os outros sistemas ficam semitransparentes para dar destaque ao que você escolheu.

## 🎮 Como usar

1. Abra a aplicação
2. **Mova o mouse** para girar levemente a câmera
3. **Toque em um ponto luminoso** ou em um chip no painel da direita para focar em um órgão
4. Clique em **Voltar ao corpo inteiro** ou aperte **Esc** para voltar à visão geral

Funciona no celular também: o layout se adapta e a câmera se afasta automaticamente para caber o corpo inteiro na tela.

## 🚀 Como rodar

### Opção 1 — Com Python (recomendada)

```bash
python server.py

```

- Isso vai abrir automaticamente: http://localhost:8000

- Para parar o servidor, aperte Ctrl + C no terminal.

- (((ATENÇÃO))): ⚠️ Não abra o index.html direto com duplo clique. O navegador pode bloquear o carregamento do app.js por causa de CORS. Use sempre um servidor local.


🗂️ Estrutura do projeto:

.
├── index.html   # Estrutura da página, painéis e botões
├── style.css    # Visual, glassmorphism, responsivo
├── app.js       # Dados dos órgãos + cena 3D com Three.js
├── server.py    # Servidor local em Python (abre o navegador sozinho)
└── README.md    # Este arquivo

🛠️ Tecnologias

- Three.js r128 (via CDN) — renderização 3D
- HTML / CSS / JavaScript puros — sem framework
- Python — apenas para servir os arquivos localmente

🎨 Como personalizar

Adicionar / editar um órgão:
Edite o array ORG no início do app.js. Cada órgão tem:

```
{
  id: 'coracao',
  nome: 'Coração',
  cor: '#f43f8e',
  sis: 'Sistema circulatório',
  pos: [.09, .82, .24], // posição do ponto luminoso
  s1: ['≈ 100 mil', 'batimentos por dia'],
  s2: ['60 a 100', 'batimentos por minuto'],
  fn: 'Texto da função principal...',
  est: ['4 câmaras', 'Válvulas cardíacas'],
  curi: 'Curiosidade...'
}
```

Mudar cores / layout:
Tudo está em style.css, nas variáveis em :root:

```
--ac: #5cc8ff; /* cor de destaque */
--tx: #e9f2ff; /* cor do texto */
```

📱 Compatibilidade

- Chrome, Edge, Firefox e Safari modernos;
- Desktop e mobile;
- Não precisa de internet, exceto para carregar o Three.js e a fonte Inter via CDN na primeira vez.




