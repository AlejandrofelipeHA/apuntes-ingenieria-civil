// =========================================================================
//  ARCHIVO DE TEXTOS, FOTOS, VIDEOS Y REDES (EDITABLE EN BLOC DE NOTAS)
// =========================================================================

window.MI_CONFIG = {
  nombreCompleto: "Alejandro José Felipe Huaranga Alan",
  etiquetaArriba: "INGENIERÍA CIVIL · UTP · PORTAFOLIO & REPOSITORIO GRATUITO",
  tituloGrande: "Planos, Apuntes y Proyectos de Ingeniería Civil",
  descripcionPortada: "Planos en AutoCAD Civil 3D, QGIS y Fotogrametría, cursos universitarios ordenados por sílabo (114 PDFs gratis), fotografías de campo y asesorías técnicas.",
  fotoHero: "previews/alejandro_estacion_total.jpg",

  // WHATSAPP DE ASESORÍAS
  usuarioWhatsapp: "@Huarang_Acad",
  linkWhatsapp: "https://wa.me/Huarang_Acad?text=Hola%20Alejandro%2C%20vi%20tus%20planos%20y%20portafolio%20de%20Ingenier%C3%ADa%20Civil%20y%20quisiera%20consultar%20por%20una%20asesor%C3%ADa%20o%20plano.",

  // ZONA DE REDES SOCIALES (EDITA TUS ENLACES AQUÍ)
  redesSociales: [
    { nombre: "WhatsApp Business", usuario: "@Huarang_Acad", url: "https://wa.me/Huarang_Acad?text=Hola%20Alejandro%2C%20vi%20tus%20planos%20y%20portafolio%20de%20Ingenier%C3%ADa%20Civil%20y%20quisiera%20consultar%20por%20una%20asesor%C3%ADa%20o%20plano.", color: "#059669" },
    { nombre: "YouTube · Tu profe Felipe", usuario: "@TuprofeFelipe", url: "https://www.youtube.com/@TuprofeFelipe", color: "#dc2626" },
    { nombre: "GitHub", usuario: "@AlejandrofelipeHA", url: "https://github.com/AlejandrofelipeHA", color: "#1e293b" },
    { nombre: "Scribd", usuario: "Documentos UTP", url: "https://es.scribd.com/", color: "#0284c7" },
    { nombre: "Studocu", usuario: "Apuntes Gratis", url: "https://www.studocu.com/pe", color: "#2563eb" }
  ],

  // FOTOS DE PROYECTOS UNIVERSITARIOS Y PRIVADOS (AGREGA MÁS FOTOS AQUÍ)
  fotosProyectos: [
    {
      tipo: "privado",
      etiqueta: "TRABAJO DE CAMPO · PRIVADO",
      titulo: "Levantamiento Topográfico con Estación Total",
      descripcion: "Replanteo y levantamiento planimétrico-altimétrico de precisión en campo.",
      imagen: "previews/alejandro_estacion_total.jpg"
    },
    {
      tipo: "universitario",
      etiqueta: "GEOMÁTICA · PROYECTO FINAL",
      titulo: "Vuelo Fotogramétrico con Dron — Bocatoma Monsefú–Reque",
      descripcion: "Captura aérea RPAS para generación de ortomosaico y modelos digitales de elevación (10 ha).",
      imagen: "geomatica_assets/dron/foto_dron_1.jpg",
      enlace: "geomatica.html"
    },
    {
      tipo: "universitario",
      etiqueta: "GEOMÁTICA · INFRAESTRUCTURA HIDRÁULICA",
      titulo: "Canal Principal y Zona Agrícola — Toma Aérea DJI",
      descripcion: "Registro aéreo georreferenciado con puntos de control geodésico PG-01 y PG-02.",
      imagen: "geomatica_assets/dron/foto_dron_2.jpg",
      enlace: "geomatica.html"
    },
    {
      tipo: "privado",
      etiqueta: "AUTOCAD · OBRA CIVIL",
      titulo: "Plano de Ubicación, Localización y Corte de Vereda",
      descripcion: "Elaboración de expediente técnico gráfico Esc. 1/500 y 1/20 con especificaciones de resane.",
      imagen: "previews/CONSTRUCCION_-_Plano_Ubicacion_y_Corte_Vereda_-_Alejandro_Huaranga.jpg"
    },
    {
      tipo: "universitario",
      etiqueta: "GEOMÁTICA · ORTOFOTO Y DEM",
      titulo: "Vista Panorámica del Área de Estudio (Dron DJI)",
      descripcion: "Insumo base para el procesamiento en Agisoft Metashape y cartografía en QGIS.",
      imagen: "geomatica_assets/dron/foto_dron_3.jpg",
      enlace: "geomatica.html"
    },
    {
      tipo: "universitario",
      etiqueta: "GEOMÁTICA · CANAL DE RIEGO",
      titulo: "Trazo de Infraestructura Hidráulica desde Dron",
      descripcion: "Verificación de alineamiento y secciones transversales en campo.",
      imagen: "geomatica_assets/dron/foto_dron_4.jpg",
      enlace: "geomatica.html"
    }
  ],

  // VIDEOS PROPIOS EN YOUTUBE — CANAL "Tu profe Felipe" (@TuprofeFelipe)
  // Puedes agregar más cursos/listas cambiando "curso" (la web crea los filtros sola!)
  videosYoutube: [
    {
      titulo: "Función cuadrática, raíz cuadrada y valor absoluto",
      curso: "Cálculo I · UTP",
      url: "https://youtu.be/GaNz6MJ73_U"
    },
    {
      titulo: "Funciones, Dominio y Rango — Cálculo I UTP",
      curso: "Cálculo I · UTP",
      url: "https://youtu.be/h8svlew3rRo"
    },
    {
      titulo: "Definición de Derivadas y Tablas — Cálculo I UTP",
      curso: "Cálculo I · UTP",
      url: "https://youtu.be/JziuoZtV0pg"
    },
    {
      titulo: "Derivadas Trigonométricas, Regla de la Cadena e Implícitas",
      curso: "Cálculo I · UTP",
      url: "https://youtu.be/G06NuSPe0Ck"
    }
  ],

  // PLANOS DEL CARRUSEL
  planos: [
  {
    "title": "Plano de Ubicación, Localización y Corte de Vereda (Esc. 1/500 · 1/20)",
    "course": "CONSTRUCCIÓN",
    "featured": true,
    "eyebrow": "AUTOCAD · URBANISMO Y OBRA CIVIL",
    "tag": "AutoCAD · Esc. 1/500 & 1/20",
    "subtitle": "Plano técnico completo con localización (1/2000), ubicación (1/500), planta de rotura de pavimento, corte A-A (1/20), vista 3D y especificaciones de resane.",
    "preview": "previews/CONSTRUCCION_-_Plano_Ubicacion_y_Corte_Vereda_-_Alejandro_Huaranga.jpg",
    "pdfUrl": "pdfs/CONSTRUCCION/CONSTRUCCION_-_Plano_Ubicacion_y_Corte_Vereda_-_Alejandro_Huaranga.pdf",
    "sizeMB": "0.46"
  },
  {
    "title": "Proyecto Final — Plano A1 de Topografía y Perfil Longitudinal",
    "course": "GEOMÁTICA",
    "featured": true,
    "eyebrow": "PROYECTO FINAL · AUTOCAD CIVIL 3D · FORMATO A1",
    "tag": "Civil 3D · A1 · Canal Derivación Monsefú",
    "subtitle": "Levantamiento topográfico integral del Canal de Derivación Monsefú (Bocatoma Reque), curvas de nivel, perfil longitudinal (0+000 a 0+500) y secciones transversales.",
    "preview": "previews/GEOMATICA_-_Plano_A1_Topografia_Proyecto_Final_-_Alejandro_Huaranga.jpg",
    "pdfUrl": "pdfs/GEOMATICA/GEOMATICA_-_Plano_A1_Topografia_Proyecto_Final_-_Alejandro_Huaranga.pdf",
    "sizeMB": "35.63"
  },
  {
    "title": "Proyecto Final — Plano A1 de Planimetría con Ortofoto",
    "course": "GEOMÁTICA",
    "featured": true,
    "eyebrow": "PROYECTO FINAL · FOTOGRAMETRÍA CON DRON · FORMATO A1",
    "tag": "Civil 3D · Fotogrametría · A1",
    "subtitle": "Planimetría georreferenciada de 10 ha sobre ortomosaico aéreo con puntos geodésicos de control (PG-01, PG-02), infraestructura hidráulica y leyenda técnica.",
    "preview": "previews/GEOMATICA_-_Plano_A1_Planimetria_Proyecto_Final_-_Alejandro_Huaranga.jpg",
    "pdfUrl": "pdfs/GEOMATICA/GEOMATICA_-_Plano_A1_Planimetria_Proyecto_Final_-_Alejandro_Huaranga.pdf",
    "sizeMB": "51.93"
  },
  {
    "title": "Lab 05 — Plano A1 de Modelos Digitales de Elevación (DEM)",
    "course": "GEOMÁTICA",
    "featured": true,
    "eyebrow": "LABORATORIO 05 · QGIS & ANÁLISIS ESPACIAL · FORMATO A1",
    "tag": "QGIS · DEM · Hipsometría · A1",
    "subtitle": "Procesamiento cartográfico de Modelos Digitales de Elevación (DEM), análisis de pendientes, sombras del relieve y clasificación altimétrica en lámina A1.",
    "preview": "previews/GEOMATICA_-_Plano_A1_Modelos_Digitales_Elevacion_DEM_-_Alejandro_Huaranga.jpg",
    "pdfUrl": "pdfs/GEOMATICA/GEOMATICA_-_Plano_A1_Modelos_Digitales_Elevacion_DEM_-_Alejandro_Huaranga.pdf",
    "sizeMB": "23.31"
  },
  {
    "title": "Lab 02 — Plano Topográfico Final (Sector Monterrico)",
    "course": "GEOMÁTICA",
    "featured": true,
    "eyebrow": "LABORATORIO 02 · ESTACIÓN TOTAL & CIVIL 3D · FORMATO A1",
    "tag": "Civil 3D · Estación Total · A1",
    "subtitle": "Plano topográfico completo de la Urbanización Monterrico (0.682 ha): curvas de nivel, poligonal cerrada, perfiles de calles y cuadro de coordenadas UTM WGS-84.",
    "preview": "previews/GEOMATICA_-_Plano_Topografico_Monterrico_Final_-_Alejandro_Huaranga.jpg",
    "pdfUrl": "pdfs/GEOMATICA/GEOMATICA_-_Plano_Topografico_Monterrico_Final_-_Alejandro_Huaranga.pdf",
    "sizeMB": "1.36"
  },
  {
    "title": "Proyecto Final — Plano Clave A1 (Distribución de Láminas)",
    "course": "GEOMÁTICA",
    "featured": false,
    "eyebrow": "PROYECTO FINAL · PLANO CLAVE A1",
    "tag": "Civil 3D · A1",
    "subtitle": "Plano clave general y zonificación completa del levantamiento geodésico y fotogramétrico.",
    "preview": "previews/GEOMATICA_-_Plano_A1_Clave_Proyecto_Final_-_Alejandro_Huaranga.jpg",
    "pdfUrl": "pdfs/GEOMATICA/GEOMATICA_-_Plano_A1_Clave_Proyecto_Final_-_Alejandro_Huaranga.pdf",
    "sizeMB": "14.94"
  },
  {
    "title": "Proyecto Final — Plano A2 de Localización y Ubicación",
    "course": "GEOMÁTICA",
    "featured": false,
    "eyebrow": "PROYECTO FINAL · GIS & AUTOCAD · FORMATO A2",
    "tag": "GIS · AutoCAD · A2",
    "subtitle": "Mapas departamental, provincial y distrital, accesibilidad vial y cuadro de coordenadas UTM.",
    "preview": "previews/GEOMATICA_-_Plano_A2_Localizacion_y_Ubicacion_-_Alejandro_Huaranga.jpg",
    "pdfUrl": "pdfs/GEOMATICA/GEOMATICA_-_Plano_A2_Localizacion_y_Ubicacion_-_Alejandro_Huaranga.pdf",
    "sizeMB": "21.11"
  },
  {
    "title": "Lab 01 — Plano A1 de BMs Geodésicos (Monterrico 1:500)",
    "course": "GEOMÁTICA",
    "featured": false,
    "eyebrow": "LABORATORIO 01 · GEODESIA · FORMATO A1",
    "tag": "Geodesia · A1 · 1:500",
    "subtitle": "Red de puntos de control geodésico (BMs) en Monterrico con coordenadas UTM y ficha técnica.",
    "preview": "previews/GEOMATICA_-_Plano_A1_BMs_Monterrico_1-500_-_Alejandro_Huaranga.jpg",
    "pdfUrl": "pdfs/GEOMATICA/GEOMATICA_-_Plano_A1_BMs_Monterrico_1-500_-_Alejandro_Huaranga.pdf",
    "sizeMB": "2.68"
  },
  {
    "title": "Lab 01 — Plano A2 de Ubicación y Localización (Monterrico 1:500)",
    "course": "GEOMÁTICA",
    "featured": false,
    "eyebrow": "LABORATORIO 01 · AUTOCAD · FORMATO A2",
    "tag": "AutoCAD · A2 · 1:500",
    "subtitle": "Plano de ubicación y localización a escala 1:500 con normativa NTP 833.",
    "preview": "previews/GEOMATICA_-_Plano_A2_Ubicacion_Monterrico_1-500_-_Alejandro_Huaranga.jpg",
    "pdfUrl": "pdfs/GEOMATICA/GEOMATICA_-_Plano_A2_Ubicacion_Monterrico_1-500_-_Alejandro_Huaranga.pdf",
    "sizeMB": "1.30"
  },
  {
    "title": "Proyecto Final — Ficha de Punto Geodésico PG-02 (Reque-Monsefú)",
    "course": "GEOMÁTICA",
    "featured": false,
    "eyebrow": "PROYECTO FINAL · FICHA GEODÉSICA",
    "tag": "Geodesia · WGS-84",
    "subtitle": "Ficha técnica de monumentación y coordenadas WGS-84 / UTM 17S del punto geodésico PG-02.",
    "preview": "previews/GEOMATICA_-_Plano_PG-02_Bocatoma_Reque_Monsefu_-_Alejandro_Huaranga.jpg",
    "pdfUrl": "pdfs/GEOMATICA/GEOMATICA_-_Plano_PG-02_Bocatoma_Reque_Monsefu_-_Alejandro_Huaranga.pdf",
    "sizeMB": "1.20"
  }
]
};
