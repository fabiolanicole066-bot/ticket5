function verificarAcceso() {
  let payment = document.getElementById("payment").value;
  let plan = document.getElementById("plan").value;

  let resultado = "";

  // Si no ha pagado → bloquear
  if (payment === "no") {
    resultado = "<span class='blocked'>❌ Acceso bloqueado (pago pendiente)</span>";
  } else {
    // Si ha pagado, evaluar plan
    if (plan === "premium") {
      resultado = "<span class='full'>✅ Acceso completo (Plan Premium)</span>";
    } else if (plan === "basic") {
      resultado = "<span class='limited'>⚠️ Acceso limitado (Plan Básico)</span>";
    }
  }

  document.getElementById("resultado").innerHTML = resultado;
}