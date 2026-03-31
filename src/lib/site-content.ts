export type CampusStat = {
  value: string;
  label: string;
  detail: string;
};

export type StaffMember = {
  name: string;
  role: string;
  slug: string;
  department: string;
  departmentSlug: string;
  bio: string;
  focus: string;
  email: string;
  image: string;
  office: string;
};

export type SupportChannel = {
  title: string;
  description: string;
  contact: string;
  icon: "messages" | "graduation" | "clock";
};

export type StudentBenefit = {
  title: string;
  description: string;
};

export type Department = {
  slug: string;
  name: string;
  shortName: string;
  overview: string;
  description: string;
  lead: string;
  contact: string;
  location: string;
  programs: string[];
  highlights: string[];
};

export const campusStats: CampusStat[] = [
  {
    value: "42+",
    label: "tejribeli işgär",
    detail: "Professorlar, mentorlar we fakultet geňeşçileri talyplary goldaýar.",
  },
  {
    value: "18",
    label: "ugur we bölüm",
    detail: "Tehnologiýa, biznes, dil, media we dolandyryş ugurlary boýunça ýol görkezilýär.",
  },
  {
    value: "96%",
    label: "kanagatlanma derejesi",
    detail: "Talyp tejribesini ýeňil, düşnükli we netijeli etmek üçin optimizasiýa edildi.",
  },
  {
    value: "24/7",
    label: "akademik goldaw",
    detail: "Portal içindäki maglumatlar, ýol görkeziji bloklar we habarlaşma nokatlary elmydama taýyn.",
  },
];

export const universityStaff: StaffMember[] = [
  {
    name: "Dr. Aýna Hojageldiýewa",
    role: "Akademik ýolbaşçy",
    slug: "ayna-hojageldiyewa",
    department: "Sanly bilim merkezi",
    departmentSlug: "digital-learning",
    bio: "Talyplaryň öz ugruna laýyk kurslary saýlamagyna we okuw ýoluny meýilleşdirmäge kömek edýär.",
    focus: "Okuw strategiýasy we ugurlaşdyrma",
    email: "ayna@bilimportal.edu.tm",
    image: "/staff/ayna.svg",
    office: "A-blok, 204 otag",
  },
  {
    name: "Myrat Geldiýew",
    role: "Frontend mentor",
    slug: "myrat-geldiyew",
    department: "Programma üpjünçiligi",
    departmentSlug: "software-engineering",
    bio: "Interfeýs, responsive dizaýn we häzirki zaman web tejribesi boýunça talyplar bilen işleýär.",
    focus: "React, UI/UX we amaly taslamalar",
    email: "myrat@bilimportal.edu.tm",
    image: "/staff/myrat.svg",
    office: "Tech lab, 3-nji gat",
  },
  {
    name: "Gülşat Berdimyradowa",
    role: "Talyp işleri boýunça geňeşçi",
    slug: "gulsat-berdimyradowa",
    department: "Student success office",
    departmentSlug: "student-success",
    bio: "Täze ulanyjylara portaly ulanmagy öwredýär we gündelik okuw prosesini ýeňilleşdirýär.",
    focus: "Onboarding we goldaw hyzmatlary",
    email: "gulsat@bilimportal.edu.tm",
    image: "/staff/gulsat.svg",
    office: "Student center, 1-nji gat",
  },
  {
    name: "Begenç Orazmyradow",
    role: "Maglumat ulgamlary mugallymy",
    slug: "begenc-orazmyradow",
    department: "IT we maglumat bazalary",
    departmentSlug: "information-systems",
    bio: "Praktiki sapaklar arkaly maglumat bazasy, API we ulgamlaryň gurluşyny düşündirýär.",
    focus: "MySQL, backend esaslary",
    email: "begenc@bilimportal.edu.tm",
    image: "/staff/begenc.svg",
    office: "Data lab, 2-nji gat",
  },
  {
    name: "Maýa Annagurbanowa",
    role: "Karýera koordinatory",
    slug: "maya-annagurbanowa",
    department: "Karýera ösüş merkezi",
    departmentSlug: "career-development",
    bio: "Kurslary karýera maksatlary bilen baglanyşdyrmaga, portfoliýany ösdürmäge kömek edýär.",
    focus: "Karýera ösüşi we portfolio",
    email: "maya@bilimportal.edu.tm",
    image: "/staff/maya.svg",
    office: "Career hub, B-blok",
  },
  {
    name: "Serdar Ylýasow",
    role: "Media we kontent ýolbaşçysy",
    slug: "serdar-ylyasow",
    department: "Sanly media laboratoriýasy",
    departmentSlug: "digital-media",
    bio: "Video, faýl we tekst görnüşindäki materiallaryň düşnükli hödürlenmegine gözegçilik edýär.",
    focus: "Kontent hili we multimediýa",
    email: "serdar@bilimportal.edu.tm",
    image: "/staff/serdar.svg",
    office: "Media studio, C-blok",
  },
];

export const departments: Department[] = [
  {
    slug: "digital-learning",
    name: "Sanly bilim merkezi",
    shortName: "Digital Learning",
    overview: "Onlaýn okuw akymlary, blended learning we akademik meýilleşdiriş boýunça öňdebaryjy merkez.",
    description:
      "Bu merkez kurs gurluşy, talyp tejribesi, sanly materiallaryň hili we öwreniş akymynyň strategiýasy boýunça işleýär.",
    lead: "Dr. Aýna Hojageldiýewa",
    contact: "digital@bilimportal.edu.tm",
    location: "A-blok, 2-nji gat",
    programs: [
      "Academic planning",
      "Learning design",
      "Digital pedagogy",
    ],
    highlights: [
      "Täze kurslary talyp ýoluna laýyk strukturalaýar",
      "Sapaklaryň mazmunyny düşnükli bloklara bölýär",
      "Portal UX bilen akademik tejribäni birleşdirýär",
    ],
  },
  {
    slug: "software-engineering",
    name: "Programma üpjünçiligi bölümi",
    shortName: "Software Engineering",
    overview: "Frontend, full-stack we önüm derejesindäki interfeýs çözgütleri boýunça amaly ugur.",
    description:
      "Bu bölüm häzirki zaman web tehnologiýalary, UI/UX tejribesi, komponent arhitekturasy we amaly taslamalar boýunça talyplary taýýarlaýar.",
    lead: "Myrat Geldiýew",
    contact: "software@bilimportal.edu.tm",
    location: "Tech lab, 3-nji gat",
    programs: ["Frontend engineering", "UI systems", "Product development"],
    highlights: [
      "Responsive we erişilebilir interfeýs gurallary",
      "Real taslamalar bilen portfolio taýýarlygy",
      "React we component-driven workflow",
    ],
  },
  {
    slug: "information-systems",
    name: "IT we maglumat bazalary",
    shortName: "Information Systems",
    overview: "Maglumat bazalary, API arhitekturasy we maglumat akymlary boýunça güýçli tehniki baza.",
    description:
      "Bu ugur maglumat saklaýyş, backend ulgamlar, maglumat howpsuzlygy we praktikada ulanylýan hyzmat gurluşlaryna gönükdirilýär.",
    lead: "Begenç Orazmyradow",
    contact: "datasystems@bilimportal.edu.tm",
    location: "Data lab, 2-nji gat",
    programs: ["Database systems", "Backend services", "API integration"],
    highlights: [
      "MySQL bilen praktiki modelleme",
      "Real API we admin prosesleri bilen tejribe",
      "Talyp taslamalary üçin doly backend esaslary",
    ],
  },
  {
    slug: "student-success",
    name: "Talyp ösüş we goldaw merkezi",
    shortName: "Student Success",
    overview: "Onboarding, talyp goldawy we gündelik okuw tejribesini ýeňilleşdirýän merkez.",
    description:
      "Täze ulanyjylary garşy almakdan başlap, portal arkaly talyplaryň özüni ynamly duýmagyna çenli ähli goldaw akymlary şu ýerde jemlenýär.",
    lead: "Gülşat Berdimyradowa",
    contact: "success@bilimportal.edu.tm",
    location: "Student center, 1-nji gat",
    programs: ["Orientation", "Student support", "Advising"],
    highlights: [
      "Täze ulanyjylara çalt onboarding",
      "Gündelik meseleler üçin göni goldaw",
      "Portalda düşnükli ugur görkeziji mazmun",
    ],
  },
  {
    slug: "career-development",
    name: "Karýera ösüş merkezi",
    shortName: "Career Development",
    overview: "Kurslary karýera maksatlary bilen baglanyşdyrýan we portfolio ösüşini güýçlendirýän hyzmat.",
    description:
      "Bu merkez talyplara öz ugruny saýlamak, amaly taslamalar toplamak we professional ösüş ýoluny düzmek boýunça kömek edýär.",
    lead: "Maýa Annagurbanowa",
    contact: "career@bilimportal.edu.tm",
    location: "B-blok, 1-nji gat",
    programs: ["Career planning", "Portfolio coaching", "Industry readiness"],
    highlights: [
      "Kurs saýlawy bilen karýera maksadyny baglanyşdyrýar",
      "CV we portfolio maslahatlary berýär",
      "Talyplary amaly dünýä taýýarlýar",
    ],
  },
  {
    slug: "digital-media",
    name: "Sanly media laboratoriýasy",
    shortName: "Digital Media",
    overview: "Video, faýl we tekst kontentiniň hili, görkezilişi we multimediýa tejribesi boýunça ýöriteleşen laboratorýa.",
    description:
      "Bu laboratoriýa kurs materiallarynyň wizual hili, media taýýarlygy we dürli mazmun görnüşleriniň ulanyjy üçin ýeňil görkezilmegine jogap berýär.",
    lead: "Serdar Ylýasow",
    contact: "media@bilimportal.edu.tm",
    location: "C-blok, media studio",
    programs: ["Media production", "Content systems", "Visual storytelling"],
    highlights: [
      "Video we faýl görnüşli sapaklaryň hiline gözegçilik edýär",
      "Portal içinde multimediýa akymyny güýçlendirýär",
      "Tekst mazmunynyň okalşyny we gurluşyny gowulandyrýar",
    ],
  },
];

export const supportChannels: SupportChannel[] = [
  {
    title: "Maslahat merkezi",
    description: "Kurs saýlawy, meýilnama düzmek we akademik soraglar üçin fakultet goldawy.",
    contact: "consult@bilimportal.edu.tm",
    icon: "graduation",
  },
  {
    title: "Talyp hyzmatlary",
    description: "Hasap, ýazylmak, giriş ýa-da profil bilen bagly gündelik meseleler üçin çalt kömek.",
    contact: "+993 12 00-11-22",
    icon: "messages",
  },
  {
    title: "Okuw koordinasiýasy",
    description: "Ders tertibi, material görnüşleri we sapak gidişi barada yzygiderli ýol görkeziji maglumat.",
    contact: "Du-Si 08:00 - 20:00",
    icon: "clock",
  },
];

export const studentBenefits: StudentBenefit[] = [
  {
    title: "Düşnükli ýol görkeziji interfeýs",
    description: "Esasy maglumatlar, esasy düwmeler we zerur hereketler ilkinji bakyşda görünýär.",
  },
  {
    title: "Her enjam üçin sazlanan gurluş",
    description: "Telefon, planşet we uly ekranlarda mazmun birmeňzeş tertipli we amatly görkezilýär.",
  },
  {
    title: "Uniwersitet ruhuna laýyk mazmun",
    description: "Portal diňe boş kartlar däl, eýsem fakultetler, işgärler we okuw goldawy bilen baýlaşdyryldy.",
  },
  {
    title: "Talyp üçin peýdaly boş ýagdaýlar",
    description: "Kurs ýa-da ýazylma ýok wagty ulanyja indiki ädimleri görkezýän düşnükli bloklar görkezilýär.",
  },
];

export function getDepartmentBySlug(slug: string) {
  return departments.find((department) => department.slug === slug) ?? null;
}
