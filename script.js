function calcularAmor() {
  const nombre1 = document.getElementById("nombre1").value.trim();
  const nombre2 = document.getElementById("nombre2").value.trim();
  const resultado = document.getElementById("resultado");

  if (!nombre1 || !nombre2) {
    resultado.innerHTML = "💔 Por favor, escribe ambos nombres 💔";
    return;
  }

  const porcentaje = Math.floor(Math.random() * 101); // 0 a 100
  let mensaje = "";

  if (porcentaje === 100) {
    mensaje = "💘 ¡Son el uno para el otro! 💘";
  } else if (porcentaje >= 75) {
    mensaje = "😍 ¡Una conexión fuerte y hermosa! 😍";
  } else if (porcentaje >= 50) {
    mensaje = "😊 Hay química, ¡podría funcionar! 😊";
  } else if (porcentaje >= 25) {
    mensaje = "😅 Hay algunas diferencias, pero nada es imposible 😅";
  } else {
    mensaje = "🤔 Tal vez solo amistad... 🤔";
  }

  resultado.innerHTML = `${nombre1} ❤️ ${nombre2} <br><br> Compatibilidad: <strong>${porcentaje}%</strong><br>${mensaje}`;
}
