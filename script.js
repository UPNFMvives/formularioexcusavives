document.addEventListener('DOMContentLoaded', () => {
  const formulario = document.getElementById('formularioExcusa');

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    // Llenar la plantilla PDF
    document.getElementById('pdf-nombre').textContent = document.getElementById('nombre').value;
    document.getElementById('pdf-registro').textContent = document.getElementById('registro').value;
    document.getElementById('pdf-carrera').textContent = document.getElementById('carrera').value;
    document.getElementById('pdf-razones').textContent = document.getElementById('razones').value;
    document.getElementById('pdf-fechas').textContent = document.getElementById('fechas').value;

    const elementoParaPDF = document.getElementById('plantilla-pdf');

    // Mostrar temporalmente
    elementoParaPDF.style.position = 'relative';
    elementoParaPDF.style.top = '0';
    elementoParaPDF.style.left = '0';
    elementoParaPDF.style.visibility = 'visible';
    elementoParaPDF.style.display = 'flex';

    const opciones = {
      margin: 0,
      filename: `Excusa_${document.getElementById('nombre').value.replace(/\s/g, '_')}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };

    html2pdf().set(opciones).from(elementoParaPDF).save().then(() => {
      // Ocultar de nuevo
      elementoParaPDF.style.position = 'absolute';
      elementoParaPDF.style.top = '-9999px';
      elementoParaPDF.style.left = '-9999px';
      elementoParaPDF.style.visibility = 'hidden';
      elementoParaPDF.style.display = 'none';
    });
  });
});
