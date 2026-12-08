# ObraCertaApp — Diário de Obras

Projeto React + Vite + Capacitor 6 para a atividade de integração da câmera nativa do Android.

## O que já está implementado

- Botão **Tirar Foto / Galeria** usando `CameraSource.Prompt`.
- Qualidade da imagem configurada em **80%**.
- `CameraResultType.Uri` e renderização de `image.webPath` no React.
- Verificação e solicitação da permissão da câmera.
- `try/catch/finally` para tratar cancelamento sem travar a aplicação.
- Estado de carregamento, mensagem de retorno e opção de remover a foto.

## 1. Instalar as dependências

Extraia o ZIP, abra a pasta `ObraCertaApp` no VS Code e execute no terminal:

```bash
npm install
```

## 2. Testar a interface no computador

```bash
npm run dev
```

A câmera nativa precisa ser testada em um aparelho/emulador Android, não apenas no navegador.

## 3. Criar a plataforma Android e sincronizar o plugin

Se a pasta `android` ainda não existir, execute:

```bash
npx cap add android
```

Depois sincronize os plugins e os arquivos web:

```bash
npx cap sync android
```

Sempre execute `npx cap sync android` depois de instalar ou alterar plugins Capacitor.

## 4. Conferir as permissões Android

Abra:

`android/app/src/main/AndroidManifest.xml`

Adicione as permissões do arquivo `AndroidManifest-permissoes.xml` dentro de `<manifest>` e antes de `<application>`. Não duplique permissões que já existirem. O plugin oficial também gerencia o fluxo de acesso às fotos conforme a versão do Android.

## 5. Gerar/abrir o projeto Android

```bash
npm run build
npx cap sync android
npx cap open android
```

No Android Studio, aguarde a sincronização do Gradle e execute em um emulador ou celular Android. Para gerar APK de depuração: **Build > Build Bundle(s) / APK(s) > Build APK(s)**.

## 6. Roteiro para gravar o vídeo da atividade

1. Abra o ObraCertaApp no Android.
2. Toque em **Tirar Foto / Galeria**.
3. Mostre o seletor nativo e escolha câmera ou galeria.
4. Tire/seleciona uma imagem e mostre a pré-visualização na tela.
5. Toque novamente no botão e cancele/volte.
6. Mostre que a mensagem de cancelamento aparece e o botão continua funcionando.

## Estrutura principal

```text
ObraCertaApp/
├── public/
├── src/
│   ├── ObraCertaApp.jsx
│   ├── main.jsx
│   └── styles.css
├── AndroidManifest-permissoes.xml
├── capacitor.config.json
├── index.html
├── package.json
└── vite.config.js
```

**Importante:** este ZIP contém o projeto web e a configuração Capacitor. A pasta nativa `android/` é criada no seu computador pelo comando `npx cap add android`, conforme o fluxo oficial do Capacitor.

## Gerar APK pelo GitHub Actions

O projeto possui um workflow em `.github/workflows/android-apk.yml`.

1. Envie a pasta `.github` junto com o projeto para o GitHub.
2. Abra a aba **Actions** do repositório.
3. Selecione **Gerar APK Android - ObraCertaApp** e clique em **Run workflow**, ou faça um `git push` na branch `main`/`master`.
4. Quando a execução terminar com sucesso, abra a execução e baixe o artefato **ObraCertaApp-APK** na seção **Artifacts**.
5. Extraia o ZIP baixado para encontrar `app-debug.apk`.

O workflow instala as dependências, gera o build React, prepara/sincroniza o Capacitor Android e compila o APK de depuração.
