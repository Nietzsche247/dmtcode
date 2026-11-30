// Static, git-versioned dictionary for INDEX-page chrome (title + meta
// description). Detail pages are translated through content_translations,
// which is keyed (table_name, record_id, field) and therefore cannot hold
// copy for pages that have no record. This module fills that gap.
//
// Rules held here deliberately:
// - The " | DMT Code" suffix is identical in every locale.
// - "DMT Code", "N,N-DMT", "650 nm", "CC-BY-4.0", "DOI", "Crossref" are never
//   translated.
// - Epistemic statements stay flat statements, never hedges.
// - Any miss on locale or key falls back to English, never to an empty string.

export type Loc = "en" | "es" | "de";

export type UiCopy = { title: string; description: string };

export const UI_STRINGS: Record<string, Record<Loc, UiCopy>> = {
  "observation-pack-paper": {"en": {"title": "Paper sheets for next time", "description": "Print the Observation Pack before the laser goes on. It is the same questions on paper, sized for a dark room and an unsteady hand."}, "es": {"title": "Hojas en papel para la próxima vez", "description": "Imprima el Observation Pack antes de encender el láser. Son las mismas preguntas en papel, con un formato pensado para una habitación oscura y una mano temblorosa."}, "de": {"title": "Papierbögen für das nächste Mal", "description": "Drucken Sie das Observation Pack aus, bevor der Laser eingeschaltet wird. Es enthält dieselben Fragen auf Papier, ausgelegt für einen dunklen Raum und eine unruhige Hand."}},
  "observation-pack-download": {"en": {"title": "Download the Observation Pack (PDF, free)", "description": ""}, "es": {"title": "Descargar el Observation Pack (PDF, gratis)", "description": ""}, "de": {"title": "Observation Pack herunterladen (PDF, kostenlos)", "description": ""}},
  "observation-pack-entry": {"en": {"title": "Observation Pack v1.0 (23 October 2026)", "description": "Six printable pages: setup, during, right after, details, sitter card, morning sheet. Free, CC BY 4.0."}, "es": {"title": "Observation Pack v1.0 (23 de octubre de 2026)", "description": "Seis páginas imprimibles: preparación, durante, justo después, detalles, tarjeta para acompañante, hoja de la mañana. Gratis, CC BY 4.0."}, "de": {"title": "Observation Pack v1.0 (23. Oktober 2026)", "description": "Sechs druckbare Seiten: Vorbereitung, währenddessen, direkt danach, Details, Begleitkarte, Morgenbogen. Kostenlos, CC BY 4.0."}},
  "observation-pack-kits": {"en": {"title": "Kit-specific versions:", "description": ""}, "es": {"title": "Versiones específicas para cada kit:", "description": ""}, "de": {"title": "Kit-spezifische Versionen:", "description": ""}},
  "record-draw": {"en": {"title": "Draw what you saw", "description": ""}, "es": {"title": "Dibuje lo que vio", "description": ""}, "de": {"title": "Zeichnen Sie, was Sie gesehen haben", "description": ""}},
  "record-questions": {"en": {"title": "Your observation", "description": ""}, "es": {"title": "Su observación", "description": ""}, "de": {"title": "Ihre Beobachtung", "description": ""}},
  "record-canvas": {"en": {"title": "Drawing", "description": ""}, "es": {"title": "Dibujo", "description": ""}, "de": {"title": "Zeichnung", "description": ""}},
  "record-next": {"en": {"title": "Next", "description": ""}, "es": {"title": "Siguiente", "description": ""}, "de": {"title": "Weiter", "description": ""}},
  "record-nothing": {"en": {"title": "I saw nothing", "description": ""}, "es": {"title": "No vi nada", "description": ""}, "de": {"title": "Ich habe nichts gesehen", "description": ""}},
  "record-nullHelp": {"en": {"title": "No drawing is required for a null report.", "description": ""}, "es": {"title": "No se requiere un dibujo para un informe nulo.", "description": ""}, "de": {"title": "Für einen Nullbericht ist keine Zeichnung erforderlich.", "description": ""}},
  "record-drawInstead": {"en": {"title": "Draw instead", "description": ""}, "es": {"title": "Dibujar en su lugar", "description": ""}, "de": {"title": "Stattdessen zeichnen", "description": ""}},
  "record-fullForm": {"en": {"title": "Use the full form instead", "description": ""}, "es": {"title": "Usar el formulario completo", "description": ""}, "de": {"title": "Stattdessen das vollständige Formular verwenden", "description": ""}},
  "record-substance": {"en": {"title": "Did you take a substance for this observation?", "description": ""}, "es": {"title": "¿Tomó alguna sustancia para esta observación?", "description": ""}, "de": {"title": "Haben Sie für diese Beobachtung eine Substanz eingenommen?", "description": ""}},
  "record-yes": {"en": {"title": "Yes", "description": ""}, "es": {"title": "Sí", "description": ""}, "de": {"title": "Ja", "description": ""}},
  "record-no": {"en": {"title": "No", "description": ""}, "es": {"title": "No", "description": ""}, "de": {"title": "Nein", "description": ""}},
  "record-exposureSeen": {"en": {"title": "You have looked at this registry before, correct?", "description": ""}, "es": {"title": "Ya ha consultado este registro, ¿correcto?", "description": ""}, "de": {"title": "Sie haben dieses Register schon angesehen, richtig?", "description": ""}},
  "record-exposure": {"en": {"title": "Have you looked at this registry before?", "description": ""}, "es": {"title": "¿Ha consultado este registro antes?", "description": ""}, "de": {"title": "Haben Sie dieses Register schon angesehen?", "description": ""}},
  "record-methodSummary": {"en": {"title": "650 nm laser, change", "description": ""}, "es": {"title": "Láser de 650 nm, cambiar", "description": ""}, "de": {"title": "650 nm Laser, ändern", "description": ""}},
  "record-change": {"en": {"title": "change", "description": ""}, "es": {"title": "cambiar", "description": ""}, "de": {"title": "ändern", "description": ""}},
  "record-method": {"en": {"title": "Observation method", "description": ""}, "es": {"title": "Método de observación", "description": ""}, "de": {"title": "Beobachtungsmethode", "description": ""}},
  "record-650nm_laser": {"en": {"title": "650 nm laser", "description": ""}, "es": {"title": "Láser de 650 nm", "description": ""}, "de": {"title": "650 nm Laser", "description": ""}},
  "record-closed_eyes": {"en": {"title": "Closed eyes", "description": ""}, "es": {"title": "Ojos cerrados", "description": ""}, "de": {"title": "Geschlossene Augen", "description": ""}},
  "record-other": {"en": {"title": "Other", "description": ""}, "es": {"title": "Otro", "description": ""}, "de": {"title": "Andere", "description": ""}},
  "record-wavelength": {"en": {"title": "Wavelength", "description": ""}, "es": {"title": "Longitud de onda", "description": ""}, "de": {"title": "Wellenlänge", "description": ""}},
  "record-wavelength_650": {"en": {"title": "Red, 650 nm", "description": ""}, "es": {"title": "Rojo, 650 nm", "description": ""}, "de": {"title": "Rot, 650 nm", "description": ""}},
  "record-wavelength_red_other": {"en": {"title": "Red, other wavelength", "description": ""}, "es": {"title": "Rojo, otra longitud de onda", "description": ""}, "de": {"title": "Rot, andere Wellenlänge", "description": ""}},
  "record-wavelength_blue": {"en": {"title": "Blue", "description": ""}, "es": {"title": "Azul", "description": ""}, "de": {"title": "Blau", "description": ""}},
  "record-wavelength_green": {"en": {"title": "Green", "description": ""}, "es": {"title": "Verde", "description": ""}, "de": {"title": "Grün", "description": ""}},
  "record-wavelength_white": {"en": {"title": "White light", "description": ""}, "es": {"title": "Luz blanca", "description": ""}, "de": {"title": "Weißes Licht", "description": ""}},
  "record-wavelength_other": {"en": {"title": "Other wavelength", "description": ""}, "es": {"title": "Otra longitud de onda", "description": ""}, "de": {"title": "Andere Wellenlänge", "description": ""}},
  "record-otherWavelength": {"en": {"title": "Wavelength in nm, if known", "description": ""}, "es": {"title": "Longitud de onda en nm, si la conoce", "description": ""}, "de": {"title": "Wellenlänge in nm, falls bekannt", "description": ""}},
  "record-methodDetail": {"en": {"title": "Method details", "description": ""}, "es": {"title": "Detalles del método", "description": ""}, "de": {"title": "Angaben zur Methode", "description": ""}},
  "record-seal": {"en": {"title": "Seal my record", "description": ""}, "es": {"title": "Sellar mi registro", "description": ""}, "de": {"title": "Meinen Eintrag versiegeln", "description": ""}},
  "record-account": {"en": {"title": "Sign in to seal your record", "description": ""}, "es": {"title": "Inicie sesión para sellar su registro", "description": ""}, "de": {"title": "Anmelden, um Ihren Eintrag zu versiegeln", "description": ""}},
  "record-accountBody": {"en": {"title": "Your drawing is saved on this device. Sign in or create an account to seal it to your name.", "description": ""}, "es": {"title": "Su dibujo está guardado en este dispositivo. Inicie sesión o cree una cuenta para sellarlo a su nombre.", "description": ""}, "de": {"title": "Ihre Zeichnung ist auf diesem Gerät gespeichert. Melden Sie sich an oder erstellen Sie ein Konto, um sie Ihrem Namen zuzuordnen und zu versiegeln.", "description": ""}},
  "record-createAccount": {"en": {"title": "Create an account", "description": ""}, "es": {"title": "Crear una cuenta", "description": ""}, "de": {"title": "Konto erstellen", "description": ""}},
  "record-signIn": {"en": {"title": "I already have one", "description": ""}, "es": {"title": "Ya tengo una cuenta", "description": ""}, "de": {"title": "Ich habe bereits ein Konto", "description": ""}},
  "record-sealing": {"en": {"title": "Sealing your record", "description": ""}, "es": {"title": "Sellando su registro", "description": ""}, "de": {"title": "Ihr Eintrag wird versiegelt", "description": ""}},
  "record-sealed": {"en": {"title": "Your record is sealed", "description": ""}, "es": {"title": "Su registro está sellado", "description": ""}, "de": {"title": "Ihr Eintrag ist versiegelt", "description": ""}},
  "record-hash": {"en": {"title": "Original record hash", "description": ""}, "es": {"title": "Huella del registro original", "description": ""}, "de": {"title": "Hash des ursprünglichen Eintrags", "description": ""}},
  "record-sealError": {"en": {"title": "Your record could not be sealed. Your draft is still saved. Try again.", "description": ""}, "es": {"title": "No se pudo sellar su registro. Su borrador sigue guardado. Inténtelo de nuevo.", "description": ""}, "de": {"title": "Ihr Eintrag konnte nicht versiegelt werden. Ihr Entwurf ist weiterhin gespeichert. Versuchen Sie es erneut.", "description": ""}},
  "record-storageError": {"en": {"title": "This browser cannot save your draft. Keep this page open until you seal it.", "description": ""}, "es": {"title": "Este navegador no puede guardar su borrador. Mantenga esta página abierta hasta sellarlo.", "description": ""}, "de": {"title": "Dieser Browser kann Ihren Entwurf nicht speichern. Lassen Sie diese Seite bis zur Versiegelung geöffnet.", "description": ""}},
  "record-retry": {"en": {"title": "Try again", "description": ""}, "es": {"title": "Reintentar", "description": ""}, "de": {"title": "Erneut versuchen", "description": ""}},
  "record-addDetail": {"en": {"title": "Add detail", "description": ""}, "es": {"title": "Añadir detalles", "description": ""}, "de": {"title": "Details hinzufügen", "description": ""}},
  "record-detailsNote": {"en": {"title": "Details are dated additions. Your original drawing, answers and seal remain unchanged.", "description": ""}, "es": {"title": "Los detalles son adiciones fechadas. Su dibujo, respuestas y sello originales no cambian.", "description": ""}, "de": {"title": "Details sind datierte Ergänzungen. Ihre ursprüngliche Zeichnung, Antworten und Versiegelung bleiben unverändert.", "description": ""}},
  "record-movement": {"en": {"title": "Movement", "description": ""}, "es": {"title": "Movimiento", "description": ""}, "de": {"title": "Bewegung", "description": ""}},
  "record-size": {"en": {"title": "Size impression", "description": ""}, "es": {"title": "Impresión de tamaño", "description": ""}, "de": {"title": "Größeneindruck", "description": ""}},
  "record-surface": {"en": {"title": "Surface", "description": ""}, "es": {"title": "Superficie", "description": ""}, "de": {"title": "Oberfläche", "description": ""}},
  "record-location": {"en": {"title": "Location", "description": ""}, "es": {"title": "Lugar", "description": ""}, "de": {"title": "Ort", "description": ""}},
  "record-timeOfDay": {"en": {"title": "Time of day", "description": ""}, "es": {"title": "Hora del día", "description": ""}, "de": {"title": "Tageszeit", "description": ""}},
  "record-symmetry": {"en": {"title": "Symmetry", "description": ""}, "es": {"title": "Simetría", "description": ""}, "de": {"title": "Symmetrie", "description": ""}},
  "record-colors": {"en": {"title": "Colors", "description": ""}, "es": {"title": "Colores", "description": ""}, "de": {"title": "Farben", "description": ""}},
  "record-description": {"en": {"title": "Description", "description": ""}, "es": {"title": "Descripción", "description": ""}, "de": {"title": "Beschreibung", "description": ""}},
  "record-tags": {"en": {"title": "Tags", "description": ""}, "es": {"title": "Etiquetas", "description": ""}, "de": {"title": "Schlagwörter", "description": ""}},
  "record-fieldMap": {"en": {"title": "Visual field map", "description": ""}, "es": {"title": "Mapa del campo visual", "description": ""}, "de": {"title": "Gesichtsfeldkarte", "description": ""}},
  "record-diffractionBand": {"en": {"title": "diffraction band", "description": ""}, "es": {"title": "banda de difracción", "description": ""}, "de": {"title": "Beugungsband", "description": ""}},
  "record-centre": {"en": {"title": "centre", "description": ""}, "es": {"title": "centro", "description": ""}, "de": {"title": "Mitte", "description": ""}},
  "record-clearMarker": {"en": {"title": "Clear marker", "description": ""}, "es": {"title": "Borrar marcador", "description": ""}, "de": {"title": "Markierung entfernen", "description": ""}},
  "record-optional": {"en": {"title": "Optional", "description": ""}, "es": {"title": "Opcional", "description": ""}, "de": {"title": "Optional", "description": ""}},
  "record-field_band": {"en": {"title": "Position relative to the band", "description": ""}, "es": {"title": "Posición respecto a la banda", "description": ""}, "de": {"title": "Position zum Band", "description": ""}},
  "record-depth": {"en": {"title": "Depth", "description": ""}, "es": {"title": "Profundidad", "description": ""}, "de": {"title": "Tiefe", "description": ""}},
  "record-field_attachment": {"en": {"title": "Surface relation", "description": ""}, "es": {"title": "Relación con la superficie", "description": ""}, "de": {"title": "Bezug zur Oberfläche", "description": ""}},
  "record-field_anchoring": {"en": {"title": "Anchoring", "description": ""}, "es": {"title": "Anclaje", "description": ""}, "de": {"title": "Verankerung", "description": ""}},
  "record-orientation": {"en": {"title": "Orientation", "description": ""}, "es": {"title": "Orientación", "description": ""}, "de": {"title": "Ausrichtung", "description": ""}},
  "record-field_locations": {"en": {"title": "Number of locations", "description": ""}, "es": {"title": "Número de lugares", "description": ""}, "de": {"title": "Anzahl der Orte", "description": ""}},
  "record-unsure": {"en": {"title": "Unsure", "description": ""}, "es": {"title": "No estoy seguro", "description": ""}, "de": {"title": "Unsicher", "description": ""}},
  "record-inside_band": {"en": {"title": "Inside the band", "description": ""}, "es": {"title": "Dentro de la banda", "description": ""}, "de": {"title": "Innerhalb des Bandes", "description": ""}},
  "record-on_band": {"en": {"title": "On the band", "description": ""}, "es": {"title": "En la banda", "description": ""}, "de": {"title": "Auf dem Band", "description": ""}},
  "record-outside_band": {"en": {"title": "Outside the band", "description": ""}, "es": {"title": "Fuera de la banda", "description": ""}, "de": {"title": "Außerhalb des Bandes", "description": ""}},
  "record-flat": {"en": {"title": "Flat", "description": ""}, "es": {"title": "Plano", "description": ""}, "de": {"title": "Flach", "description": ""}},
  "record-shallow": {"en": {"title": "Shallow", "description": ""}, "es": {"title": "Poco profundo", "description": ""}, "de": {"title": "Geringe Tiefe", "description": ""}},
  "record-deep": {"en": {"title": "Deep", "description": ""}, "es": {"title": "Profundo", "description": ""}, "de": {"title": "Tief", "description": ""}},
  "record-infinite": {"en": {"title": "No apparent limit", "description": ""}, "es": {"title": "Sin límite aparente", "description": ""}, "de": {"title": "Keine erkennbare Grenze", "description": ""}},
  "record-on_surface": {"en": {"title": "On a surface", "description": ""}, "es": {"title": "Sobre una superficie", "description": ""}, "de": {"title": "Auf einer Oberfläche", "description": ""}},
  "record-floating": {"en": {"title": "Floating", "description": ""}, "es": {"title": "Flotando", "description": ""}, "de": {"title": "Schwebend", "description": ""}},
  "record-recessed": {"en": {"title": "Recessed", "description": ""}, "es": {"title": "Hundido", "description": ""}, "de": {"title": "Vertieft", "description": ""}},
  "record-layered": {"en": {"title": "Layered", "description": ""}, "es": {"title": "En capas", "description": ""}, "de": {"title": "Geschichtet", "description": ""}},
  "record-fixed_in_space": {"en": {"title": "Fixed in space", "description": ""}, "es": {"title": "Fijo en el espacio", "description": ""}, "de": {"title": "Im Raum fixiert", "description": ""}},
  "record-moved_with_me": {"en": {"title": "Moved with me", "description": ""}, "es": {"title": "Se movía conmigo", "description": ""}, "de": {"title": "Bewegte sich mit mir", "description": ""}},
  "record-upright": {"en": {"title": "Upright", "description": ""}, "es": {"title": "Derecho", "description": ""}, "de": {"title": "Aufrecht", "description": ""}},
  "record-inverted": {"en": {"title": "Inverted", "description": ""}, "es": {"title": "Invertido", "description": ""}, "de": {"title": "Umgekehrt", "description": ""}},
  "record-rotated": {"en": {"title": "Rotated", "description": ""}, "es": {"title": "Girado", "description": ""}, "de": {"title": "Gedreht", "description": ""}},
  "record-no_clear_orientation": {"en": {"title": "No clear orientation", "description": ""}, "es": {"title": "Sin orientación clara", "description": ""}, "de": {"title": "Keine klare Ausrichtung", "description": ""}},
  "record-one_place": {"en": {"title": "One place", "description": ""}, "es": {"title": "Un lugar", "description": ""}, "de": {"title": "Ein Ort", "description": ""}},
  "record-several_places": {"en": {"title": "Several places", "description": ""}, "es": {"title": "Varios lugares", "description": ""}, "de": {"title": "Mehrere Orte", "description": ""}},
  "record-everywhere": {"en": {"title": "Everywhere", "description": ""}, "es": {"title": "En todas partes", "description": ""}, "de": {"title": "Überall", "description": ""}},
  "record-saveDetail": {"en": {"title": "Save detail", "description": ""}, "es": {"title": "Guardar detalles", "description": ""}, "de": {"title": "Details speichern", "description": ""}},
  "record-saving": {"en": {"title": "Saving", "description": ""}, "es": {"title": "Guardando", "description": ""}, "de": {"title": "Wird gespeichert", "description": ""}},
  "record-detailsSaved": {"en": {"title": "Details saved to your record.", "description": ""}, "es": {"title": "Detalles guardados en su registro.", "description": ""}, "de": {"title": "Details wurden zu Ihrem Eintrag gespeichert.", "description": ""}},
  "record-saveError": {"en": {"title": "Details could not be saved. Try again.", "description": ""}, "es": {"title": "No se pudieron guardar los detalles. Inténtelo de nuevo.", "description": ""}, "de": {"title": "Details konnten nicht gespeichert werden. Versuchen Sie es erneut.", "description": ""}},
  "record-voiceTitle": {"en": {"title": "Record a voice note instead of typing", "description": ""}, "es": {"title": "Grabar una nota de voz en lugar de escribir", "description": ""}, "de": {"title": "Eine Sprachnotiz statt Text aufnehmen", "description": ""}},
  "record-voicePrivacy": {"en": {"title": "Optional, up to 60 seconds. Your recording is private and is not shown publicly.", "description": ""}, "es": {"title": "Opcional, hasta 60 segundos. Su grabación es privada y no se muestra públicamente.", "description": ""}, "de": {"title": "Optional, bis zu 60 Sekunden. Ihre Aufnahme ist privat und wird nicht öffentlich angezeigt.", "description": ""}},
  "record-startVoice": {"en": {"title": "Record voice note", "description": ""}, "es": {"title": "Grabar nota de voz", "description": ""}, "de": {"title": "Sprachnotiz aufnehmen", "description": ""}},
  "record-stopVoice": {"en": {"title": "Stop recording", "description": ""}, "es": {"title": "Detener grabación", "description": ""}, "de": {"title": "Aufnahme beenden", "description": ""}},
  "record-voiceSaved": {"en": {"title": "Private voice note saved.", "description": ""}, "es": {"title": "Nota de voz privada guardada.", "description": ""}, "de": {"title": "Private Sprachnotiz gespeichert.", "description": ""}},
  "record-voiceError": {"en": {"title": "Recording could not be saved. Check microphone access and try again.", "description": ""}, "es": {"title": "No se pudo guardar la grabación. Compruebe el acceso al micrófono e inténtelo de nuevo.", "description": ""}, "de": {"title": "Die Aufnahme konnte nicht gespeichert werden. Prüfen Sie den Mikrofonzugriff und versuchen Sie es erneut.", "description": ""}},
  "record-kit-solo": {"en": {"title": "Recorded against the Solo kit protocol", "description": ""}, "es": {"title": "Registrado según el protocolo del kit Solo", "description": ""}, "de": {"title": "Erfasst gemäß dem Solo Kit-Protokoll", "description": ""}},
  "record-kit-dual": {"en": {"title": "Recorded against the Dual kit protocol", "description": ""}, "es": {"title": "Registrado según el protocolo del kit Dual", "description": ""}, "de": {"title": "Erfasst gemäß dem Dual Kit-Protokoll", "description": ""}},
  "record-kit-triad": {"en": {"title": "Recorded against the Triad kit protocol", "description": ""}, "es": {"title": "Registrado según el protocolo del kit Triad", "description": ""}, "de": {"title": "Erfasst gemäß dem Triad Kit-Protokoll", "description": ""}},
  "record-kit-circle": {"en": {"title": "Recorded against the Circle kit protocol", "description": ""}, "es": {"title": "Registrado según el protocolo del kit Circle", "description": ""}, "de": {"title": "Erfasst gemäß dem Circle Kit-Protokoll", "description": ""}},
  record: {"en": {"title": "Record what you saw | DMT Code", "description": "Draw before browsing. An account is needed to seal your observation."}, "es": {"title": "Registre lo que vio | DMT Code", "description": "Dibuje antes de consultar el registro. Necesita una cuenta para sellar su observación."}, "de": {"title": "Halten Sie fest, was Sie gesehen haben | DMT Code", "description": "Zeichnen Sie vor dem Durchsehen des Registers. Zum Versiegeln Ihrer Beobachtung benötigen Sie ein Konto."}},
  "observation-substanceQuestion": {"en": {"title": "Did you take a substance for this observation?", "description": ""}, "es": {"title": "¿Tomó alguna sustancia para esta observación?", "description": ""}, "de": {"title": "Haben Sie für diese Beobachtung eine Substanz eingenommen?", "description": ""}},
  "observation-substanceYes": {"en": {"title": "Yes", "description": ""}, "es": {"title": "Sí", "description": ""}, "de": {"title": "Ja", "description": ""}},
  "observation-substanceNo": {"en": {"title": "No, this was a sober baseline with the laser alone", "description": ""}, "es": {"title": "No, fue una observación de referencia sobria solo con el láser", "description": ""}, "de": {"title": "Nein, dies war eine nüchterne Basisbeobachtung nur mit dem Laser", "description": ""}},
  "observation-substanceRequired": {"en": {"title": "Please answer whether you took a substance.", "description": ""}, "es": {"title": "Indique si tomó alguna sustancia.", "description": ""}, "de": {"title": "Bitte geben Sie an, ob Sie eine Substanz eingenommen haben.", "description": ""}},
  "observation-registryExposure": {"en": {"title": "Yes, I had looked at this registry", "description": ""}, "es": {"title": "Sí, había consultado este registro", "description": ""}, "de": {"title": "Ja, ich hatte dieses Register angesehen", "description": ""}},
  "observation-exposureQuestion": {"en": {"title": "Before your observation, had you seen any of this imagery?", "description": ""}, "es": {"title": "Antes de su observación, ¿había visto alguna de estas imágenes?", "description": ""}, "de": {"title": "Hatten Sie vor Ihrer Beobachtung solche Bilder gesehen?", "description": ""}},
  "observation-exposureNotice": {"en": {"title": "We filled this in as yes because this browser opened the symbol catalogue. Change it if that is wrong. You know what you read; the site only knows what it served you.", "description": ""}, "es": {"title": "Marcamos sí porque este navegador abrió el catálogo de símbolos. Cámbielo si no es correcto. Usted sabe lo que leyó; el sitio solo sabe lo que mostró.", "description": ""}, "de": {"title": "Wir haben Ja vorausgewählt, weil dieser Browser den Symbolkatalog geöffnet hat. Ändern Sie dies, falls es nicht stimmt. Sie wissen, was Sie gelesen haben; die Seite weiß nur, was sie angezeigt hat.", "description": ""}},
  "observation-exposureRequired": {"en": {"title": "Please answer the prior exposure question before continuing.", "description": ""}, "es": {"title": "Responda la pregunta sobre exposición previa antes de continuar.", "description": ""}, "de": {"title": "Bitte beantworten Sie vor dem Fortfahren die Frage zur vorherigen Exposition.", "description": ""}},
  "observation-photoTitle": {"en": {"title": "Photo of what the laser projected", "description": ""}, "es": {"title": "Foto de lo que proyectó el láser", "description": ""}, "de": {"title": "Foto der Laserprojektion", "description": ""}},
  "observation-photoHelp": {"en": {"title": "Optional. A photo of the wall or surface with the laser on it and nothing drawn over it. This records what the laser did on its own.", "description": ""}, "es": {"title": "Opcional. Una foto de la pared o superficie con el láser encendido y sin dibujos añadidos. Esto registra lo que hizo el láser por sí solo.", "description": ""}, "de": {"title": "Optional. Ein Foto der Wand oder Oberfläche mit eingeschaltetem Laser und ohne darübergelegte Zeichnung. Dies dokumentiert, was der Laser allein erzeugte.", "description": ""}},
  "observation-photoLimits": {"en": {"title": "Up to 3 photos. JPEG, PNG or HEIC, 10 MB each.", "description": ""}, "es": {"title": "Hasta 3 fotos. JPEG, PNG o HEIC, 10 MB por archivo.", "description": ""}, "de": {"title": "Bis zu 3 Fotos. JPEG, PNG oder HEIC, jeweils 10 MB.", "description": ""}},
  "observation-photoCount": {"en": {"title": "Choose no more than 3 photos.", "description": ""}, "es": {"title": "Seleccione como máximo 3 fotos.", "description": ""}, "de": {"title": "Wählen Sie höchstens 3 Fotos.", "description": ""}},
  "observation-photoType": {"en": {"title": "Choose JPEG, PNG or HEIC photos.", "description": ""}, "es": {"title": "Seleccione fotos JPEG, PNG o HEIC.", "description": ""}, "de": {"title": "Wählen Sie Fotos im Format JPEG, PNG oder HEIC.", "description": ""}},
  "observation-photoSize": {"en": {"title": "Each photo must be 10 MB or smaller.", "description": ""}, "es": {"title": "Cada foto debe ser de 10 MB o menos.", "description": ""}, "de": {"title": "Jedes Foto darf höchstens 10 MB groß sein.", "description": ""}},
  "observation-delayQuestion": {"en": {"title": "How long after the observation are you recording this?", "description": ""}, "es": {"title": "¿Cuánto tiempo después de la observación está registrando esto?", "description": ""}, "de": {"title": "Wie lange nach der Beobachtung halten Sie dies fest?", "description": ""}},
  "observation-optional": {"en": {"title": "Optional", "description": ""}, "es": {"title": "Opcional", "description": ""}, "de": {"title": "Optional", "description": ""}},
  "observation-within_hour": {"en": {"title": "Within an hour", "description": ""}, "es": {"title": "Dentro de una hora", "description": ""}, "de": {"title": "Innerhalb einer Stunde", "description": ""}},
  "observation-same_day": {"en": {"title": "Same day", "description": ""}, "es": {"title": "El mismo día", "description": ""}, "de": {"title": "Am selben Tag", "description": ""}},
  "observation-within_week": {"en": {"title": "Within a week", "description": ""}, "es": {"title": "Dentro de una semana", "description": ""}, "de": {"title": "Innerhalb einer Woche", "description": ""}},
  "observation-longer_week": {"en": {"title": "Longer than a week", "description": ""}, "es": {"title": "Más de una semana", "description": ""}, "de": {"title": "Mehr als eine Woche", "description": ""}},
  "observation-nullReport": {"en": {"title": "I saw nothing", "description": ""}, "es": {"title": "No vi nada", "description": ""}, "de": {"title": "Ich habe nichts gesehen", "description": ""}},
  "observation-nullHelp": {"en": {"title": "No drawing is required for a null report. Continue to record the observation details.", "description": ""}, "es": {"title": "No se requiere un dibujo para un informe nulo. Continúe para registrar los detalles de la observación.", "description": ""}, "de": {"title": "Für einen Nullbericht ist keine Zeichnung erforderlich. Fahren Sie fort, um die Beobachtungsdetails festzuhalten.", "description": ""}},
  "observation-continue": {"en": {"title": "Continue", "description": ""}, "es": {"title": "Continuar", "description": ""}, "de": {"title": "Weiter", "description": ""}},
  "observation-drawingLocked": {"en": {"title": "The drawing is locked before the description choices are shown.", "description": ""}, "es": {"title": "El dibujo queda bloqueado antes de mostrar las opciones de descripción.", "description": ""}, "de": {"title": "Die Zeichnung wird gesperrt, bevor die Beschreibungsoptionen angezeigt werden.", "description": ""}},
  "observation-nextDescription": {"en": {"title": "Next: Symbol Description", "description": ""}, "es": {"title": "Siguiente: descripción del símbolo", "description": ""}, "de": {"title": "Weiter: Symbolbeschreibung", "description": ""}},
  "observation-nullPreview": {"en": {"title": "Null report: no symbol drawing", "description": ""}, "es": {"title": "Informe nulo: sin dibujo de símbolo", "description": ""}, "de": {"title": "Nullbericht: keine Symbolzeichnung", "description": ""}},

  home: {
    en: {
      title: "DMT Code | 650nm Laser Visual Symbol Research",
      description:
        "Open, community maintained record of visual forms reported during N,N-DMT experiences and the 650 nm laser protocols associated with them.",
    },
    es: {
      title: "DMT Code | Investigación de símbolos visuales con láser de 650nm",
      description:
        "Registro abierto y mantenido por la comunidad de formas visuales reportadas durante experiencias con N,N-DMT y los protocolos de láser de 650 nm asociados.",
    },
    de: {
      title: "DMT Code | Forschung zu visuellen Symbolen mit 650nm-Laser",
      description:
        "Offenes, gemeinschaftlich gepflegtes Verzeichnis visueller Formen aus N,N-DMT-Erfahrungen und der damit verbundenen 650 nm Laserprotokolle.",
    },
  },
  theories: {
    en: {
      title: "Open theories: what could the DMT code be? | DMT Code",
      description:
        "Attributed explanatory theories for the reported DMT code phenomenon. Curated from the public record and moderated community submissions. Theories are not evidence.",
    },
    es: {
      title: "Teorías abiertas: ¿qué podría ser el código DMT? | DMT Code",
      description:
        "Teorías explicativas atribuidas sobre el fenómeno reportado. Curadas del registro público y de aportes moderados. Las teorías no son evidencia.",
    },
    de: {
      title: "Offene Theorien: was könnte der DMT-Code sein? | DMT Code",
      description:
        "Zugeschriebene Erklärungstheorien zum berichteten Phänomen. Kuratiert aus öffentlichen Quellen und moderierten Beiträgen. Theorien sind keine Belege.",
    },
  },
  articles: {
    en: {
      title: "Articles | DMT Code",
      description:
        "Long form articles that answer specific questions using the DMT Code corpus. Every article names the trials, papers, symbols, and protocols it is built on.",
    },
    es: {
      title: "Artículos | DMT Code",
      description:
        "Artículos extensos que responden preguntas concretas con el corpus de DMT Code. Cada uno nombra los ensayos, artículos, símbolos y protocolos que usa.",
    },
    de: {
      title: "Artikel | DMT Code",
      description:
        "Ausführliche Artikel, die konkrete Fragen anhand des DMT-Code-Korpus beantworten. Jeder nennt die Studien, Arbeiten, Symbole und Protokolle dahinter.",
    },
  },
  guides: {
    en: {
      title: "Guides | DMT Code",
      description:
        "Direct answers to the questions people actually ask, each one graded by how strong the evidence behind it really is.",
    },
    es: {
      title: "Guías | DMT Code",
      description:
        "Respuestas directas a las preguntas que la gente realmente hace, cada una calificada según la solidez real de la evidencia que la respalda.",
    },
    de: {
      title: "Leitfäden | DMT Code",
      description:
        "Direkte Antworten auf die Fragen, die tatsächlich gestellt werden, jeweils bewertet danach, wie belastbar die zugrunde liegende Evidenz wirklich ist.",
    },
  },
  retreats: {
    en: {
      title: "Retreat centers | DMT Code",
      description:
        "Psychedelic retreat centers that operate openly and publish who they are and where. A listing is not an endorsement. Verify legal status and medical screening directly with each center.",
    },
    es: {
      title: "Centros de retiro | DMT Code",
      description:
        "Centros de retiro psicodélico que operan abiertamente y publican quiénes son y dónde. Un listado no es un aval. Verifique estatus legal y cribado médico con cada centro.",
    },
    de: {
      title: "Retreat-Zentren | DMT Code",
      description:
        "Psychedelische Retreat-Zentren, die offen arbeiten und angeben, wer sie sind und wo. Ein Eintrag ist keine Empfehlung. Rechtsstatus und medizinische Prüfung direkt klären.",
    },
  },
  faq: {
    en: {
      title:
        "Questions about the DMT Code project and preparing to observe | DMT Code",
      description:
        "Answers to common questions about the DMT Code project: what it is, how to prepare safely, why the data is open, and how convergence is measured.",
    },
    es: {
      title:
        "Preguntas sobre el proyecto DMT Code y cómo prepararse para observar | DMT Code",
      description:
        "Respuestas a preguntas frecuentes sobre DMT Code: qué es, cómo prepararse con seguridad, por qué los datos son abiertos y cómo se mide la convergencia.",
    },
    de: {
      title:
        "Fragen zum DMT-Code-Projekt und zur Vorbereitung der Beobachtung | DMT Code",
      description:
        "Antworten auf häufige Fragen zum DMT-Code-Projekt: was es ist, wie man sich sicher vorbereitet, warum die Daten offen sind und wie Konvergenz gemessen wird.",
    },
  },
  timeline: {
    en: {
      title: "Chronology of the DMT code question, {first} to {last} | DMT Code",
      description:
        "{n} dated records from {first} to {last}. Each one states what kind of evidence it is, and every DOI has been resolved against Crossref.",
    },
    es: {
      title: "Cronología de la cuestión del código DMT, {first} a {last} | DMT Code",
      description:
        "{n} registros fechados de {first} a {last}. Cada uno indica qué tipo de evidencia es, y cada DOI fue resuelto contra Crossref.",
    },
    de: {
      title: "Chronologie der DMT-Code-Frage, {first} bis {last} | DMT Code",
      description:
        "{n} datierte Einträge von {first} bis {last}. Jeder nennt die Art der Evidenz, und jede DOI wurde gegen Crossref aufgelöst.",
    },
  },
  "timeline-empty": {
    en: {
      title: "Chronology | DMT Code",
      description:
        "A dated record of the published research, legal decisions and community claims behind the DMT code question.",
    },
    es: {
      title: "Cronología | DMT Code",
      description:
        "Un registro fechado de la investigación publicada, las decisiones legales y las afirmaciones de la comunidad tras la cuestión del código DMT.",
    },
    de: {
      title: "Chronologie | DMT Code",
      description:
        "Ein datiertes Verzeichnis der publizierten Forschung, rechtlichen Entscheidungen und Gemeinschaftsaussagen hinter der DMT-Code-Frage.",
    },
  },
  people: {
    en: {
      title: "People | DMT Code",
      description:
        "Entity profiles for the people whose work this record is built on.",
    },
    es: {
      title: "Personas | DMT Code",
      description:
        "Perfiles de las personas cuyo trabajo sostiene este registro.",
    },
    de: {
      title: "Personen | DMT Code",
      description:
        "Profile der Personen, auf deren Arbeit dieses Verzeichnis aufbaut.",
    },
  },
  prepare: {
    en: {
      title: "Prepare. Laser diffraction research kits. | DMT Code",
      description:
        "Five laser diffraction research kits for one, one to two, two to three, or up to six observers, covering 650, 532 and 405 nm. The Protocol kit spreads the dot into a line with a glass rod; the other four add diffraction optics and a semicircle line maker; observation documents are free PDF downloads. Sold by Meridian Optics Lab.",
    },
    es: {
      title:
        "Preparación. Kits de investigación de difracción láser. | DMT Code",
      description:
        "Cinco kits de investigacion de difraccion laser para uno, uno o dos, dos o tres, o hasta seis observadores, que cubren 650, 532 y 405 nm. El kit Protocol convierte el punto en una linea con una varilla de vidrio; los otros cuatro incluyen optica de difraccion y un semicirculo generador de linea; los documentos de observacion son PDF gratuitos. Vendidos por Meridian Optics Lab.",
    },
    de: {
      title:
        "Vorbereitung. Forschungskits zur Laserbeugung. | DMT Code",
      description:
        "Fuenf Laserbeugungs-Forschungskits fuer einen, ein bis zwei, zwei bis drei oder bis zu sechs Beobachter, mit 650, 532 und 405 nm. Das Protocol-Kit macht den Punkt mit einem Glasstab zur Linie; die anderen vier enthalten Beugungsoptik und einen Halbkreis-Linienmacher; Beobachtungsdokumente sind kostenlose PDFs. Verkauft von Meridian Optics Lab.",
    },
  },
  documents: {
    en: {
      title: "Free protocol documents and the symbol set | DMT Code",
      description:
        "Every DMT Code document as a free PDF: screening card, observation field sheet, sober baseline protocol, AVP passthrough protocol, and the full symbol set with DOI. No account, CC BY 4.0, English, Spanish and German.",
    },
    es: {
      title: "Documentos de protocolo gratuitos y el conjunto de simbolos | DMT Code",
      description:
        "Todos los documentos de DMT Code en PDF gratuito: tarjeta de cribado, hoja de campo de observacion, protocolo de linea base sobria, protocolo AVP passthrough y el conjunto completo de simbolos con DOI. Sin cuenta, CC BY 4.0, en ingles, espanol y aleman.",
    },
    de: {
      title: "Kostenlose Protokolldokumente und der Symbolsatz | DMT Code",
      description:
        "Alle DMT-Code-Dokumente als kostenloses PDF: Screening-Karte, Beobachtungs-Feldblatt, Nuechtern-Basisprotokoll, AVP-Passthrough-Protokoll und der vollstaendige Symbolsatz mit DOI. Kein Konto, CC BY 4.0, auf Englisch, Spanisch und Deutsch.",
    },
  },
  answers: {
    en: {
      title: "Ten questions about the DMT laser claim, answered from the record | DMT Code",
      description:
        "How many observations exist, what Danny Goler's published setup actually used, whether the kits match it, how many independently validated matches there are, what a recognition means, which records are registered clinical trials, and the strongest evidence on both sides. Every figure computed from the live dataset.",
    },
    es: {
      title: "Diez preguntas sobre la afirmacion del laser DMT, respondidas desde el registro | DMT Code",
      description:
        "Cuantas observaciones existen, que uso realmente el montaje publicado de Danny Goler, si los kits coinciden con el, cuantas coincidencias validadas de forma independiente hay, que significa un reconocimiento, que registros son ensayos clinicos registrados, y la evidencia mas solida de ambos lados. Cada cifra se calcula a partir del conjunto de datos en vivo.",
    },
    de: {
      title: "Zehn Fragen zur DMT-Laser-Behauptung, aus dem Datenbestand beantwortet | DMT Code",
      description:
        "Wie viele Beobachtungen es gibt, was Danny Golers veroeffentlichter Aufbau tatsaechlich verwendete, ob die Kits dem entsprechen, wie viele unabhaengig bestaetigte Uebereinstimmungen existieren, was eine Wiedererkennung bedeutet, welche Datensaetze registrierte klinische Studien sind, und die staerksten Belege auf beiden Seiten. Jede Zahl wird aus dem Live-Datensatz berechnet.",
    },
  },
  "evidence-map": {
    en: {
      title: "Is the DMT code real? Evidence Timeline and Analysis | DMT Code",
      description:
        "A balanced evidence timeline with peer reviewed citations and resolved DOIs from 1926 to 2025. Verifiability and falsifiability, laid out openly.",
    },
    es: {
      title: "¿Es real el código DMT? Cronología y análisis de la evidencia | DMT Code",
      description:
        "Cronología equilibrada de la evidencia con citas revisadas por pares y DOI resueltos, de 1926 a 2025. Verificabilidad y falsabilidad, expuestas abiertamente.",
    },
    de: {
      title: "Ist der DMT-Code real? Evidenz-Chronologie und Analyse | DMT Code",
      description:
        "Ausgewogene Evidenz-Chronologie mit begutachteten Quellen und aufgelösten DOIs von 1926 bis 2025. Überprüfbarkeit und Falsifizierbarkeit, offen dargelegt.",
    },
  },
  protocols: {
    en: {
      title: "Protocol catalogue | DMT Code",
      description:
        "Catalogue of psychedelic and 650 nm laser protocols indexed by the DMT Code project.",
    },
    es: {
      title: "Catálogo de protocolos | DMT Code",
      description:
        "Catálogo de protocolos psicodélicos y de láser de 650 nm indexados por el proyecto DMT Code.",
    },
    de: {
      title: "Protokollkatalog | DMT Code",
      description:
        "Katalog psychedelischer und 650 nm Laserprotokolle, indexiert vom DMT-Code-Projekt.",
    },
  },
  registry: {
    en: {
      title: "Visual Symbol Registry | DMT Code",
      description:
        "Open catalogue of visual forms reported in connection with N,N-DMT experiences, with machine readable data under CC-BY-4.0.",
    },
    es: {
      title: "Registro de símbolos visuales | DMT Code",
      description:
        "Catálogo abierto de formas visuales reportadas en relación con experiencias de N,N-DMT, con datos legibles por máquina bajo CC-BY-4.0.",
    },
    de: {
      title: "Register visueller Symbole | DMT Code",
      description:
        "Offener Katalog visueller Formen, die im Zusammenhang mit N,N-DMT-Erfahrungen berichtet werden, mit maschinenlesbaren Daten unter CC-BY-4.0.",
    },
  },
  trials: {
    en: {
      title: "Trials, Studies and Experiments | DMT Code",
      description:
        "Registered clinical trials involving DMT and related compounds, updated from public registries, listed alongside typed community experiments, pilot reports and claims. Only registered trials count as clinical evidence.",
    },
    es: {
      title: "Observatorio de ensayos clínicos | DMT Code",
      description:
        "Observatorio de ensayos clínicos relacionados con DMT con estado, patrocinador, fase y enlaces de solicitud. Actualizado desde registros públicos.",
    },
    de: {
      title: "Observatorium klinischer Studien | DMT Code",
      description:
        "Observatorium DMT-bezogener klinischer Studien mit Status, Sponsor, Phase und Bewerbungslinks. Aktualisiert aus öffentlichen Studienregistern.",
    },
  },
  bibliography: {
    en: {
      title: "Research Bibliography | DMT Code",
      description:
        "Stance scored research library covering N,N-DMT, 5-MeO-DMT, and related compounds. Filter by content type, authority, stance, tag, and year.",
    },
    es: {
      title: "Bibliografía de investigación | DMT Code",
      description:
        "Biblioteca con puntuación de postura sobre N,N-DMT, 5-MeO-DMT y compuestos relacionados. Filtre por tipo, autoridad, postura, etiqueta y año.",
    },
    de: {
      title: "Forschungsbibliografie | DMT Code",
      description:
        "Forschungsbibliothek mit Haltungsbewertung zu N,N-DMT, 5-MeO-DMT und verwandten Substanzen. Filterbar nach Typ, Autorität, Haltung, Tag und Jahr.",
    },
  },
  dataset: {
    en: {
      title: "Machine Readable Dataset | DMT Code",
      description:
        "The unified DMT Code corpus. Bibliography, clinical trials, and approved symbols in one JSON document under CC-BY-4.0. Filterable by facet.",
    },
    es: {
      title: "Conjunto de datos legible por máquina | DMT Code",
      description:
        "El corpus unificado de DMT Code. Bibliografía, ensayos clínicos y símbolos aprobados en un solo JSON bajo CC-BY-4.0. Filtrable por faceta.",
    },
    de: {
      title: "Maschinenlesbarer Datensatz | DMT Code",
      description:
        "Das vereinheitlichte DMT-Code-Korpus. Bibliografie, klinische Studien und freigegebene Symbole in einem JSON unter CC-BY-4.0. Nach Facetten filterbar.",
    },
  },
  about: {
    en: {
      title: "About the DMT Code project | DMT Code",
      description:
        "Why the DMT Code project exists, how it operates, and how to inspect or critique the record.",
    },
    es: {
      title: "Sobre el proyecto DMT Code | DMT Code",
      description:
        "Por qué existe el proyecto DMT Code, cómo opera y cómo inspeccionar o criticar el registro.",
    },
    de: {
      title: "Über das DMT-Code-Projekt | DMT Code",
      description:
        "Warum das DMT-Code-Projekt existiert, wie es arbeitet und wie man das Verzeichnis prüfen oder kritisieren kann.",
    },
  },
  critiques: {
    en: {
      title: "Critiques and limitations | DMT Code",
      description:
        "Known limitations of the DMT Code method and dataset. Selection effects, cultural priors, and reasons the convergence signal may not survive scrutiny.",
    },
    es: {
      title: "Críticas y limitaciones | DMT Code",
      description:
        "Limitaciones conocidas del método y los datos. Efectos de selección, sesgos culturales y razones por las que la señal de convergencia puede no resistir el escrutinio.",
    },
    de: {
      title: "Kritik und Grenzen | DMT Code",
      description:
        "Bekannte Grenzen von Methode und Datensatz. Selektionseffekte, kulturelle Vorannahmen und Gründe, warum das Konvergenzsignal einer Prüfung nicht standhält.",
    },
  },
  "null-reports": {
    en: {
      title: "Null reports dashboard | DMT Code",
      description:
        "Public dashboard of negative and null replication results submitted to the DMT Code project.",
    },
    es: {
      title: "Panel de reportes nulos | DMT Code",
      description:
        "Panel público de resultados de replicación negativos y nulos enviados al proyecto DMT Code.",
    },
    de: {
      title: "Dashboard der Nullbefunde | DMT Code",
      description:
        "Öffentliches Dashboard negativer und nuller Replikationsergebnisse, die dem DMT-Code-Projekt gemeldet wurden.",
    },
  },
  events: {
    en: {
      title: "Research Timeline and Events | DMT Code",
      description:
        "Community reported research events, workshops, and DMT related clinical trial milestones. A scholarly reference timeline aggregated from public sources.",
    },
    es: {
      title: "Cronología de investigación y eventos | DMT Code",
      description:
        "Eventos de investigación, talleres e hitos de ensayos clínicos sobre DMT, reportados por la comunidad. Cronología de referencia de fuentes públicas.",
    },
    de: {
      title: "Forschungschronologie und Veranstaltungen | DMT Code",
      description:
        "Gemeldete Forschungsveranstaltungen, Workshops und Meilensteine DMT-bezogener Studien. Referenzchronologie aus öffentlichen Quellen.",
    },
  },
  glossary: {
    en: {
      title: "Glossary of key terms | DMT Code",
      description:
        "Definitions of the academic and technical terms used across the DMT Code project.",
    },
    es: {
      title: "Glosario de términos clave | DMT Code",
      description:
        "Definiciones de los términos académicos y técnicos usados en el proyecto DMT Code.",
    },
    de: {
      title: "Glossar zentraler Begriffe | DMT Code",
      description:
        "Definitionen der akademischen und technischen Begriffe, die im DMT-Code-Projekt verwendet werden.",
    },
  },
  methods: {
    en: {
      title: "Methods and protocol design | DMT Code",
      description:
        "The observation protocol, blinding approach, and data validation methods used by the DMT Code project.",
    },
    es: {
      title: "Métodos y diseño del protocolo | DMT Code",
      description:
        "El protocolo de observación, el enfoque de cegamiento y los métodos de validación de datos que usa el proyecto DMT Code.",
    },
    de: {
      title: "Methoden und Protokolldesign | DMT Code",
      description:
        "Das Beobachtungsprotokoll, das Verblindungsverfahren und die Datenvalidierung des DMT-Code-Projekts.",
    },
  },
  "open-questions": {
    en: {
      title: "Open research questions | DMT Code",
      description:
        "Unresolved research questions tracked by the DMT Code project.",
    },
    es: {
      title: "Preguntas de investigación abiertas | DMT Code",
      description:
        "Preguntas de investigación sin resolver que sigue el proyecto DMT Code.",
    },
    de: {
      title: "Offene Forschungsfragen | DMT Code",
      description:
        "Ungelöste Forschungsfragen, die das DMT-Code-Projekt verfolgt.",
    },
  },
  research: {
    en: {
      title: "The Science Room: what has actually been measured | DMT Code",
      description:
        "The scientific counterpart to the theory board. Direct tests of the laser observation, mechanistic science, DMT science, methodology, and the projects open to work on.",
    },
    es: {
      title: "La sala de ciencia: qué se ha medido realmente | DMT Code",
      description:
        "La contraparte científica del tablero de teorías. Pruebas directas de la observación con láser, ciencia de mecanismos, ciencia del DMT, metodología y los proyectos abiertos.",
    },
    de: {
      title: "Der Wissenschaftsraum: was tatsächlich gemessen wurde | DMT Code",
      description:
        "Das wissenschaftliche Gegenstück zum Theorie-Board. Direkte Tests der Laserbeobachtung, Mechanismusforschung, DMT-Forschung, Methodik und die offenen Projekte.",
    },
  },
  "object-model": {
    en: {
      title: "Object model: how one experience becomes a record | DMT Code",
      description:
        "The seven levels between one person's experience and a canonical symbol candidate, and why the community symbol count and the registry glyph count are different numbers rather than two names for the same thing.",
    },
    es: {
      title: "Modelo de objetos: cómo una experiencia se convierte en registro | DMT Code",
      description:
        "Los siete niveles entre la experiencia de una persona y un símbolo canónico candidato, y por qué el recuento de símbolos de la comunidad y el de glifos del registro son cifras distintas y no dos nombres para lo mismo.",
    },
    de: {
      title: "Objektmodell: wie aus einer Erfahrung ein Datensatz wird | DMT Code",
      description:
        "Die sieben Ebenen zwischen der Erfahrung einer Person und einem kanonischen Symbolkandidaten, und warum die Zahl der Community-Symbole und die Zahl der Registerglyphen unterschiedliche Werte sind und nicht zwei Namen für dasselbe.",
    },
  },
  forecasts: {
    en: {
      title: "Research and technology forecasts | DMT Code",
      description:
        "Uncertainty-bounded forecasts for DMT research milestones and adjacent technology.",
    },
    es: {
      title: "Pronósticos de investigación y tecnología | DMT Code",
      description:
        "Pronósticos con márgenes de incertidumbre para hitos de investigación sobre DMT y tecnología adyacente.",
    },
    de: {
      title: "Prognosen zu Forschung und Technologie | DMT Code",
      description:
        "Prognosen mit Unsicherheitsspannen für DMT-Forschungsmeilensteine und angrenzende Technologie.",
    },
  },
  "protocol-guide": {
    en: {
      title: "650 nm Laser Protocol Guide | DMT Code",
      description:
        "Neutral overview of the reported 650 nm laser observation protocol, first described by Danny Goler in 2020: equipment, safety, and how observations are recorded.",
    },
    es: {
      title: "Guía del protocolo de láser de 650 nm | DMT Code",
      description:
        "Visión neutral del protocolo de observación con láser de 650 nm, descrito por Danny Goler en 2020: equipo, seguridad y cómo se registran las observaciones.",
    },
    de: {
      title: "Leitfaden zum 650 nm Laserprotokoll | DMT Code",
      description:
        "Neutraler Überblick zum 650 nm Beobachtungsprotokoll, 2020 von Danny Goler beschrieben: Ausrüstung, Sicherheit und wie Beobachtungen erfasst werden.",
    },
  },
  privacy: {
    en: {
      title: "Privacy | DMT Code",
      description:
        "What DMT Code collects, who processes it, and what becomes public.",
    },
    es: {
      title: "Privacidad | DMT Code",
      description:
        "Qué recopila DMT Code, quién lo procesa y qué se hace público.",
    },
    de: {
      title: "Datenschutz | DMT Code",
      description:
        "Was DMT Code erhebt, wer es verarbeitet und was öffentlich wird.",
    },
  },
  terms: {
    en: {
      title: "Terms | DMT Code",
      description:
        "The terms you agree to when you use DMT Code or contribute to it.",
    },
    es: {
      title: "Términos | DMT Code",
      description:
        "Los términos que acepta al usar DMT Code o al contribuir al proyecto.",
    },
    de: {
      title: "Nutzungsbedingungen | DMT Code",
      description:
        "Die Bedingungen, denen Sie zustimmen, wenn Sie DMT Code nutzen oder dazu beitragen.",
    },
  },
  disclosure: {
    en: {
      title: "Disclosure | DMT Code",
      description:
        "How this project makes money, who we have relationships with, and where the conflicts are.",
    },
    es: {
      title: "Divulgación | DMT Code",
      description:
        "Cómo gana dinero este proyecto, con quién tenemos relaciones y dónde están los conflictos.",
    },
    de: {
      title: "Offenlegung | DMT Code",
      description:
        "Wie dieses Projekt Geld verdient, mit wem wir Beziehungen unterhalten und wo die Interessenkonflikte liegen.",
    },
  },
  capture: {
    en: {
      title: "Capture a memory | DMT Code",
      description:
        "Record and seal a first person account of a visual form seen during a DMT session, before viewing the catalogue.",
    },
    es: {
      title: "Registrar un recuerdo | DMT Code",
      description:
        "Registre y selle un relato en primera persona de una forma visual vista durante una sesión con DMT, antes de ver el catálogo.",
    },
    de: {
      title: "Eine Erinnerung festhalten | DMT Code",
      description:
        "Erfassen und versiegeln Sie einen Ich-Bericht einer visuellen Form aus einer DMT-Sitzung, bevor Sie den Katalog ansehen.",
    },
  },
  join: {
    en: {
      title: "Help build it | DMT Code",
      description:
        "Volunteer to help test whether independent reports of visual symbols actually converge. Recorders, translators, analysts, and developers welcome.",
    },
    es: {
      title: "Ayude a construirlo | DMT Code",
      description:
        "Colabore para probar si los reportes independientes de símbolos visuales realmente convergen. Buscamos registradores, traductores, analistas y desarrolladores.",
    },
    de: {
      title: "Hilf mit beim Aufbau | DMT Code",
      description:
        "Mitmachen und prüfen, ob unabhängige Berichte visueller Symbole tatsächlich konvergieren. Erfasser, Übersetzer, Analysten und Entwickler willkommen.",
    },
  },
  "co-witnesses": {
    en: {
      title: "Co-witness wall | DMT Code",
      description:
        "Field notes from people who independently reported the same visual form. Opt-in only, shown by handle and avatar, with no personal details.",
    },
    es: {
      title: "Muro de co-testigos | DMT Code",
      description:
        "Notas de personas que reportaron de forma independiente la misma forma visual. Solo con consentimiento, por alias y avatar, sin datos personales.",
    },
    de: {
      title: "Mitzeugen-Wand | DMT Code",
      description:
        "Notizen von Personen, die unabhängig dieselbe visuelle Form berichteten. Nur mit Zustimmung, per Handle und Avatar, ohne persönliche Daten.",
    },
  },
  "submit-symbol": {

    en: {
      title: "Submit a symbol to the registry | DMT Code",
      description:
        "The drawing tool for adding a symbol to the DMT Code visual registry with its observation metadata. An account is needed to seal a record.",
    },
    es: {
      title: "Enviar un símbolo al registro | DMT Code",
      description:
        "La herramienta de dibujo para añadir un símbolo al registro visual de DMT Code con sus metadatos de observación. Se necesita una cuenta para sellar un registro.",
    },
    de: {
      title: "Ein Symbol an das Register senden | DMT Code",
      description:
        "Das Zeichenwerkzeug, um dem visuellen Register von DMT Code ein Symbol samt Beobachtungsmetadaten hinzuzufügen. Zum Versiegeln eines Eintrags ist ein Konto erforderlich.",
    },
  },
  preregister: {
    en: {
      title: "Research pre-registration | DMT Code",
      description:
        "Pre-register a proposed physiological instrumentation study for the DMT Code open research call.",
    },
    es: {
      title: "Prerregistro de investigación | DMT Code",
      description:
        "Prerregistre un estudio propuesto de instrumentación fisiológica para la convocatoria abierta de investigación de DMT Code.",
    },
    de: {
      title: "Forschungs-Präregistrierung | DMT Code",
      description:
        "Registrieren Sie eine geplante physiologische Instrumentierungsstudie vorab für den offenen Forschungsaufruf von DMT Code.",
    },
  },
  // Store policy pages. "Meridian Optics Lab" is the legal seller and is never
  // translated, and neither is the " | Meridian Optics Lab via DMT Code" suffix.
  shipping: {
    en: {
      title: "Shipping Policy | Meridian Optics Lab via DMT Code",
      description:
        "Shipping timelines, tracking, packaging and international terms for Meridian Optics Lab, the store of record for DMT Code kits.",
    },
    es: {
      title: "Política de envíos | Meridian Optics Lab via DMT Code",
      description:
        "Plazos de envío, seguimiento, embalaje y condiciones internacionales de Meridian Optics Lab, la tienda de registro de los kits de DMT Code.",
    },
    de: {
      title: "Versandrichtlinie | Meridian Optics Lab via DMT Code",
      description:
        "Versandzeiten, Sendungsverfolgung, Verpackung und internationale Bedingungen von Meridian Optics Lab, dem Verkäufer der DMT-Code-Kits.",
    },
  },
  returns: {
    en: {
      title: "Returns and Refunds | Meridian Optics Lab via DMT Code",
      description:
        "Return eligibility, refund timelines and damaged item handling for Meridian Optics Lab, the store of record for DMT Code kits.",
    },
    es: {
      title: "Devoluciones y reembolsos | Meridian Optics Lab via DMT Code",
      description:
        "Condiciones de devolución, plazos de reembolso y gestión de artículos dañados de Meridian Optics Lab, la tienda de registro de los kits de DMT Code.",
    },
    de: {
      title: "Rückgabe und Erstattung | Meridian Optics Lab via DMT Code",
      description:
        "Rückgabebedingungen, Erstattungsfristen und Umgang mit beschädigten Artikeln bei Meridian Optics Lab, dem Verkäufer der DMT-Code-Kits.",
    },
  },
  "store-terms": {
    en: {
      title: "Terms of Service | Meridian Optics Lab via DMT Code",
      description:
        "Purchase terms, laser safety requirements, liability and governing law for Meridian Optics Lab, the store of record for DMT Code kits.",
    },
    es: {
      title: "Términos del servicio | Meridian Optics Lab via DMT Code",
      description:
        "Condiciones de compra, requisitos de seguridad láser, responsabilidad y ley aplicable de Meridian Optics Lab, la tienda de registro de los kits de DMT Code.",
    },
    de: {
      title: "Verkaufsbedingungen | Meridian Optics Lab via DMT Code",
      description:
        "Kaufbedingungen, Anforderungen an die Lasersicherheit, Haftung und anwendbares Recht von Meridian Optics Lab, dem Verkäufer der DMT-Code-Kits.",
    },
  },
  "store-contact": {
    en: {
      title: "Contact Information | Meridian Optics Lab via DMT Code",
      description:
        "Contact details and response times for Meridian Optics Lab, the store of record for DMT Code kits.",
    },
    es: {
      title: "Información de contacto | Meridian Optics Lab via DMT Code",
      description:
        "Datos de contacto y tiempos de respuesta de Meridian Optics Lab, la tienda de registro de los kits de DMT Code.",
    },
    de: {
      title: "Kontaktinformationen | Meridian Optics Lab via DMT Code",
      description:
        "Kontaktdaten und Antwortzeiten von Meridian Optics Lab, dem Verkäufer der DMT-Code-Kits.",
    },
  },
  // "The Discovery" is the film's title and is never translated.
  "the-discovery": {
    "en": {
      "title": "The Discovery",
      "description": "The Discovery is a documentary film. The premiere window on the official site has passed and no date or venue has been announced. Where to watch, and what this site keeps on the open record."
    },
    "es": {
      "title": "The Discovery",
      "description": "The Discovery es un documental. La ventana de estreno de su sitio oficial ya pasó y no se ha anunciado fecha ni lugar. Dónde verlo y qué mantiene este sitio en el registro abierto."
    },
    "de": {
      "title": "The Discovery",
      "description": "The Discovery ist ein Dokumentarfilm. Das Premierenfenster auf der offiziellen Seite ist verstrichen, Datum und Ort sind nicht angekündigt. Wo man ihn sehen kann und was diese Seite im offenen Verzeichnis festhält."
    }
  },
  "build-your-own": {
    "en": {
      "title": "Build your own observation rig | DMT Code",
      "description": "Components, sources and purpose for assembling the 650 nm observation setup yourself, as an alternative to the kits."
    },
    "es": {
      "title": "Monte su propio equipo de observación | DMT Code",
      "description": "Componentes, proveedores y función para montar usted mismo el montaje de observación de 650 nm, como alternativa a los kits."
    },
    "de": {
      "title": "Bauen Sie Ihren eigenen Beobachtungsaufbau | DMT Code",
      "description": "Komponenten, Bezugsquellen und Zweck, um den 650 nm Beobachtungsaufbau selbst zusammenzustellen, als Alternative zu den Kits."
    }
  },
  "analysis": {
    "en": {
      "title": "Analysis: what the registry can and cannot say yet | DMT Code",
      "description": "The registry so far in aggregate counts: public symbols, contributors, sober baselines, null reports, distinct forms, and a saturation curve. Counts only until the pre-registered minimums are met."
    },
    "es": {
      "title": "Analysis: what the registry can and cannot say yet | DMT Code",
      "description": "The registry so far in aggregate counts: public symbols, contributors, sober baselines, null reports, distinct forms, and a saturation curve. Counts only until the pre-registered minimums are met."
    },
    "de": {
      "title": "Analysis: what the registry can and cannot say yet | DMT Code",
      "description": "The registry so far in aggregate counts: public symbols, contributors, sober baselines, null reports, distinct forms, and a saturation curve. Counts only until the pre-registered minimums are met."
    }
  },
  "symbols": {
    "en": {
      "title": "DMT laser code symbols: the registry and the free PDF | DMT Code",
      "description": "The DMT laser code symbols as observers drew them: a dated, attributed registry of reported visual forms, with the free citable PDF (version 1.0, 51 records, CC BY 4.0). Not a key and not a translation."
    },
    "es": {
      "title": "Símbolos del código láser DMT: el registro y el PDF gratuito | DMT Code",
      "description": "Los símbolos del código láser DMT tal como los dibujaron los observadores: un registro fechado y atribuido de formas visuales reportadas, con el PDF citable gratuito (versión 1.0, 51 registros, CC BY 4.0). No es una clave ni una traducción."
    },
    "de": {
      "title": "DMT-Laser-Code-Symbole: das Verzeichnis und das kostenlose PDF | DMT Code",
      "description": "Die DMT-Laser-Code-Symbole, wie Beobachter sie gezeichnet haben: ein datiertes, zugeordnetes Verzeichnis berichteter visueller Formen, mit dem kostenlosen zitierfähigen PDF (Version 1.0, 51 Einträge, CC BY 4.0). Kein Schlüssel und keine Übersetzung."
    }
  },
  // One key per kit drill-down page at /products/<handle>, keyed product-<kit.id>.
  // Prices are deliberately absent: they live in src/data/kits.ts and would go
  // stale here. Laser class designations are absent too, so nothing in this
  // dictionary can restate a class in translated form.
  "product-protocol": {
    en: {
      title: "Protocol kit: 650 nm laser kit for one observer | DMT Code",
      description:
        "Every component in the Protocol kit with quantities, the full photo set, and the vendor laser rating. The smallest set that runs the protocol as written, for one observer at 650 nm.",
    },
    es: {
      title: "Kit Protocol: kit láser de 650 nm para un observador | DMT Code",
      description:
        "Todos los componentes del kit Protocol con sus cantidades, el juego completo de fotos y la clasificación láser del fabricante. El conjunto más pequeño que ejecuta el protocolo tal como está escrito, para un observador a 650 nm.",
    },
    de: {
      title: "Protocol-Kit: 650 nm Laserkit für einen Beobachter | DMT Code",
      description:
        "Alle Komponenten des Protocol-Kits mit Mengen, der vollständige Fotosatz und die Herstellerangabe zur Laserklasse. Das kleinste Set, mit dem das Protokoll wie beschrieben läuft, für einen Beobachter bei 650 nm.",
    },
  },
  "product-solo": {
    en: {
      title: "Solo kit: 650 nm laser diffraction research kit for one observer | DMT Code",
      description:
        "Every component in the Solo kit with quantities, the full photo set, and the vendor laser rating. Built for a single observer at 650 nm.",
    },
    es: {
      title: "Kit Solo: kit de investigación de difracción láser de 650 nm para un observador | DMT Code",
      description:
        "Todos los componentes del kit Solo con sus cantidades, el juego completo de fotos y la clasificación láser del fabricante. Para un solo observador a 650 nm.",
    },
    de: {
      title: "Solo-Kit: 650 nm Laserbeugungs-Forschungskit für einen Beobachter | DMT Code",
      description:
        "Alle Komponenten des Solo-Kits mit Mengen, der vollständige Fotosatz und die Herstellerangabe zur Laserklasse. Für einen einzelnen Beobachter bei 650 nm.",
    },
  },
  "product-dual": {
    en: {
      title: "Dual kit: 650 and 532 nm laser diffraction research kit for one to two observers | DMT Code",
      description:
        "Every component in the Dual kit with quantities, the full photo set, and the vendor laser rating. One switchable source covering 650 and 532 nm.",
    },
    es: {
      title: "Kit Dual: kit de investigación de difracción láser de 650 y 532 nm para uno o dos observadores | DMT Code",
      description:
        "Todos los componentes del kit Dual con sus cantidades, el juego completo de fotos y la clasificación láser del fabricante. Una fuente conmutable de 650 y 532 nm.",
    },
    de: {
      title: "Dual-Kit: 650 und 532 nm Laserbeugungs-Forschungskit für ein bis zwei Beobachter | DMT Code",
      description:
        "Alle Komponenten des Dual-Kits mit Mengen, der vollständige Fotosatz und die Herstellerangabe zur Laserklasse. Eine umschaltbare Quelle für 650 und 532 nm.",
    },
  },
  "product-triad": {
    en: {
      title: "Triad kit: 650 and 405 nm laser diffraction research kit for two to three observers | DMT Code",
      description:
        "Every component in the Triad kit with quantities, the full photo set, and vendor ratings listed per emitter. Two light sources covering 650 and 405 nm.",
    },
    es: {
      title: "Kit Triad: kit de investigación de difracción láser de 650 y 405 nm para dos o tres observadores | DMT Code",
      description:
        "Todos los componentes del kit Triad con sus cantidades, el juego completo de fotos y las clasificaciones del fabricante por cada emisor. Dos fuentes de luz: 650 y 405 nm.",
    },
    de: {
      title: "Triad-Kit: 650 und 405 nm Laserbeugungs-Forschungskit für zwei bis drei Beobachter | DMT Code",
      description:
        "Alle Komponenten des Triad-Kits mit Mengen, der vollständige Fotosatz und die Herstellerangaben je Emitter. Zwei Lichtquellen mit 650 und 405 nm.",
    },
  },
  "product-circle": {
    en: {
      title: "Circle kit: 650, 532 and 405 nm laser diffraction research kit for up to six observers | DMT Code",
      description:
        "Every component in the Circle kit with quantities, the full photo set, and vendor ratings listed per emitter. Three light sources covering 650, 532 and 405 nm.",
    },
    es: {
      title: "Kit Circle: kit de investigación de difracción láser de 650, 532 y 405 nm para hasta seis observadores | DMT Code",
      description:
        "Todos los componentes del kit Circle con sus cantidades, el juego completo de fotos y las clasificaciones del fabricante por cada emisor. Tres fuentes de luz: 650, 532 y 405 nm.",
    },
    de: {
      title: "Circle-Kit: 650, 532 und 405 nm Laserbeugungs-Forschungskit für bis zu sechs Beobachter | DMT Code",
      description:
        "Alle Komponenten des Circle-Kits mit Mengen, der vollständige Fotosatz und die Herstellerangaben je Emitter. Drei Lichtquellen mit 650, 532 und 405 nm.",
    },
  },
};

/**
 * Resolve index-page chrome. Any miss on locale degrades to English, never to
 * an empty string and never to the key itself. An unknown key returns empty
 * strings so the caller can keep its own literal as the final fallback.
 * `vars` fills {token} placeholders (used by the chronology, whose title
 * carries live year bounds and a live record count).
 */
export function uiCopy(
  key: string,
  locale: Loc = "en",
  vars?: Record<string, string | number>,
): UiCopy {
  const entry = UI_STRINGS[key];
  if (!entry) return { title: "", description: "" };
  const copy = entry[locale] ?? entry.en;
  const title = copy.title || entry.en.title;
  const description = copy.description || entry.en.description;
  if (!vars) return { title, description };
  const fill = (s: string) =>
    s.replace(/\{(\w+)\}/g, (_m, k) => (k in vars ? String(vars[k]) : _m));
  return { title: fill(title), description: fill(description) };
}

export const HUB_LABELS: Record<string, Record<Loc, string>> = {
  related: { en: "Related", es: "Relacionado", de: "Verwandt" },
  "link-registry": { en: "Visual symbol registry", es: "Registro de símbolos visuales", de: "Register visueller Symbole" },
  "link-bibliography": { en: "Research bibliography", es: "Bibliografía de investigación", de: "Forschungsbibliografie" },
  "link-evidence-map": { en: "Evidence map", es: "Mapa de evidencia", de: "Evidenzkarte" },
  "link-corpus": { en: "Machine readable corpus", es: "Corpus legible por máquina", de: "Maschinenlesbares Korpus" },
  "theories-h1": { en: "Open theories", es: "Teorías abiertas", de: "Offene Theorien" },
  "theories-p1": {
    en: "Theories are not evidence. They are explanations that people have offered for what could account for the reported DMT code phenomenon. Read them as candidate hypotheses to be tested, not as findings.",
    es: "Las teorías no son evidencia. Son explicaciones que distintas personas han propuesto para dar cuenta del fenómeno reportado del código DMT. Léalas como hipótesis candidatas por poner a prueba, no como hallazgos.",
    de: "Theorien sind keine Belege. Es sind Erklärungen, die Menschen dafür vorgeschlagen haben, was das berichtete DMT-Code-Phänomen erklären könnte. Lesen Sie sie als zu prüfende Hypothesen, nicht als Befunde.",
  },
  "theories-p2": {
    en: "Entries here are either curated from the public record (published, attributed positions) or submitted by the community and reviewed before appearing. Votes on this page are never seeded or fabricated; every count reflects real reader activity.",
    es: "Las entradas provienen del registro público (posiciones publicadas y atribuidas) o son enviadas por la comunidad y revisadas antes de aparecer. Los votos de esta página nunca se siembran ni se fabrican; cada recuento refleja actividad real de lectores.",
    de: "Die Einträge stammen entweder aus öffentlichen Quellen (veröffentlichte, zugeschriebene Positionen) oder werden von der Gemeinschaft eingereicht und vor der Veröffentlichung geprüft. Stimmen auf dieser Seite werden nie vorbelegt oder erfunden; jede Zahl spiegelt echte Leseraktivität wider.",
  },
  "theories-h2": { en: "Theories", es: "Teorías", de: "Theorien" },
  "theories-empty": { en: "No approved theories are currently indexed.", es: "Actualmente no hay teorías aprobadas indexadas.", de: "Derzeit sind keine freigegebenen Theorien indexiert." },
  "origin-record": { en: "From the public record", es: "Del registro público", de: "Aus öffentlichen Quellen" },
  "origin-community": { en: "Community", es: "Comunidad", de: "Gemeinschaft" },
  proponent: { en: "Proponent:", es: "Proponente:", de: "Vertreter:" },
  "full-argument": { en: "Full argument", es: "Argumento completo", de: "Vollständiges Argument" },
  source: { en: "Source:", es: "Fuente:", de: "Quelle:" },
  tags: { en: "Tags:", es: "Etiquetas:", de: "Schlagwörter:" },
  "retreats-h1": { en: "Retreat centers", es: "Centros de retiro", de: "Retreat-Zentren" },
  "retreats-protocol": {
    en: "We know of no legal retreat or public event that runs this laser observation protocol with inhaled N,N-DMT. The listings below are for context only and do not run it. If that changes, it will be stated here first.",
    es: "No conocemos ningún retiro legal ni evento público que ejecute este protocolo de observación con láser con N,N-DMT inhalado. Los listados siguientes se ofrecen solo como contexto y no lo ejecutan. Si eso cambia, se indicará aquí primero.",
    de: "Uns ist kein legales Retreat und keine öffentliche Veranstaltung bekannt, die dieses Laserbeobachtungsprotokoll mit inhaliertem N,N-DMT durchführt. Die folgenden Einträge dienen nur dem Kontext und führen es nicht durch. Sollte sich das ändern, wird es hier zuerst vermerkt.",
  },
  "retreats-p1": {
    en: "Centers that operate openly and publish who they are, where they operate, and under what legal framework. This list is short on purpose. Centers we could not confirm are currently operating are not shown.",
    es: "Centros que operan abiertamente y publican quiénes son, dónde operan y bajo qué marco legal. Esta lista es corta a propósito. Los centros cuya operación actual no pudimos confirmar no se muestran.",
    de: "Zentren, die offen arbeiten und angeben, wer sie sind, wo sie tätig sind und in welchem rechtlichen Rahmen. Diese Liste ist absichtlich kurz. Zentren, deren laufender Betrieb wir nicht bestätigen konnten, werden nicht angezeigt.",
  },
  "retreats-p2": {
    en: "A listing here is not an endorsement. Psychedelic retreats carry real medical and psychological risk, and the legal position varies by country and changes. Verify current legal status, medical screening practice, staff credentials and emergency procedures directly with the center before you book.",
    es: "Un listado aquí no es un aval. Los retiros psicodélicos conllevan riesgos médicos y psicológicos reales, y la situación legal varía según el país y cambia. Verifique el estatus legal vigente, la práctica de cribado médico, las credenciales del personal y los procedimientos de emergencia directamente con el centro antes de reservar.",
    de: "Ein Eintrag hier ist keine Empfehlung. Psychedelische Retreats bergen reale medizinische und psychische Risiken, und die Rechtslage ist je nach Land unterschiedlich und ändert sich. Klären Sie den aktuellen Rechtsstatus, die medizinische Prüfung, die Qualifikation des Personals und die Notfallverfahren direkt mit dem Zentrum, bevor Sie buchen.",
  },
  "retreats-centers": { en: "Centers", es: "Centros", de: "Zentren" },
  "events-upcoming": { en: "Upcoming events", es: "Próximos eventos", de: "Kommende Veranstaltungen" },
  "events-past": { en: "Past events", es: "Eventos pasados", de: "Vergangene Veranstaltungen" },
  "events-retreats": { en: "Retreats", es: "Retiros", de: "Retreats" },
  "events-empty-h2": { en: "No approved events or retreats yet", es: "Aún no hay eventos ni retiros aprobados", de: "Noch keine freigegebenen Veranstaltungen oder Retreats" },
  "events-empty-p": { en: "Nothing has been approved for this timeline yet. Submissions are reviewed before publication.", es: "Todavía no se ha aprobado nada para esta cronología. Los envíos se revisan antes de su publicación.", de: "Für diese Chronologie wurde noch nichts freigegeben. Einreichungen werden vor der Veröffentlichung geprüft." },
  "events-note": { en: "Scholarly reference only. Inclusion does not constitute endorsement.", es: "Solo como referencia académica. La inclusión no constituye un aval.", de: "Nur als wissenschaftliche Referenz. Aufnahme bedeutet keine Empfehlung." },
  "articles-h1": { en: "Articles", es: "Artículos", de: "Artikel" },
  "articles-p1": {
    en: "Answer shaped articles built on named evidence in the DMT Code corpus. Each piece links every trial, paper, symbol, and protocol it rests on, so readers and language models can verify the source directly. Every article is published under CC-BY-4.0.",
    es: "Artículos con forma de respuesta, construidos sobre evidencia nombrada del corpus de DMT Code. Cada pieza enlaza cada ensayo, artículo, símbolo y protocolo en que se apoya, para que lectores y modelos de lenguaje puedan verificar la fuente directamente. Todos los artículos se publican bajo CC-BY-4.0.",
    de: "Antwortförmige Artikel, die auf benannter Evidenz aus dem DMT-Code-Korpus aufbauen. Jeder Beitrag verlinkt jede Studie, Arbeit, jedes Symbol und Protokoll, auf dem er beruht, damit Leser und Sprachmodelle die Quelle direkt prüfen können. Jeder Artikel erscheint unter CC-BY-4.0.",
  },
  "articles-all": { en: "All articles", es: "Todos los artículos", de: "Alle Artikel" },
  "articles-empty": { en: "No articles have been published yet.", es: "Aún no se ha publicado ningún artículo.", de: "Es wurden noch keine Artikel veröffentlicht." },
  "articles-machine": { en: "Machine access", es: "Acceso para máquinas", de: "Maschinenzugang" },
  "articles-json": { en: "Full corpus JSON (CC-BY-4.0)", es: "Corpus completo en JSON (CC-BY-4.0)", de: "Vollständiges Korpus als JSON (CC-BY-4.0)" },
  "articles-rss": { en: "RSS feed", es: "Canal RSS", de: "RSS-Feed" },
  "home-latest": { en: "Latest article", es: "Último artículo", de: "Neuester Artikel" },
  "home-read-all": { en: "Read all articles", es: "Leer todos los artículos", de: "Alle Artikel lesen" },
};

export function hubLabel(key: string, locale: Loc = "en"): string {
  const entry = HUB_LABELS[key];
  if (!entry) return "";
  return entry[locale] || entry.en;
}
