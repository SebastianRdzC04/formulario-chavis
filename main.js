// Obtener el formulario
const form = document.getElementById("registroForm");

// Validación y manejo del envío del formulario
form.addEventListener("submit", function (e) {
  // Validar que se acepten las condiciones
  const condiciones = document.getElementById("condiciones");

  if (!condiciones.checked) {
    e.preventDefault();
    alert(
      "Debes aceptar las condiciones generales y la normativa de protección de datos para continuar."
    );
    return false;
  }

  // Validar que se haya seleccionado un sexo
  const sexoSeleccionado = document.querySelector('input[name="sexo"]:checked');
  if (!sexoSeleccionado) {
    e.preventDefault();
    alert("Por favor, selecciona tu sexo.");
    return false;
  }

  // Si todo está correcto, el formulario se enviará automáticamente
  // con el método GET especificado en el HTML
});

// Validación en tiempo real del email
const emailInput = document.getElementById("email");
emailInput.addEventListener("blur", function () {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (this.value && !emailPattern.test(this.value)) {
    this.style.borderColor = "#e74c3c";
    alert("Por favor, ingresa un correo electrónico válido.");
  } else {
    this.style.borderColor = "#e0e0e0";
  }
});

// Contador de caracteres para nombre y apellidos (opcional)
const nombre = document.getElementById("nombre");
const apellidos = document.getElementById("apellidos");

function mostrarContador(input) {
  input.addEventListener("input", function () {
    const maxLength = this.getAttribute("maxlength");
    const currentLength = this.value.length;

    // Cambiar el color del borde cuando se acerque al límite
    if (currentLength >= maxLength * 0.9) {
      this.style.borderColor = "#f39c12";
    } else {
      this.style.borderColor = "#e0e0e0";
    }
  });
}

mostrarContador(nombre);
mostrarContador(apellidos);

// Animación suave al hacer focus en los inputs
const inputs = document.querySelectorAll(
  'input[type="text"], input[type="email"]'
);
inputs.forEach((input) => {
  input.addEventListener("focus", function () {
    this.parentElement.style.transform = "scale(1.01)";
    this.parentElement.style.transition = "transform 0.2s ease";
  });

  input.addEventListener("blur", function () {
    this.parentElement.style.transform = "scale(1)";
  });
});
