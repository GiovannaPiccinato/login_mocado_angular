Login Mocado Angular (Standalone, v20)

SPA com login mock (admin/user), guards por perfil, CRUD de consultores (localStorage), Router e página Sobre.

Admin: admin@empresa.com / admin123 • User: user@empresa.com / user123

🚀 Rodando local
npm i
ng serve 

🧭 Rotas
Rota	Tela	Acesso
/login	Login	Público
/consultores	Lista de consultores	Admin, User
/consultores/novo	Criar consultor	Admin
/consultores/editar/:id	Editar consultor	Admin
/sobre	Sobre	Logado (Admin/User)

🧱 Estrutura (essencial)
src/app/
  app.ts | app.html | app.css | app.routes.ts
  guards/
    auth-guard.ts
  pages/
    login/               (login.ts|html|css)
    consultores-lista/   (…)
    consultores-form/    (…)
    sobre/               (…)
  services/
    auth.ts
    consultores.ts
  shared/navbar/
    navbar.ts | navbar.html | navbar.css

🧪 Tecnologias

Angular 20 · TypeScript · Angular Router · Reactive Forms · LocalStorage

☁️ Deploy
Vercel
ng build --configuration production


Na Vercel → New Project → importar repositório.
Configuração:

Build Command: ng build --configuration production
