# GoJP — Guia de Eventos de João Pessoa

**Slogan:** A cidade tem programação. A gente te mostra!

Projeto acadêmico de IHC, com foco exclusivo em eventos, cultura, shows e entretenimento em João Pessoa.

## 1. Tecnologias
- HTML5 semântico
- CSS3 (Flexbox, Grid e media queries)
- JavaScript (busca, filtros, cards e modal)
- JSON (dados da agenda)

## 2. Como executar no VS Code
1. Extraia a pasta `GoJP`.
2. Abra a pasta no Visual Studio Code.
3. Instale a extensão **Live Server**, caso ainda não tenha.
4. Clique com o botão direito em `index.html` e escolha **Open with Live Server**.

> O carregamento do arquivo JSON usa `fetch`, por isso é necessário executar por um servidor local (Live Server), e não abrir o HTML diretamente com duplo clique.

## 3. Estrutura
```text
GoJP/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── app.js
└── data/
    └── events.json
```

## 4. Como atualizar a agenda
Edite `data/events.json`. Cada evento segue este modelo:

```json
{
  "id": 6,
  "title": "Nome do evento",
  "category": "shows",
  "categoryLabel": "Shows e música",
  "date": "2026-12-20",
  "time": "19:00",
  "venue": "Nome do local",
  "neighborhood": "Bairro",
  "price": "Gratuito",
  "free": true,
  "poster": "poster-purple",
  "posterLabel": "EVENTO • JOÃO PESSOA",
  "posterTitle": "TÍTULO",
  "description": "Descrição breve.",
  "sourceName": "Organizador ou fonte",
  "sourceUrl": "https://site-oficial-do-evento.example",
  "status": "Confirmado em fonte oficial"
}
```

Categorias aceitas: `shows`, `cultura`, `teatro`, `festas`, `esportes`, `outros`.
Cores de cartaz aceitas: `poster-purple`, `poster-orange`, `poster-pink`, `poster-green`, `poster-blue`, `poster-dark`.

## 5. Fontes e atualização
A agenda inicial é uma curadoria de demonstração baseada em páginas públicas consultadas em 02/12/2026:
- Centro de Convenções de João Pessoa: https://cecon.pb.gov.br/agenda/
- Programação institucional de fim de ano — Destino Paraíba: https://www.destinoparaiba.pb.gov.br/evento/programacao-de-fim-de-ano-2026-joao-pessoa/

A agenda não se atualiza sozinha apenas por estar no site. Para atualização automática real, será necessário integrar uma API ou serviço autorizado das fontes/organizadores. Até essa integração, atualize o JSON manualmente e confira cada informação na publicação original.

Os cartazes coloridos são capas gráficas provisórias do próprio layout, não cartazes oficiais dos eventos. Substitua-os por imagens oficiais somente quando tiver autorização ou fonte pública adequada.

## 6. Recursos de IHC implementados
- Visibilidade do status do sistema: contador de resultados e estados de carregamento/vazio.
- Correspondência com o mundo real: linguagem simples, data, horário, local e preço.
- Controle e liberdade: filtros podem ser limpos e modal pode ser fechado.
- Consistência e padrões: cards, etiquetas e botões seguem o mesmo padrão.
- Prevenção de erros: filtros e campos com rótulos claros.
- Reconhecimento em vez de memorização: categorias e filtros visíveis.
- Flexibilidade e eficiência: busca textual, categoria, data e filtros rápidos.
- Design minimalista: informações essenciais em cada card.
- Acessibilidade básica: HTML semântico, foco visível, rótulos, botão de pular conteúdo e respeito a movimento reduzido.

## 7. Próximas evoluções
- Integração com APIs ou feeds autorizados.
- Painel administrativo para cadastrar e revisar eventos.
- Upload de cartazes oficiais e texto alternativo.
- Filtros por bairro, faixa de preço e acessibilidade.
- Favoritos e compartilhamento de eventos.
