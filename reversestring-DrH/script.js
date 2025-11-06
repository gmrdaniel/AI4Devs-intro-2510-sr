// Función principal para invertir la cadena
function invertirCadena(str) {
    // Si la entrada es nula o indefinida, devolvemos una cadena vacía
    if (!str) {
        return "";
    }
    // Utiliza los métodos split, reverse y join para invertir la cadena de forma eficiente
    return str.split('').reverse().join('');
}

// Obtener referencias a los elementos del DOM
const inputField = document.getElementById('inputString');
const reverseButton = document.getElementById('reverseButton');
const resultDisplay = document.getElementById('result-display');
const copyButton = document.getElementById('copyButton');

// 1. Manejar el evento de clic en el botón 'Reverse'
reverseButton.addEventListener('click', () => {
    // Obtener el valor actual del campo de entrada
    const cadenaOriginal = inputField.value;

    // Invertir la cadena
    const cadenaInvertida = invertirCadena(cadenaOriginal);

    // Mostrar el resultado en el área de visualización
    resultDisplay.textContent = cadenaInvertida;

    // Mostrar el botón de copiar solo si hay un resultado
    if (cadenaInvertida.length > 0) {
        copyButton.style.display = 'block';
    } else {
        copyButton.style.display = 'none';
    }
});

// 2. Manejar el evento de clic en el botón 'Copy'
copyButton.addEventListener('click', () => {
    // Obtener el texto del resultado
    const textToCopy = resultDisplay.textContent;

    // Usar la API del Portapapeles
    if (navigator.clipboard) {
        navigator.clipboard.writeText(textToCopy).then(() => {
            // Mensaje de éxito temporal
            const originalText = copyButton.innerHTML;
            copyButton.innerHTML = 'Copied! ✅';
            setTimeout(() => {
                copyButton.innerHTML = originalText;
            }, 1500);
        }).catch(err => {
            console.error('Error al copiar: ', err);
            alert('No se pudo copiar el texto. Intenta seleccionar y copiar manualmente.');
        });
    } else {
        // Fallback para navegadores antiguos
        alert('Tu navegador no soporta la API de Portapapeles.');
    }
});