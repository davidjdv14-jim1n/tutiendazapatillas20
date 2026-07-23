/* =========================================================
   TuTiendaZapatillas20 - Scripts principales (jQuery)
   ========================================================= */

$(document).ready(function () {

  /* ---------- Animaciones al hacer scroll (AOS) ---------- */
  if (window.AOS) {
    AOS.init({ duration: 800, once: true, offset: 80 });
  }

  /* ---------- Activar Tooltips y Popovers de Bootstrap ---------- */
  $('[data-bs-toggle="tooltip"]').each(function () {
    new bootstrap.Tooltip(this);
  });

  $('[data-bs-toggle="popover"]').each(function () {
    new bootstrap.Popover(this);
  });

  /* ---------- Toast de bienvenida (solo en el inicio) ---------- */
  var toastBienvenida = document.getElementById('toastBienvenida');
  if (toastBienvenida) {
    setTimeout(function () {
      new bootstrap.Toast(toastBienvenida, { delay: 6000 }).show();
    }, 1500);
  }

  /* ---------- Navbar que cambia al hacer scroll ---------- */
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 60) {
      $('.tz-navbar').addClass('scrolled');
      $('#btnSubir').fadeIn();
    } else {
      $('.tz-navbar').removeClass('scrolled');
      $('#btnSubir').fadeOut();
    }
  });

  /* ---------- Scroll suave para los enlaces internos ---------- */
  $('a[href^="#"]').on('click', function (e) {
    var destino = $(this).attr('href');
    if (destino.length > 1 && $(destino).length) {
      e.preventDefault();
      $('html, body').animate({ scrollTop: $(destino).offset().top - 80 }, 600);
    }
  });

  /* ---------- Boton para volver arriba ---------- */
  $('#btnSubir').on('click', function () {
    $('html, body').animate({ scrollTop: 0 }, 500);
  });

  /* ---------- Contadores animados ---------- */
  function animarContadores() {
    $('.contador').each(function () {
      var $este = $(this);
      var meta = parseInt($este.data('meta'), 10);

      if ($este.data('listo')) return;

      // Verificar si el contador ya es visible en pantalla
      var posicion = $este.offset().top;
      var limite = $(window).scrollTop() + $(window).height();

      if (posicion < limite) {
        $este.data('listo', true);
        $({ valor: 0 }).animate({ valor: meta }, {
          duration: 1800,
          easing: 'swing',
          step: function () {
            $este.text(Math.floor(this.valor));
          },
          complete: function () {
            $este.text(meta + '+');
          }
        });
      }
    });
  }

  $(window).on('scroll load', animarContadores);

  /* ---------- Galeria: filtro por marca (efecto fade) ---------- */
  $('.tz-filtro').on('click', function () {
    var marca = $(this).data('filtro');

    $('.tz-filtro').removeClass('active btn-naranja').addClass('btn-outline-naranja');
    $(this).addClass('active btn-naranja').removeClass('btn-outline-naranja');

    if (marca === 'todos') {
      $('.tz-galeria-col').fadeIn(400);
    } else {
      $('.tz-galeria-col').hide();
      $('.tz-galeria-col[data-marca="' + marca + '"]').fadeIn(400);
    }
  });

  /* ---------- Galeria: lightbox con modal ---------- */
  $('.tz-galeria-item').on('click', function () {
    var imagen = $(this).find('img').attr('src');
    var texto = $(this).data('titulo');

    $('#lightboxImg').attr('src', imagen);
    $('#lightboxTitulo').text(texto);

    new bootstrap.Modal(document.getElementById('modalLightbox')).show();
  });

  /* ---------- Spinner de carga de la galeria ---------- */
  var $spinner = $('#spinnerGaleria');
  if ($spinner.length) {
    setTimeout(function () {
      $spinner.fadeOut(300, function () {
        // Se quita la clase d-none antes del fadeIn porque Bootstrap la aplica con !important
        $('#contenidoGaleria').removeClass('d-none').hide().fadeIn(400);
      });
    }, 900);
  }

  /* ---------- Formulario de contacto: validacion + barra de envio ---------- */
  var $formulario = $('#formContacto');

  if ($formulario.length) {
    $formulario.on('submit', function (e) {
      e.preventDefault();

      if (this.checkValidity()) {

        var $barra = $('#barraEnvio');
        $barra.closest('.progress').removeClass('d-none');
        $barra.css('width', '0%').text('0%');

        var avance = 0;
        var tiempo = setInterval(function () {
          avance = avance + 10;
          $barra.css('width', avance + '%').text(avance + '%');

          if (avance >= 100) {
            clearInterval(tiempo);
            $formulario[0].reset();
            $formulario.removeClass('was-validated');
            $barra.closest('.progress').addClass('d-none');
            new bootstrap.Toast(document.getElementById('toastExito')).show();
          }
        }, 150);

      } else {
        $formulario.addClass('was-validated');
      }
    });
  }

});
