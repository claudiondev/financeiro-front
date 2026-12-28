# Erros de login e cadastro

- 401 e 403 encerram a sessão, menos nas rotas `/auth`, onde o erro é mostrado na própria tela.
- Login e Cadastro usam `extrairMensagemErro`, que aceita texto ou `{ erro }`.
