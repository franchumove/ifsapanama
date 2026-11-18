const fs = require('fs');
const path = require('path');

// We will build projects.ts by inspecting the ACTUAL files existing in client/public/images/projects/{folder}
const dump = require('./excel_proyectos_dump.json');

function cleanText(t) {
  if (!t) return "";
  return t
    .replace(/\r\n/g, ' ')
    .replace(/\n/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/&amp;/g, '&')
    .trim();
}

const projectDefinitions = [
  // === INFRAESTRUCTURA (1-13) ===
  {
    order: 1,
    category: "obra-civil",
    typeLabel: "INFRAESTRUCTURA OBRA CIVIL",
    title: "AMPLIACIÓN VIAL - DESVÍO DE PILA E 11",
    slug: "dise-o-calculo-y-construccion-de-desvio-pila-e-11",
    excelRow: 42,
    folder: "dise-o-calculo-y-construccion-de-desvio-pila-e-11"
  },
  {
    order: 2,
    category: "obra-civil",
    typeLabel: "INFRAESTRUCTURA OBRA CIVIL",
    title: "ESTACIONAMIENTOS NESTLÉ",
    slug: "estacionamiento-nestle",
    excelRow: 40,
    folder: "estacionamiento-nestle"
  },
  {
    order: 3,
    category: "obra-civil",
    typeLabel: "INFRAESTRUCTURA OBRA CIVIL",
    title: "ENROCADO DE PROTECCIÓN Y COLECTORA",
    slug: "enrocado-de-proteccion-de-colectora",
    excelRow: 10,
    folder: "enrocado-de-proteccion-de-colectora",
    mainPhotoNum: 4 // Foto 4 como principal
  },
  {
    order: 4,
    category: "obra-civil",
    typeLabel: "INFRAESTRUCTURA OBRA CIVIL",
    title: "MURO CONTENCIÓN NESTLÉ",
    slug: "dise-o-calculo-y-construccion-muro-de-contencion",
    excelRow: 39,
    folder: "dise-o-calculo-y-construccion-muro-de-contencion"
  },
  {
    order: 5,
    category: "obra-civil",
    typeLabel: "INFRAESTRUCTURA OBRA CIVIL",
    title: "ESTACIÓN BOMBEO NESTLÉ",
    slug: "estacion-de-bombeo-nestle",
    excelRow: 30,
    folder: "estacion-de-bombeo-nestle"
  },
  {
    order: 6,
    category: "obra-civil",
    typeLabel: "INFRAESTRUCTURA OBRA CIVIL",
    title: "BORDILLO LÍNEA 2 DE METRO",
    slug: "bordillos-linea-2-de-metro",
    excelRow: 8,
    folder: "bordillos-linea-2-de-metro",
    mainPhotoNum: 4 // Foto 4 como principal
  },
  {
    order: 7,
    category: "obra-civil",
    typeLabel: "INFRAESTRUCTURA OBRA CIVIL",
    title: "CASETAS DE GUARDIA",
    slug: "casetas-de-guardia",
    excelRow: 6,
    folder: "casetas-de-guardia"
  },
  {
    order: 8,
    category: "obra-civil",
    typeLabel: "INFRAESTRUCTURA OBRA CIVIL",
    title: "CERCA SUEZ",
    slug: "cerca-suez",
    excelRow: 18,
    folder: "cerca-suez"
  },
  {
    order: 9,
    category: "obra-civil",
    typeLabel: "INFRAESTRUCTURA OBRA CIVIL",
    title: "LAVALLANTAS",
    slug: "lavallantas-consorcio-panama-cuarto-puente",
    excelRow: 38,
    folder: "lavallantas-consorcio-panama-cuarto-puente"
  },
  {
    order: 10,
    category: "obra-civil",
    typeLabel: "INFRAESTRUCTURA OBRA CIVIL",
    title: "LIPP-ANILLO CILÍNDRICO EN TANQUE DIGESTOR",
    slug: "lipp",
    excelRow: 15,
    folder: "lipp"
  },
  {
    order: 11,
    category: "obra-civil",
    typeLabel: "INFRAESTRUCTURA OBRA CIVIL",
    title: "MACIZOS DE DESGASIFICACIÓN",
    slug: "macizos-desgacificacion",
    excelRow: 16,
    folder: "macizos-desgacificacion",
    excludeNums: [1] // Quitar foto 1
  },
  {
    order: 12,
    category: "obra-civil",
    typeLabel: "INFRAESTRUCTURA OBRA CIVIL",
    title: "REHABILITACIÓN U PANAM",
    slug: "rehabilitacion-u-panama",
    excelRow: null,
    manual: {
      client: "UNIVERSIDAD DE PANAMÁ",
      location: "CAMPUS UNIVERSITARIO, PANAMÁ",
      scope: "Trabajos de rehabilitación estructural, albañilería, adecuaciones civiles y mantenimiento general de infraestructura universitaria."
    },
    folder: "rehabilitacion-u-panama"
  },
  {
    order: 13,
    category: "obra-civil",
    typeLabel: "INFRAESTRUCTURA OBRA CIVIL",
    title: "REPOSICIÓN DE LOSAS",
    slug: "reposicion-de-losas",
    excelRow: 25,
    folder: "reposicion-de-losas"
  },

  // === PROYECTOS DE DESARROLLO MENOR (14-17) ===
  {
    order: 14,
    category: "obra-civil",
    typeLabel: "DESARROLLO MENOR",
    isDesarrolloMenor: true,
    title: "BORDILLO ANDENES SUEZ",
    slug: "bordillos-andenes-suez-international",
    excelRow: 22,
    folder: "bordillos-andenes-suez-international"
  },
  {
    order: 15,
    category: "obra-civil",
    typeLabel: "DESARROLLO MENOR",
    isDesarrolloMenor: true,
    title: "PARADAS DE BUS",
    slug: "parada-de-bus",
    excelRow: 11,
    folder: "parada-de-bus"
  },
  {
    order: 16,
    category: "obra-civil",
    typeLabel: "DESARROLLO MENOR",
    isDesarrolloMenor: true,
    title: "SKID DE BUNKER",
    slug: "skid-de-bunker",
    excelRow: 27,
    folder: "skid-de-bunker"
  },
  {
    order: 17,
    category: "obra-civil",
    typeLabel: "DESARROLLO MENOR",
    isDesarrolloMenor: true,
    title: "CERCA PERIMETRAL LÍNEA 2 DE METRO",
    slug: "cerca-perimtreal-linea-2-de-metro",
    excelRow: 9,
    folder: "cerca-perimtreal-linea-2-de-metro"
  },

  // === REDES (1-4) ===
  {
    order: 18,
    category: "redes",
    typeLabel: "INFRAESTRUCTURA REDES",
    title: "VIGADUCTOS Y CANALIZACIONES ELÉCTRICAS",
    slug: "vigaductos-electricos",
    excelRow: 12,
    folder: "vigaductos-electricos"
  },
  {
    order: 19,
    category: "redes",
    typeLabel: "INFRAESTRUCTURA REDES",
    title: "DISEÑO, CÁLCULO Y CONSTRUCCIÓN DE RED DE RIEGO",
    slug: "red-de-riego",
    excelRow: 24,
    folder: "red-de-riego"
  },
  {
    order: 20,
    category: "redes",
    typeLabel: "INFRAESTRUCTURA REDES",
    title: "DISEÑO, CÁLCULO Y CONSTRUCCIÓN DE RED CONTRAINCENDIOS",
    slug: "dise-o-calculo-y-construccion-red-contraincendios",
    excelRow: 14,
    folder: "dise-o-calculo-y-construccion-red-contraincendios",
    excludeNums: [2, 3] // Quitar fotos 2 y 3
  },
  {
    order: 21,
    category: "redes",
    typeLabel: "INFRAESTRUCTURA REDES",
    title: "CONSTRUCCIÓN RED DE AGUA POTABLE Y ACOMETIDA",
    slug: "red-agua-potable-y-acometida",
    excelRow: 36,
    customGallery: [
      "/images/projects/acometida-agua-potable/acometida-agua-potable-1.jpg",
      "/images/projects/acometida-agua-potable/acometida-agua-potable-2.jpg",
      "/images/projects/acometida-agua-potable/acometida-agua-potable-3.jpg",
      "/images/projects/acometida-agua-potable/acometida-agua-potable-4.jpg",
      "/images/projects/red-agua-potable-y-sanitaria/red-agua-potable-y-sanitaria-1.jpg",
      "/images/projects/red-agua-potable-y-sanitaria/red-agua-potable-y-sanitaria-2.jpg",
      "/images/projects/red-agua-potable-y-sanitaria/red-agua-potable-y-sanitaria-3.jpg",
      "/images/projects/red-agua-potable-y-sanitaria/red-agua-potable-y-sanitaria-4.jpg"
    ]
  },

  // === INFRAESTRUCTURA INDUSTRIAL (1-4) ===
  {
    order: 22,
    category: "industrial",
    typeLabel: "INFRAESTRUCTURA INDUSTRIAL",
    title: "DISEÑO Y CONSTRUCCIÓN DE GALERA",
    slug: "smartbrix",
    excelRow: 5,
    folder: "smartbrix"
  },
  {
    order: 23,
    category: "industrial",
    typeLabel: "INFRAESTRUCTURA INDUSTRIAL",
    title: "PASARELAS Y MTO DE ESCALERAS",
    slug: "pasarelas-y-mant-escaleras",
    excelRow: 32,
    folder: "pasarelas-y-mant-escaleras"
  },
  {
    order: 24,
    category: "industrial",
    typeLabel: "INFRAESTRUCTURA INDUSTRIAL",
    title: "MTO CÁMARA DE REP MODULAR Y DIGESTORES",
    slug: "mto-camara-rep-modular-y-digestores",
    excelRow: 43,
    isNew: true,
    manualThumbnail: "/images/hero-construction.png"
  },
  {
    order: 25,
    category: "industrial",
    typeLabel: "INFRAESTRUCTURA INDUSTRIAL",
    title: "MTO DE CUBIERTAS",
    slug: "mto-de-cubiertas",
    excelRow: 44,
    folder: "mto-de-cubiertas"
  },

  // === SERVICIOS ESPECIALES (1-2) ===
  {
    order: 26,
    category: "especiales",
    typeLabel: "SERVICIOS ESPECIALES",
    title: "INSTALACIÓN E IZAJE DE UNIDADES CONDENSADORAS",
    slug: "refrivialpa",
    excelRow: 33,
    folder: "refrivialpa",
    excludeNums: [3] // Quitar foto 3
  },
  {
    order: 27,
    category: "especiales",
    typeLabel: "SERVICIOS ESPECIALES",
    title: "MONTAJE DE ESTRUCTURAS",
    slug: "metaldeza",
    excelRow: 34,
    folder: "metaldeza"
  }
];

function getExcelData(rowIdx) {
  if (!rowIdx) return null;
  const targetRow = dump.find(r => {
    const k = Object.keys(r)[0];
    const rowNum = parseInt(k.replace(/^[A-Z]+/, ''), 10);
    return rowNum === rowIdx;
  });
  if (!targetRow) return null;
  const keys = Object.keys(targetRow);
  const b = cleanText(targetRow[keys.find(k => k.startsWith('B'))]);
  const c = cleanText(targetRow[keys.find(k => k.startsWith('C'))]);
  const d = cleanText(targetRow[keys.find(k => k.startsWith('D'))]);
  const h = cleanText(targetRow[keys.find(k => k.startsWith('H'))]);
  return { title: b, scope: c, location: d, client: h };
}

const finalProjects = [];

projectDefinitions.forEach(def => {
  const ex = getExcelData(def.excelRow);
  
  const client = (ex && ex.client) || (def.manual && def.manual.client) || "IFSA PANAMÁ";
  const location = (ex && ex.location) || (def.manual && def.manual.location) || "PANAMÁ";
  const scopeText = (ex && ex.scope) || (def.manual && def.manual.scope) || "Alcance técnico según especificaciones de ingeniería y requerimientos de obra.";
  
  const scopeArray = [scopeText];

  let gallery = [];
  let thumbnail = "";

  if (def.customGallery) {
    gallery = def.customGallery;
    thumbnail = gallery[0];
  } else if (def.folder) {
    const dirOnDisk = path.join('client', 'public', 'images', 'projects', def.folder);
    if (fs.existsSync(dirOnDisk)) {
      const files = fs.readdirSync(dirOnDisk)
        .filter(f => f.endsWith('.jpg') || f.endsWith('.jpeg') || f.endsWith('.png'));

      // Sort files numerically if possible
      files.sort((a, b) => {
        const numA = parseInt((a.match(/-(\d+)\./) || [0, 0])[1], 10);
        const numB = parseInt((b.match(/-(\d+)\./) || [0, 0])[1], 10);
        return numA - numB;
      });

      let rawImgs = files.map(f => `/images/projects/${def.folder}/${f}`);

      // Filter out excluded numbers
      if (def.excludeNums) {
        rawImgs = rawImgs.filter(img => {
          const m = img.match(/-(\d+)\./);
          const n = m ? parseInt(m[1], 10) : 0;
          return !def.excludeNums.includes(n);
        });
      }

      if (def.mainPhotoNum) {
        const mainPath = `/images/projects/${def.folder}/${def.folder}-${def.mainPhotoNum}.jpg`;
        const foundMain = rawImgs.find(img => img === mainPath);
        if (foundMain) {
          const rest = rawImgs.filter(img => img !== mainPath);
          gallery = [mainPath, ...rest];
        } else {
          gallery = rawImgs;
        }
      } else {
        gallery = rawImgs;
      }
      thumbnail = gallery[0] || "/images/hero-construction.png";
    }
  } else if (def.isNew) {
    thumbnail = def.manualThumbnail || "/images/hero-construction.png";
    gallery = [];
  }

  finalProjects.push({
    title: def.title,
    slug: def.slug,
    client: client,
    category: def.category,
    typeLabel: def.typeLabel,
    isDesarrolloMenor: Boolean(def.isDesarrolloMenor),
    location: location,
    thumbnail: thumbnail,
    gallery: gallery,
    challenge: "",
    solution: "",
    scope: scopeArray,
    outcome: "Proyecto ejecutado conforme a especificaciones técnicas y estándares de calidad.",
    tags: [def.category]
  });
});

console.log(`Generated ${finalProjects.length} projects perfectly synced with disk.`);

const outputCode = `import type { Project } from "@shared/schema";

export const projects: (Project & { isDesarrolloMenor?: boolean })[] = ${JSON.stringify(finalProjects, null, 2)};

export const projectCategories = [
  { value: "obra-civil", label: "INFRAESTRUCTURA" },
  { value: "redes", label: "REDES" },
  { value: "industrial", label: "INFRAESTRUCTURA INDUSTRIAL" },
  { value: "especiales", label: "SERVICIOS ESPECIALES" },
] as const;
`;

fs.writeFileSync('client/src/data/projects.ts', outputCode, 'utf8');
console.log('Saved client/src/data/projects.ts successfully!');
