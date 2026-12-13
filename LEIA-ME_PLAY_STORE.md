# App JORCAF na Play Store (passo a passo)

## Como funciona
O app é o teu próprio site dentro de uma "casca" Android (TWA). Por isso:
- Tudo o que alteras no GitHub (produtos, preços, fotos, estado) aparece no app sozinho, sem nova versão na Play Store.
- Compra pelo app: cesto + pedido por WhatsApp, igual ao site. Como vendes produtos físicos, **não precisas do Google Play Billing**.
- Só precisas de novo app na Play Store se mudares nome, ícone ou domínio.

## 1. Subir estes ficheiros para o teu repositório GitHub (raiz)
`index.html` (já alterado), `manifest.webmanifest`, `sw.js`, pasta `icons/`, ficheiro `.nojekyll`.
Mantém o teu `admin.html`, `data/products.json` e `img/` como estão.

## 2. Resolver o endereço do site (importante)
O Android só liga o app ao site se existir o ficheiro
`https://TEU-DOMINIO/.well-known/assetlinks.json` na **raiz do domínio**.

- Endereço `utilizador.github.io/jorcaf-calcados` (repositório de projeto): **não serve**, porque não controlas a raiz.
- Opção A (grátis): cria um repositório chamado exatamente `TEUUTILIZADOR.github.io` e publica o site aí.
- Opção B (recomendada): domínio próprio (ex.: jorcaf.com) ligado ao GitHub Pages.

Depois cria a pasta `.well-known` no repositório e põe lá o `assetlinks.json` (passo 4).

## 3. Gerar o app (sem programar)
1. Abre **pwabuilder.com**, cola o endereço do site e carrega em Start.
2. Corrige o que ele sugerir (manifest e service worker já estão feitos).
3. **Package for stores → Android → Google Play**.
4. Package ID: `ao.jorcaf.loja` (ou outro teu). Nome: JORCAF-CALÇADOS.
5. Deixa **gerar a chave de assinatura** e descarrega o ZIP. **Guarda o ficheiro da chave e as palavras-passe em local seguro e com cópia**: sem elas não consegues atualizar o app.
6. O ZIP traz o ficheiro `.aab` (para a Play Store) e um `assetlinks.json` com o SHA-256 certo.

## 4. assetlinks.json
Copia o `assetlinks.json` do ZIP para `.well-known/assetlinks.json` no GitHub.
Confirma que abre em `https://TEU-DOMINIO/.well-known/assetlinks.json`.
(O ficheiro `.nojekyll` já incluído evita que o GitHub esconda a pasta.)
Se esta ligação falhar, o app abre com uma barra de endereço do Chrome em cima.
Se usares "Play App Signing", acrescenta também o SHA-256 que a Play Console mostra em *Integridade do app*.

## 5. Publicar na Play Console
1. Conta de programador Google Play (pagamento único, cerca de 25 USD).
2. Criar app → carregar o `.aab`.
3. Preencher: descrição, capturas de ecrã (telemóvel), ícone 512×512 (`icons/icon-512.png`), imagem de destaque 1024×500 (podes usar o `banner.jpg` recortado).
4. **Política de privacidade**: precisas de uma página pública com URL (diz que guardas só favoritos/cesto no telemóvel e que os pedidos seguem por WhatsApp).
5. Formulário de Segurança dos dados e classificação de conteúdo.
6. Contas pessoais novas costumam ter de fazer um **teste fechado com cerca de 12 testadores durante 14 dias** antes da produção. Confirma na Play Console, pois as regras mudam.

## 6. Antes de publicar
- Troca o número `244900000000` em `data/products.json` (ou em Administração, "Guardar número") pelo WhatsApp real.
- Apaga os pares de exemplo (botão "Apagar exemplos" na Administração) e põe os pares verdadeiros com fotos.
- A área de administração fica só no navegador (link do site), não no app. Não a divulgues.

## Atualizações
- Produtos, preços, fotos, textos: edita no GitHub ou na Administração e o app mostra na próxima abertura (a rede tem sempre prioridade sobre a cópia guardada).
- Sem internet, o app mostra a última versão guardada.
