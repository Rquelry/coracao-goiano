# Coração Goiano

Protótipo responsivo de um app de relacionamentos para pessoas em Goiás, feito com Ionic, React e TypeScript.

## Executar localmente

```bash
npm install
npm run dev
```

Para validar o projeto:

```bash
npm run build
npm run test:unit
```

## Cadastro e login

O fluxo inclui cadastro em oito etapas e acesso por e-mail e senha. Esta versão é apenas uma demonstração no navegador: as contas existem somente na memória da sessão, são apagadas ao atualizar a página e não são enviadas a um servidor. Não use senhas reais. Para contas persistentes, será necessário integrar um serviço de autenticação e um backend seguro.

O app abre diretamente na tela **Descobrir** e inclui universidades, matches, conversas, perfil, painel administrativo e uma visualização de recursos Premium.
