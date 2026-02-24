import { renderMozo } from "./modules/mozo.js";
import { renderDueno } from "./modules/dueno.js";
import { renderCliente } from "./modules/cliente.js";
import { renderCocina } from "./modules/cocina.js";
import { renderAdmin } from "./modules/admin.js";
import { validarAcceso } from "./modules/auth.js";

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");

loginBtn.addEventListener("click", () => {
  const panel = document.getElementById("panelSelect").value;
  const password = document.getElementById("passwordInput").value;

  // Cliente entra sin contraseña
  if(panel === "cliente") {
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("app").style.display = "block";
    cargarPanel("cliente");
    return;
  }

  // Admin
  if(panel === "admin" && password !== "toto321") {
    alert("Contraseña incorrecta");
    return;
  }

  // Mozo
  if(panel === "mozo" && password !== "mozo2026") {
    alert("Contraseña incorrecta");
    return;
  }

  // Cocina
  if(panel === "cocina" && password !== "cocina2026") {
    alert("Contraseña incorrecta");
    return;
  }

  // Si pasó validación
  document.getElementById("loginScreen").style.display = "none";
  document.getElementById("app").style.display = "block";
  cargarPanel(panel);
});

logoutBtn.addEventListener("click", () => {
  location.reload();
});

function cargarPanel(panel) {
  const content = document.getElementById("content");

  if(panel === "admin") {
    renderAdmin(content);
    return;
  }

  if(panel === "cliente") {
    renderCliente(content);
    return;
  }

  if(panel === "cocina") {
    renderCocina(content);
    return;
  }

  if(panel === "mozo") {
    renderMozo(content);
    return;
  }

  if(panel === "dueno") {
    renderDueno(content);
    return;
  }
}