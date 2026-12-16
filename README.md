# Comander AI 3.0

Projeto inicial de um aplicativo web instalável (PWA), com interface própria e servidor Node.js.

## Importante
- Este projeto **não é um APK**. Ele pode ser instalado na tela inicial do Android pelo navegador depois de publicado em um endereço HTTPS.
- Para conversar com uma IA de verdade, é necessário configurar uma chave de API de um provedor compatível. A chave fica somente no servidor, nunca no navegador.
- A hospedagem do servidor e o uso da API podem ter custos. Não compartilhe sua chave de API.

## Executar em um computador
1. Instale Node.js 18 ou superior.
2. Extraia o ZIP e abra a pasta no terminal.
3. Execute `npm install`.
4. Copie `.env.example` para `.env` e configure a chave de API e, se necessário, o modelo.
5. Execute `npm start`.
6. Abra `http://localhost:3000`.

## Instalar no Android
Depois de publicar o projeto completo em uma hospedagem que suporte Node.js e HTTPS:
1. Abra o endereço HTTPS no Chrome do Android.
2. Abra o menu ⋮.
3. Escolha **Instalar app** ou **Adicionar à tela inicial**.

A interface pode abrir como aplicativo. A conversa com IA exige internet e o servidor configurado.

## Configuração
- `OPENAI_API_KEY`: chave secreta fornecida pelo provedor de IA.
- `OPENAI_BASE_URL`: endereço base compatível com a API de Chat Completions.
- `OPENAI_MODEL`: nome do modelo liberado na sua conta.
- `PORT`: porta do servidor.

Não coloque a chave em `public/` nem no arquivo `app.js`.
