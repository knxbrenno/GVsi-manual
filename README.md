# Manual do GVsi

Manual de uso do **GVsi**, a gestão de vulnerabilidades da equipe: on-prem, cloud e aplicações web num lugar só.
O manual mostra cada tela com vídeo e print, do número no Dashboard até a correção confirmada pela varredura.

## O que o manual cobre

| Capítulo | Para quê |
|---|---|
| Acesse o GVsi | Entrar com a senha e o código do app, e conhecer o samurai da tela de entrada |
| Leia o Dashboard | Entender os números por severidade, os gráficos e os indicadores do mês |
| Entre na Gestão | Achar o módulo certo e usar a busca do topo |
| Trate o on-prem | Filtrar, assumir, definir status, prazo e tags, e alterar em lote |
| Organize os ativos | Marcar as tags de cada servidor e chegar à fila dele |
| Trate a cloud, as máquinas e as URLs | Tratar configuração, CVEs de máquinas e imagens e achados de aplicações web |
| Acompanhe os prazos | Agendados, impedimentos e o SLA das Critical e High |
| Monte a atualização mensal | Organizar a janela, acompanhar o progresso e concluir |
| Decida as solicitações | Aprovar ou negar aumento de SLA, impedimento e aceite de risco |
| Riscos aceitos e Corrigidas | Reavaliar os riscos e ver o ranking de correções |
| Busque um CVE | Saber onde uma vulnerabilidade aparece e quantos ativos afeta |
| Avisos por e-mail | Saber quando cada e-mail sai, para quem e o que traz |

## Outros manuais

- **Atlas**, as obrigações do SGSI e do SGPI com prazo. O manual fica em `atlas/` e abre pelo manual do GVsi.
- **DockScan**, o scanner de containers, máquinas Linux e redes. O manual fica no repositório `DockScan-manual`.
- **Nightwatch**, a leitura do fluxo de log do SIEM: volume, rede, identidade, pessoas e saúde da ingestão.
  O manual fica em `nightwatch/`.
- **Trinity**, a assistente do Nightwatch, que responde perguntas sobre os painéis. O manual fica em `trinity/`
  e é curto de propósito, porque ela ainda está em desenvolvimento.
- **Painel de Permissões**, a revisão de acessos de cada sistema e dos servidores: quem tem acesso, com qual
  perfil e em que situação. O manual fica em `painel-permissoes/`, com o vídeo do menu de sistemas.

As cinco ferramentas estão em desenvolvimento: telas e nomes podem mudar entre versões.

## Sobre este repositório

- Aqui fica só o site do manual. É uma página estática (HTML, CSS e JavaScript), sem dependências nem
  etapa de build: para ler sem internet, abra `index.html` no navegador.
- Para publicar no Netlify, aponte o site para a branch `main`, deixe o comando de build vazio e use a raiz
  como pasta de publicação. O `netlify.toml` já traz essa configuração.
- O manual tem busca por capítulo e uma versão para salvar em PDF.

```text
index.html       o manual do GVsi
manual.css       estilos e impressão, usados por todos os manuais
manual.js        abas, busca, índice e menu
atlas/           o manual do Atlas
nightwatch/      o manual do Nightwatch
trinity/         o manual da Trinity
assets/          marca, prints e vídeos das telas
```

## Créditos

- As fontes Sora e JetBrains Mono vêm do Google Fonts e seguem a SIL Open Font License.
- Os prints e os vídeos vêm de demonstrações das ferramentas, com dados fictícios: nomes de pessoas, contas,
  servidores, fontes e endereços IP são inventados.
