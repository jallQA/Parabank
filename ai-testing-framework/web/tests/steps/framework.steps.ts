import { Given, When, Then } from '../fixtures/fixture';

Given('que abro la página de inicio de ParaBank', async ({ inicioPage }) => {
  await inicioPage.abrir();
});

Then('veo el formulario de ingreso de clientes', async ({ inicioPage }) => {
  await inicioPage.validarFormularioLoginVisible();
});

When('escribo el usuario {string} en el formulario de ingreso', async ({ inicioPage }, usuario: string) => {
  await inicioPage.escribirUsuario(usuario);
});

Then('el campo de usuario muestra {string}', async ({ inicioPage }, usuario: string) => {
  await inicioPage.validarUsuarioEscrito(usuario);
});
