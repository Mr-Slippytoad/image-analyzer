(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var input = $('file'), drop = $('drop'), intro = $('intro'), result = $('result');
  var img = $('preview'), toast = $('toast'), errorEl = $('error');

  var ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/bmp'];
  var EXT = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', bmp: 'image/bmp' };
  var FORMAT = { 'image/jpeg': 'JPEG', 'image/png': 'PNG', 'image/webp': 'WEBP', 'image/gif': 'GIF', 'image/bmp': 'BMP' };
  var LOC = { en: 'en-US', fr: 'fr-FR', es: 'es-ES', de: 'de-DE' };

  var T = {
    en: {
      title: 'Image Analyzer – Free Online Image Information & Color Palette Tool',
      desc: 'Upload one image and instantly see its format, size, dimensions, aspect ratio, transparency, EXIF data and dominant colors. Free, fast and private: your image never leaves your device.',
      h1: 'Everything about your image, instantly.',
      lead: 'Import one image to see its size, dimensions, format, camera data and main colors.',
      dropT: 'Drop an image here', dropS: 'JPG, PNG, WEBP, GIF or BMP · you can also paste (Ctrl/⌘ V)',
      choose: 'Choose an image', eUns: 'Unsupported file. Please choose a JPG, PNG, WEBP, GIF or BMP image.',
      eRead: 'This image could not be read. Please try another file.',
      rep: 'Replace image', rem: 'Remove', all: 'Copy all information', dl: 'Download report',
      alt: 'Preview of the imported image', hInfo: 'Image information', hTech: 'Technical details',
      hExif: 'Camera data (EXIF)', hPal: 'Color palette', hint: 'Tap a value to copy it.',
      priv: 'Your images never leave your device.', aboutH: 'About this tool',
      a1: 'Image Analyzer is a free online tool that reads an image and shows its technical and visual details: file name, format, file size, dimensions, pixel count, aspect ratio, orientation, MIME type, transparency, last modified date, resolution in DPI and camera data (EXIF) when the file actually contains them.',
      a2: 'It also extracts the dominant color and a palette of the five main colors, with the share of each and its HEX, RGB and HSL codes, ready to copy.',
      a3: 'Everything runs locally in your browser. Nothing is uploaded, no account is needed and nothing is stored. Works on iPhone, Android and desktop.',
      name: 'File name', fmt: 'Format', size: 'File size', w: 'Width', h: 'Height', dim: 'Dimensions', px: 'Total pixels',
      ratio: 'Aspect ratio', ori: 'Orientation', land: 'Landscape', port: 'Portrait', sq: 'Square',
      mime: 'MIME type', tr: 'Transparency', trY: 'Yes (transparent pixels detected)', trN: 'No transparent pixels detected',
      trJ: 'No (JPEG does not support transparency)', mod: 'Last modified', res: 'Resolution', na: 'Not available in this file',
      cam: 'Camera', lens: 'Lens', taken: 'Date taken', ap: 'Aperture', exp: 'Exposure', iso: 'ISO', foc: 'Focal length', gps: 'GPS location',
      noExif: 'No EXIF data found in this image.', gpsW: 'This photo contains GPS coordinates. Remove them before sharing it online.',
      dom: 'Dominant color', copied: 'Copied ', cfail: 'Copy not available', one: 'Only one image at a time: using the first one',
      rpt: 'IMAGE ANALYZER REPORT', dlFail: 'Could not save the file', kb: 'KB', mb: 'MB', mp: 'MP', nA: 'Not available'
    },
    fr: {
      title: 'Image Analyzer – Informations d’image et palette de couleurs en ligne, gratuit',
      desc: 'Importez une image et voyez instantanément son format, son poids, ses dimensions, son ratio, sa transparence, ses données EXIF et ses couleurs dominantes. Gratuit, rapide et privé : votre image ne quitte jamais votre appareil.',
      h1: 'Tout sur votre image, instantanément.',
      lead: 'Importez une image pour voir son poids, ses dimensions, son format, les données de l’appareil photo et ses couleurs principales.',
      dropT: 'Déposez une image ici', dropS: 'JPG, PNG, WEBP, GIF ou BMP · vous pouvez aussi coller (Ctrl/⌘ V)',
      choose: 'Choisir une image', eUns: 'Fichier non pris en charge. Choisissez une image JPG, PNG, WEBP, GIF ou BMP.',
      eRead: 'Cette image n’a pas pu être lue. Essayez un autre fichier.',
      rep: 'Remplacer l’image', rem: 'Supprimer', all: 'Copier toutes les informations', dl: 'Télécharger le rapport',
      alt: 'Aperçu de l’image importée', hInfo: 'Informations sur l’image', hTech: 'Détails techniques',
      hExif: 'Données de l’appareil (EXIF)', hPal: 'Palette de couleurs', hint: 'Touchez une valeur pour la copier.',
      priv: 'Vos images ne quittent jamais votre appareil.', aboutH: 'À propos de cet outil',
      a1: 'Image Analyzer est un outil gratuit qui lit une image et affiche ses détails techniques et visuels : nom du fichier, format, poids, dimensions, nombre de pixels, ratio, orientation, type MIME, transparence, date de modification, résolution en DPI et données de l’appareil photo (EXIF) lorsque le fichier les contient réellement.',
      a2: 'Il extrait aussi la couleur dominante et une palette des cinq couleurs principales, avec la part de chacune et ses codes HEX, RVB et TSL, prêts à copier.',
      a3: 'Tout se passe localement dans votre navigateur. Rien n’est envoyé, aucun compte n’est nécessaire et rien n’est conservé. Fonctionne sur iPhone, Android et ordinateur.',
      name: 'Nom du fichier', fmt: 'Format', size: 'Poids', w: 'Largeur', h: 'Hauteur', dim: 'Dimensions', px: 'Nombre de pixels',
      ratio: 'Ratio', ori: 'Orientation', land: 'Paysage', port: 'Portrait', sq: 'Carré',
      mime: 'Type MIME', tr: 'Transparence', trY: 'Oui (pixels transparents détectés)', trN: 'Aucun pixel transparent détecté',
      trJ: 'Non (le JPEG ne gère pas la transparence)', mod: 'Dernière modification', res: 'Résolution', na: 'Non disponible dans ce fichier',
      cam: 'Appareil', lens: 'Objectif', taken: 'Date de prise de vue', ap: 'Ouverture', exp: 'Exposition', iso: 'ISO', foc: 'Focale', gps: 'Position GPS',
      noExif: 'Aucune donnée EXIF trouvée dans cette image.', gpsW: 'Cette photo contient des coordonnées GPS. Supprimez-les avant de la partager en ligne.',
      dom: 'Couleur dominante', copied: 'Copié ', cfail: 'Copie impossible', one: 'Une seule image à la fois : la première est utilisée',
      rpt: 'RAPPORT IMAGE ANALYZER', dlFail: 'Impossible d’enregistrer le fichier', kb: 'Ko', mb: 'Mo', mp: 'Mpx', nA: 'Non disponible'
    },
    es: {
      title: 'Image Analyzer – Información de imagen y paleta de colores en línea, gratis',
      desc: 'Sube una imagen y mira al instante su formato, tamaño, dimensiones, proporción, transparencia, datos EXIF y colores dominantes. Gratis, rápido y privado: tu imagen nunca sale de tu dispositivo.',
      h1: 'Todo sobre tu imagen, al instante.',
      lead: 'Importa una imagen para ver su tamaño, dimensiones, formato, datos de la cámara y colores principales.',
      dropT: 'Suelta una imagen aquí', dropS: 'JPG, PNG, WEBP, GIF o BMP · también puedes pegar (Ctrl/⌘ V)',
      choose: 'Elegir una imagen', eUns: 'Archivo no compatible. Elige una imagen JPG, PNG, WEBP, GIF o BMP.',
      eRead: 'No se pudo leer esta imagen. Prueba con otro archivo.',
      rep: 'Reemplazar imagen', rem: 'Quitar', all: 'Copiar toda la información', dl: 'Descargar informe',
      alt: 'Vista previa de la imagen importada', hInfo: 'Información de la imagen', hTech: 'Detalles técnicos',
      hExif: 'Datos de la cámara (EXIF)', hPal: 'Paleta de colores', hint: 'Toca un valor para copiarlo.',
      priv: 'Tus imágenes nunca salen de tu dispositivo.', aboutH: 'Acerca de esta herramienta',
      a1: 'Image Analyzer es una herramienta gratuita que lee una imagen y muestra sus detalles técnicos y visuales: nombre del archivo, formato, tamaño, dimensiones, número de píxeles, proporción, orientación, tipo MIME, transparencia, fecha de modificación, resolución en DPI y datos de la cámara (EXIF) cuando el archivo realmente los contiene.',
      a2: 'También extrae el color dominante y una paleta de los cinco colores principales, con el porcentaje de cada uno y sus códigos HEX, RGB y HSL, listos para copiar.',
      a3: 'Todo se ejecuta localmente en tu navegador. No se sube nada, no hace falta cuenta y no se guarda nada. Funciona en iPhone, Android y ordenador.',
      name: 'Nombre del archivo', fmt: 'Formato', size: 'Tamaño', w: 'Ancho', h: 'Alto', dim: 'Dimensiones', px: 'Total de píxeles',
      ratio: 'Proporción', ori: 'Orientación', land: 'Horizontal', port: 'Vertical', sq: 'Cuadrada',
      mime: 'Tipo MIME', tr: 'Transparencia', trY: 'Sí (se detectaron píxeles transparentes)', trN: 'No se detectaron píxeles transparentes',
      trJ: 'No (JPEG no admite transparencia)', mod: 'Última modificación', res: 'Resolución', na: 'No disponible en este archivo',
      cam: 'Cámara', lens: 'Objetivo', taken: 'Fecha de captura', ap: 'Apertura', exp: 'Exposición', iso: 'ISO', foc: 'Distancia focal', gps: 'Ubicación GPS',
      noExif: 'No se encontraron datos EXIF en esta imagen.', gpsW: 'Esta foto contiene coordenadas GPS. Elimínalas antes de compartirla en línea.',
      dom: 'Color dominante', copied: 'Copiado ', cfail: 'No se pudo copiar', one: 'Solo una imagen a la vez: se usa la primera',
      rpt: 'INFORME DE IMAGE ANALYZER', dlFail: 'No se pudo guardar el archivo', kb: 'KB', mb: 'MB', mp: 'MP', nA: 'No disponible'
    },
    de: {
      title: 'Image Analyzer – Bildinformationen und Farbpalette online, kostenlos',
      desc: 'Lade ein Bild hoch und sieh sofort Format, Größe, Abmessungen, Seitenverhältnis, Transparenz, EXIF-Daten und dominante Farben. Kostenlos, schnell und privat: Dein Bild verlässt nie dein Gerät.',
      h1: 'Alles über dein Bild, sofort.',
      lead: 'Importiere ein Bild und sieh Größe, Abmessungen, Format, Kameradaten und Hauptfarben.',
      dropT: 'Bild hier ablegen', dropS: 'JPG, PNG, WEBP, GIF oder BMP · Einfügen geht auch (Strg/⌘ V)',
      choose: 'Bild auswählen', eUns: 'Dateityp nicht unterstützt. Wähle ein JPG-, PNG-, WEBP-, GIF- oder BMP-Bild.',
      eRead: 'Dieses Bild konnte nicht gelesen werden. Versuche eine andere Datei.',
      rep: 'Bild ersetzen', rem: 'Entfernen', all: 'Alle Informationen kopieren', dl: 'Bericht herunterladen',
      alt: 'Vorschau des importierten Bildes', hInfo: 'Bildinformationen', hTech: 'Technische Details',
      hExif: 'Kameradaten (EXIF)', hPal: 'Farbpalette', hint: 'Tippe auf einen Wert, um ihn zu kopieren.',
      priv: 'Deine Bilder verlassen nie dein Gerät.', aboutH: 'Über dieses Tool',
      a1: 'Image Analyzer ist ein kostenloses Online-Tool, das ein Bild liest und seine technischen und visuellen Details anzeigt: Dateiname, Format, Dateigröße, Abmessungen, Pixelanzahl, Seitenverhältnis, Ausrichtung, MIME-Typ, Transparenz, Änderungsdatum, Auflösung in DPI und Kameradaten (EXIF), sofern die Datei sie wirklich enthält.',
      a2: 'Es ermittelt außerdem die dominante Farbe und eine Palette der fünf Hauptfarben mit ihrem Anteil sowie HEX-, RGB- und HSL-Codes zum Kopieren.',
      a3: 'Alles läuft lokal in deinem Browser. Es wird nichts hochgeladen, kein Konto ist nötig und nichts wird gespeichert. Funktioniert auf iPhone, Android und Desktop.',
      name: 'Dateiname', fmt: 'Format', size: 'Dateigröße', w: 'Breite', h: 'Höhe', dim: 'Abmessungen', px: 'Pixel gesamt',
      ratio: 'Seitenverhältnis', ori: 'Ausrichtung', land: 'Querformat', port: 'Hochformat', sq: 'Quadratisch',
      mime: 'MIME-Typ', tr: 'Transparenz', trY: 'Ja (transparente Pixel erkannt)', trN: 'Keine transparenten Pixel erkannt',
      trJ: 'Nein (JPEG unterstützt keine Transparenz)', mod: 'Zuletzt geändert', res: 'Auflösung', na: 'In dieser Datei nicht verfügbar',
      cam: 'Kamera', lens: 'Objektiv', taken: 'Aufnahmedatum', ap: 'Blende', exp: 'Belichtungszeit', iso: 'ISO', foc: 'Brennweite', gps: 'GPS-Standort',
      noExif: 'In diesem Bild wurden keine EXIF-Daten gefunden.', gpsW: 'Dieses Foto enthält GPS-Koordinaten. Entferne sie, bevor du es online teilst.',
      dom: 'Dominante Farbe', copied: 'Kopiert ', cfail: 'Kopieren nicht möglich', one: 'Nur ein Bild gleichzeitig: das erste wird verwendet',
      rpt: 'IMAGE-ANALYZER-BERICHT', dlFail: 'Datei konnte nicht gespeichert werden', kb: 'KB', mb: 'MB', mp: 'MP', nA: 'Nicht verfügbar'
    }
  };

  var lang = 'en', st = null, errKey = '', report = '', toastTimer = null, token = 0, dlApi = null;
  var nav = ((navigator.language || 'en') + '').slice(0, 2);
  if (T[nav]) lang = nav;
  try { var saved = localStorage.getItem('ia-lang'); if (T[saved]) lang = saved; } catch (e) {}

  function t(k) { return T[lang][k]; }
  function num(n, o) { return n.toLocaleString(LOC[lang], o); }

  /* ---------- helpers ---------- */
  function notify(msg) {
    toast.textContent = msg; toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 1800);
  }
  function copyText(text, msg) {
    function fb() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      notify(ok ? msg : t('cfail'));
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { notify(msg); }, fb);
    } else { fb(); }
  }
  function mimeOf(f) {
    if (ALLOWED.indexOf(f.type) !== -1) return f.type;
    return EXT[(f.name.split('.').pop() || '').toLowerCase()] || null;
  }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function ratio(w, h) {
    var g = gcd(w, h), a = w / g, b = h / g;
    var dec = num(w / h, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return (a <= 32 && b <= 32) ? a + ':' + b + ' (' + dec + ')' : dec + ':1';
  }
  function fmtSize(bytes) {
    return num(bytes / 1024, { maximumFractionDigits: 1 }) + ' ' + t('kb') + ' / ' +
           num(bytes / 1048576, { maximumFractionDigits: 2 }) + ' ' + t('mb');
  }
  function hex(c) { return '#' + c.map(function (v) { return v.toString(16).padStart(2, '0'); }).join('').toUpperCase(); }
  function rgb(c) { return 'rgb(' + c[0] + ', ' + c[1] + ', ' + c[2] + ')'; }
  function hsl(c) {
    var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    var l = (mx + mn) / 2, d = mx - mn, h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
      h *= 60; if (h < 0) h += 360;
    }
    return 'hsl(' + Math.round(h) + ', ' + Math.round(s * 100) + '%, ' + Math.round(l * 100) + '%)';
  }

  /* ---------- EXIF ---------- */
  function parseExif(buf, b) {
    var o = 2;
    while (o + 10 < b.length && b[o] === 0xFF) {
      var m = b[o + 1], len = (b[o + 2] << 8) | b[o + 3];
      if (m === 0xE1 && b[o + 4] === 0x45 && b[o + 5] === 0x78 && b[o + 6] === 0x69 && b[o + 7] === 0x66) return tiff(new DataView(buf), o + 10);
      if (m === 0xDA) break;
      o += 2 + len;
    }
    return null;
  }
  function tiff(dv, s) {
    var le = dv.getUint16(s) === 0x4949;
    var u16 = function (p) { return dv.getUint16(p, le); }, u32 = function (p) { return dv.getUint32(p, le); };
    var SZ = [0, 1, 1, 2, 4, 8, 1, 1, 2, 4, 8, 4, 8];
    function val(type, cnt, p) {
      var i, r = [];
      if (type === 2) {
        var x = '';
        for (i = 0; i < cnt - 1; i++) { var c = dv.getUint8(p + i); if (!c) break; x += String.fromCharCode(c); }
        return x.trim();
      }
      for (i = 0; i < Math.min(cnt, 3); i++) {
        if (type === 3) r.push(u16(p + i * 2));
        else if (type === 4) r.push(u32(p + i * 4));
        else if (type === 5) { var d = u32(p + i * 8 + 4); r.push(d ? u32(p + i * 8) / d : 0); }
        else if (type === 1) r.push(dv.getUint8(p + i));
      }
      return r;
    }
    function ifd(off) {
      var out = {}, p = s + off, i;
      if (p + 2 > dv.byteLength) return out;
      var n = u16(p); p += 2;
      for (i = 0; i < n; i++, p += 12) {
        if (p + 12 > dv.byteLength) break;
        var tag = u16(p), type = u16(p + 2), cnt = u32(p + 4), size = (SZ[type] || 1) * cnt;
        var vp = size > 4 ? s + u32(p + 8) : p + 8;
        if (vp + size > dv.byteLength) continue;
        out[tag] = val(type, cnt, vp);
      }
      return out;
    }
    var main = ifd(u32(s + 4));
    var ex = main[0x8769] ? ifd(main[0x8769][0]) : {};
    var gp = main[0x8825] ? ifd(main[0x8825][0]) : {};
    var r = {};
    var make = main[0x010F] || '', model = main[0x0110] || '';
    if (model || make) r.cam = (model.toLowerCase().indexOf(make.toLowerCase()) === 0 || !make) ? model : make + ' ' + model;
    if (ex[0xA434]) r.lens = ex[0xA434];
    if (ex[0x9003]) r.date = ex[0x9003];
    if (ex[0x829D] && ex[0x829D][0]) r.ap = ex[0x829D][0];
    if (ex[0x829A] && ex[0x829A][0]) r.exp = ex[0x829A][0];
    if (ex[0x8827] && ex[0x8827][0]) r.iso = ex[0x8827][0];
    if (ex[0x920A] && ex[0x920A][0]) r.foc = ex[0x920A][0];
    if (main[0x011A] && main[0x011A][0]) {
      var unit = main[0x0128] ? main[0x0128][0] : 2;
      if (unit === 2) r.dpi = Math.round(main[0x011A][0]);
      else if (unit === 3) r.dpi = Math.round(main[0x011A][0] * 2.54);
    }
    function dms(a, ref) {
      if (!a || a.length < 3) return null;
      var v = a[0] + a[1] / 60 + a[2] / 3600;
      return (ref === 'S' || ref === 'W') ? -v : v;
    }
    var la = dms(gp[2], gp[1]), lo = dms(gp[4], gp[3]);
    if (la !== null && lo !== null && !isNaN(la) && !isNaN(lo)) r.gps = la.toFixed(5) + ', ' + lo.toFixed(5);
    return r;
  }

  /* ---------- metadata (DPI + EXIF), only what is really in the file ---------- */
  function readMeta(file, mime) {
    return file.slice(0, 262144).arrayBuffer().then(function (buf) {
      var r = { dpi: null, exif: null }, b = new Uint8Array(buf), dv = new DataView(buf), o;
      if (mime === 'image/jpeg' && b[0] === 0xFF && b[1] === 0xD8) {
        try { r.exif = parseExif(buf, b); } catch (e) {}
        o = 2;
        while (o + 16 < b.length && b[o] === 0xFF) {
          var mk = b[o + 1], len = (b[o + 2] << 8) | b[o + 3];
          if (mk === 0xE0 && b[o + 4] === 0x4A && b[o + 5] === 0x46 && b[o + 6] === 0x49 && b[o + 7] === 0x46) {
            var u = b[o + 11], xd = (b[o + 12] << 8) | b[o + 13];
            if (xd > 0 && u === 1) r.dpi = xd; else if (xd > 0 && u === 2) r.dpi = Math.round(xd * 2.54);
            break;
          }
          if (mk === 0xDA) break;
          o += 2 + len;
        }
        if (!r.dpi && r.exif && r.exif.dpi) r.dpi = r.exif.dpi;
      } else if (mime === 'image/png') {
        o = 8;
        while (o + 12 <= b.length) {
          var l = dv.getUint32(o), ty = String.fromCharCode(b[o + 4], b[o + 5], b[o + 6], b[o + 7]);
          if (ty === 'pHYs') { var ppm = dv.getUint32(o + 8); if (b[o + 16] === 1 && ppm > 0) r.dpi = Math.round(ppm * 0.0254); break; }
          if (ty === 'IDAT' || ty === 'IEND') break;
          o += 12 + l;
        }
      }
      return r;
    }).catch(function () { return { dpi: null, exif: null }; });
  }

  /* ---------- colors ---------- */
  function dist(a, b) { var r = a[0] - b[0], g = a[1] - b[1], q = a[2] - b[2]; return Math.sqrt(r * r + g * g + q * q); }
  function extract(d) {
    var bins = {}, tr = false, i, k, p, total = 0;
    for (i = 0; i < d.length; i += 4) {
      if (d[i + 3] < 255) tr = true;
      if (d[i + 3] < 128) continue;
      k = ((d[i] >> 4) << 8) | ((d[i + 1] >> 4) << 4) | (d[i + 2] >> 4);
      p = bins[k] || (bins[k] = [0, 0, 0, 0]);
      p[0] += d[i]; p[1] += d[i + 1]; p[2] += d[i + 2]; p[3]++; total++;
    }
    var list = Object.keys(bins).map(function (key) {
      var q = bins[key];
      return { n: q[3], c: [Math.round(q[0] / q[3]), Math.round(q[1] / q[3]), Math.round(q[2] / q[3])] };
    }).sort(function (a, b) { return b.n - a.n; });
    var out = [];
    for (i = 0; i < list.length && out.length < 5; i++) {
      var c = list[i].c;
      if (out.every(function (o) { return dist(o, c) >= 45; })) out.push(c);
    }
    var cnt = out.map(function () { return 0; });
    list.forEach(function (it) {
      var best = 0, bd = 1e9;
      out.forEach(function (o, j) { var dd = dist(o, it.c); if (dd < bd) { bd = dd; best = j; } });
      cnt[best] += it.n;
    });
    return { transparent: tr, palette: out.map(function (c, j) { return { c: c, pct: total ? Math.round(cnt[j] / total * 100) : 0 }; }) };
  }

  /* ---------- rendering ---------- */
  function rows(el, items) {
    el.textContent = '';
    items.forEach(function (it) {
      var d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = it[0]; dd.textContent = it[1];
      d.appendChild(dt); d.appendChild(dd); el.appendChild(d);
    });
  }
  function chip(color) { var s = document.createElement('span'); s.className = 'chip'; s.style.background = color; return s; }
  function cp(text, cls) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'cp ' + (cls || ''); b.textContent = text;
    b.onclick = function () { copyText(text, t('copied') + text); };
    return b;
  }

  function render() {
    if (!st) return;
    var w = st.w, h = st.h, ex = st.exif || {};
    var trText = st.mime === 'image/jpeg' ? t('trJ') : (st.colors.transparent ? t('trY') : t('trN'));
    var info = [
      [t('name'), st.name], [t('fmt'), FORMAT[st.mime]], [t('size'), fmtSize(st.size)],
      [t('w'), num(w) + ' px'], [t('h'), num(h) + ' px'], [t('dim'), w + ' × ' + h + ' px'],
      [t('px'), num(w * h) + ' (' + num(w * h / 1e6, { maximumFractionDigits: 2, minimumFractionDigits: 2 }) + ' ' + t('mp') + ')'],
      [t('ratio'), ratio(w, h)], [t('ori'), w > h ? t('land') : (h > w ? t('port') : t('sq'))]
    ];
    var tech = [
      [t('mime'), st.mime], [t('tr'), trText],
      [t('mod'), st.mod ? new Date(st.mod).toLocaleString(LOC[lang]) : t('nA')],
      [t('res'), st.dpi ? st.dpi + ' DPI' : t('na')]
    ];
    var exr = [];
    if (ex.cam) exr.push([t('cam'), ex.cam]);
    if (ex.lens) exr.push([t('lens'), ex.lens]);
    if (ex.date) {
      var m = ex.date.match(/^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2})/);
      exr.push([t('taken'), m ? new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]).toLocaleString(LOC[lang], { dateStyle: 'medium', timeStyle: 'short' }) : ex.date]);
    }
    if (ex.ap) exr.push([t('ap'), 'f/' + num(ex.ap, { maximumFractionDigits: 1 })]);
    if (ex.exp) exr.push([t('exp'), (ex.exp < 1 ? '1/' + Math.round(1 / ex.exp) : num(ex.exp, { maximumFractionDigits: 1 })) + ' s']);
    if (ex.iso) exr.push([t('iso'), String(ex.iso)]);
    if (ex.foc) exr.push([t('foc'), num(ex.foc, { maximumFractionDigits: 1 }) + ' mm']);
    if (ex.gps) exr.push([t('gps'), ex.gps]);
    rows($('info'), info); rows($('tech'), tech); rows($('exif'), exr);
    $('exifNone').textContent = exr.length ? '' : t('noExif');
    $('gpsNote').hidden = !ex.gps; $('gpsNote').textContent = ex.gps ? t('gpsW') : '';

    var pal = st.colors.palette, dom = $('dominant');
    dom.textContent = '';
    if (pal.length) {
      var c0 = pal[0].c, tx = document.createElement('span');
      var sm = document.createElement('small'), sg = document.createElement('strong');
      sm.textContent = t('dom'); sg.textContent = hex(c0) + '  ·  ' + rgb(c0);
      tx.appendChild(sm); tx.appendChild(sg);
      dom.appendChild(chip(hex(c0))); dom.appendChild(tx);
      dom.onclick = function () { copyText(hex(c0), t('copied') + hex(c0)); };
      dom.hidden = false;
    } else { dom.hidden = true; }
    var ul = $('palette'); ul.textContent = '';
    pal.forEach(function (p) {
      var li = document.createElement('li'), pc = document.createElement('div');
      li.className = 'card'; pc.className = 'pct'; pc.textContent = p.pct + '%';
      li.appendChild(chip(hex(p.c))); li.appendChild(pc);
      li.appendChild(cp(hex(p.c), 'hx')); li.appendChild(cp(rgb(p.c))); li.appendChild(cp(hsl(p.c)));
      ul.appendChild(li);
    });

    var L = [t('rpt'), '', t('hInfo')];
    info.forEach(function (r) { L.push(r[0] + ': ' + r[1]); });
    L.push('', t('hTech'));
    tech.forEach(function (r) { L.push(r[0] + ': ' + r[1]); });
    L.push('', t('hExif'));
    if (exr.length) exr.forEach(function (r) { L.push(r[0] + ': ' + r[1]); }); else L.push(t('noExif'));
    L.push('', t('hPal'));
    if (pal.length) pal.forEach(function (p, i) { L.push((i + 1) + '. ' + hex(p.c) + ' · ' + rgb(p.c) + ' · ' + hsl(p.c) + ' · ' + p.pct + '%'); });
    else L.push(t('nA'));
    report = L.join('\n');

    $('download').hidden = !dlApi;
    drop.hidden = true; intro.hidden = true; result.hidden = false;
  }

  function applyStatic() {
    document.documentElement.lang = lang;
    document.title = t('title');
    document.querySelector('meta[name="description"]').setAttribute('content', t('desc'));
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) els[i].textContent = t(els[i].getAttribute('data-i18n'));
    img.alt = t('alt');
    $('lang').value = lang;
    errorEl.textContent = errKey ? t(errKey) : '';
  }

  /* ---------- flow ---------- */
  function setError(k) { errKey = k; errorEl.textContent = k ? t(k) : ''; }
  function reset() {
    token++; st = null; report = '';
    img.onload = img.onerror = null; img.removeAttribute('src');
    ['info', 'tech', 'exif', 'palette', 'dominant'].forEach(function (id) { $(id).textContent = ''; });
    result.hidden = true; drop.hidden = false; intro.hidden = false; setError('');
  }
  function handle(file) {
    if (!file) return;
    var mime = mimeOf(file);
    if (!mime) { setError('eUns'); return; }
    reset();
    var my = token;
    function fail() { if (my !== token) return; reset(); setError('eRead'); }
    img.onerror = fail;
    img.onload = function () {
      if (my !== token) return;
      var w = img.naturalWidth, h = img.naturalHeight, colors = { palette: [], transparent: false };
      try {
        var sc = Math.min(1, 200 / Math.max(w, h));
        var cw = Math.max(1, Math.round(w * sc)), ch = Math.max(1, Math.round(h * sc));
        var cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
        var ctx = cv.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, cw, ch);
        colors = extract(ctx.getImageData(0, 0, cw, ch).data);
      } catch (e) {}
      readMeta(file, mime).then(function (m) {
        if (my !== token) return;
        st = { name: file.name, size: file.size, mod: file.lastModified, mime: mime, w: w, h: h, dpi: m.dpi, exif: m.exif, colors: colors };
        render(); window.scrollTo(0, 0);
      });
    };
    var fr = new FileReader();
    fr.onload = function () { if (my === token) img.src = fr.result; };
    fr.onerror = fail;
    fr.readAsDataURL(file);
  }

  /* ---------- events ---------- */
  $('choose').onclick = $('replace').onclick = function () { input.click(); };
  $('remove').onclick = reset;
  $('copyAll').onclick = function () { if (report) copyText(report, t('copied') + '✓'); };
  $('download').onclick = function () {
    if (!dlApi || !report) return;
    dlApi.save({ filename: 'image-analyzer-report.txt', data: report }).catch(function (e) {
      if (!e || e.code !== 'declined') notify(t('dlFail'));
    });
  };
  $('lang').onchange = function () {
    lang = this.value;
    try { localStorage.setItem('ia-lang', lang); } catch (e) {}
    applyStatic(); render();
  };
  input.onchange = function () { var f = input.files && input.files[0]; input.value = ''; handle(f); };

  ['dragenter', 'dragover'].forEach(function (ev) {
    document.addEventListener(ev, function (e) { e.preventDefault(); if (!drop.hidden) drop.classList.add('over'); });
  });
  document.addEventListener('dragleave', function (e) { e.preventDefault(); drop.classList.remove('over'); });
  document.addEventListener('drop', function (e) {
    e.preventDefault(); drop.classList.remove('over');
    var fs = e.dataTransfer && e.dataTransfer.files;
    if (!fs || !fs.length) return;
    if (fs.length > 1) notify(t('one'));
    handle(fs[0]);
  });
  document.addEventListener('paste', function (e) {
    var fs = e.clipboardData && e.clipboardData.files;
    if (fs && fs.length && /^image\//.test(fs[0].type)) { e.preventDefault(); handle(fs[0]); }
  });

  dlApi = {
    save: function (o) {
      return new Promise(function (resolve) {
        var url = URL.createObjectURL(new Blob([o.data], { type: 'text/plain;charset=utf-8' }));
        var a = document.createElement('a');
        a.href = url; a.download = o.filename;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(url); resolve(); }, 1000);
      });
    }
  };
  applyStatic();
})();
