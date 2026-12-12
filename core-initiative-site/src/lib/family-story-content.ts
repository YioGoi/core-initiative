import type { Locale } from "@core-initiative/common/config";

type Chapter = { title: string; paragraphs: string[] };
type Decision = { title: string; text: string };
interface FamilyStoryCopy {
  meta: { title: string; description: string };
  name: string;
  breadcrumb: string;
  label: string;
  title: string;
  intro: string;
  note: string;
  contents: string;
  chapters: [Chapter, Chapter];
  map: { title: string; text: string; visit: string; caption: string };
  decisions: { title: string; items: Decision[] };
  construct: { title: string; paragraphs: string[]; website: string; webshop: string; guide: string };
  next: { title: string; text: string; action: string };
  teaser: { title: string; text: string; link: string };
}

export const familyStoryContent = {
  nl: {
    meta: { title: "Eén kern, zes werelden — Het verhaal van Core Initiative", description: "Hoe Core Initiative zes eigen studio’s verbindt. Een verhaal over identiteit, web, software en een gedeelde technische basis, met Construct als eerste webvoorbeeld." },
    name: "Eén kern, zes werelden", breadcrumb: "Kruimelpad", label: "Ons eigen werk · Hoofdstuk 01",
    title: "Niet alles hoeft dezelfde vorm te krijgen om bij elkaar te horen.",
    intro: "Core Initiative is de oorsprong van zes verbonden studio’s. We bouwen aan een plek waar ontwerp, software en experiment ieder een eigen karakter kunnen ontwikkelen, en waar die verschillen samen iets mogelijk maken.",
    note: "Een eigen initiatief, geen klantopdracht. Dit verhaal gaat over wat we hebben gebouwd en de keuzes daarachter.",
    contents: "In dit verhaal",
    chapters: [
      { title: "Eerst de verbinding. Dan de verschillende werelden.", paragraphs: [
        "Een onderneming heeft zelden maar één digitale vraag. Een website raakt aan identiteit, inhoud, techniek en de manier waarop mensen een bedrijf ontdekken. We wilden die verbinding behouden, zonder iedere discipline in dezelfde vorm te dwingen.",
        "Daarom staat Core in het midden. De zes studio’s zijn specialistische merken binnen hetzelfde initiatief. Eigen namen, eigen ingangen en een gedeelde oorsprong. Het zijn geen zes losstaande bedrijven met zes afzonderlijke teams.",
        "De Seed of Life gaf dit idee een vorm: zes cirkels rond een gedeeld centrum. Ons merkteken bouwt daarop voort. De vlakken komen samen rond een nieuwe kern; het gezamenlijke geheel mag meer opleveren dan de losse delen.",
      ] },
      { title: "Familie herken je aan meer dan een overeenkomstig uiterlijk.", paragraphs: [
        "Construct kreeg een koele, ruimtelijke taal rond het vierkant. Cookie werd warmer en tastbaarder. Tool denkt in structuren, Agent in verbindingen, Reflection in licht en zichtbaarheid. Spoon houdt ruimte voor kleur en experiment.",
        "We gaven ze eigen typografie, knoppen, kleuren en bewegingsritmes. De samenhang zit in aandacht voor detail, heldere navigatie, leesbare inhoud en een herkenbare verwijzing naar Core. Eén oorsprong betekent niet één sjabloon.",
      ] },
    ],
    map: { title: "Zes ingangen. Een gedeelde oorsprong.", text: "Iedere studio belicht een ander deel van hetzelfde maakproces. Ontdek hieronder de eigen wereld van elk merk.", visit: "Ontdek", caption: "Identiteitskaart met de tekens en kleuren van de studio’s. Bekijk de websites via de links; dit zijn geen productscreenshots." },
    decisions: { title: "Wat we onder de oppervlakte delen.", items: [
      { title: "Zelfstandig publiceren, samen ontwikkelen", text: "De zeven Next.js-sites staan in één repository. Iedere site heeft een eigen applicatie en kan afzonderlijk worden gepubliceerd; gedeelde configuratie houdt de onderlinge verwijzingen consistent." },
      { title: "Taal als onderdeel van de structuur", text: "Nederlands, Engels en Turks hebben eigen pagina’s. Paginatitels, taalverwijzingen en sitemaps horen bij die opzet, zodat bezoekers en zoekmachines de versies kunnen onderscheiden." },
      { title: "Beweging met een leesbare basis", text: "Animatie vertelt iets over de studio. De inhoud en navigatie blijven aanwezig zonder die beweging, met aandacht voor toetsenbordgebruik, kleine schermen en minder beweging." },
      { title: "Een directe weg naar een gesprek", text: "Elke studio heeft een eigen contactformulier en e-mailadres. Berichten komen samen in één inbox. Uitgebreider beheer kan later groeien vanuit echte aanvragen." },
    ] },
    construct: { title: "Construct maakt de verbinding zichtbaar op het web.", paragraphs: [
      "Construct is de web- en e-commercerichting binnen deze familie. De eigen site laat zien hoe een verhaal, een visuele wereld en technische ontwikkeling elkaar kunnen versterken: vierkante vormen, rustige overgangen en gelaagde productstudies.",
      "De keramiek- en instrumentbeelden zijn conceptstudies, geen afgeronde klantopdrachten of actieve webshops. We gebruiken ze om ontwerpkeuzes tastbaar te maken. Dezelfde werkwijze begint bij een klant met diens echte aanbod, bezoekers en dagelijkse praktijk.",
      "Deze familie is ons eigen praktijkvoorbeeld. We beschrijven de keuzes en de werkende structuur; we verbinden er geen onbewezen omzet-, verkeer- of rankingresultaten aan.",
    ], website: "Een website laten maken", webshop: "Een webshop laten maken", guide: "Bereid je project voor" },
    next: { title: "Een familie die blijft groeien.", text: "Dit is het eerste hoofdstuk. Nieuwe projecten, werkende tools en lessen uit het bouwen geven het verhaal straks meer inhoud. Core bewaart het overzicht; de studio’s laten zien wat er in hun eigen vakgebied ontstaat.", action: "Begin een gesprek" },
    teaser: { title: "Hoe zes werelden een gedeelde kern krijgen.", text: "Ontdek waarom we Core Initiative hebben opgebouwd en hoe de studio’s hun eigen karakter ontwikkelen.", link: "Lees ons verhaal" },
  },
  en: {
    meta: { title: "One core, six worlds — The Core Initiative story", description: "How Core Initiative connects six distinct studios. Identity, web, software and a shared technical foundation, with Construct as our first web example." },
    name: "One core, six worlds", breadcrumb: "Breadcrumb", label: "Our own work · Chapter 01",
    title: "Belonging together does not mean taking the same shape.",
    intro: "Core Initiative is the origin of six connected studios. We are building a place where design, software and experimentation can each develop their own character, and where those differences make new things possible together.",
    note: "Our own initiative, rather than a client commission. This story describes what we have built and the decisions behind it.",
    contents: "In this story",
    chapters: [
      { title: "First the connection. Then the individual worlds.", paragraphs: [
        "A business rarely has just one digital question. A website touches identity, content, technology and how people discover a business. We wanted to preserve those connections while giving each discipline room to find its own form.",
        "Core sits at the centre. The six studios are specialist brands within the same initiative: distinct names and entry points with a shared origin. They are not six separate companies with six separate teams.",
        "The Seed of Life gave this idea a shape: six circles around a shared centre. Our mark builds on that geometry. Its surfaces gather around a new kernel; the whole should make something possible beyond its individual parts.",
      ] },
      { title: "A family resemblance goes deeper than matching appearances.", paragraphs: [
        "Construct took on a cool, spatial language built around the square. Cookie became warmer and more tactile. Tool thinks in structures, Agent in connections, Reflection in light and visibility. Spoon leaves room for colour and experimentation.",
        "We gave each one its own typography, buttons, colours and rhythm of movement. Detail, clear navigation, readable content and a recognisable connection to Core bring them together. A common origin leaves room for individual expression.",
      ] },
    ],
    map: { title: "Six entrances. A shared origin.", text: "Each studio explores a different part of the same making process. Visit their individual worlds below.", visit: "Explore", caption: "An identity map using the studios’ marks and colours. Follow the links to see the websites; these are not product screenshots." },
    decisions: { title: "What we share beneath the surface.", items: [
      { title: "Publish independently, develop together", text: "The seven Next.js sites live in one repository. Each is a separate application and can be deployed independently; shared configuration keeps their connections consistent." },
      { title: "Language belongs in the structure", text: "Dutch, English and Turkish have their own pages. Page titles, language references and sitemaps are part of that structure, helping visitors and search engines distinguish the versions." },
      { title: "Movement with a readable foundation", text: "Animation expresses something about each studio. Content and navigation remain available without that movement, with attention to keyboards, small screens and reduced motion." },
      { title: "A direct path to a conversation", text: "Each studio has its own contact form and email address. Messages reach one shared inbox. More extensive management can grow later from real enquiries." },
    ] },
    construct: { title: "Construct gives the connection a place on the web.", paragraphs: [
      "Construct is the web and e-commerce direction within this family. Its own site explores how a story, a visual world and development can support one another through square forms, measured transitions and layered product studies.",
      "The ceramics and instrument images are concept studies, rather than completed client commissions or active shops. They make design decisions tangible. For a client, the same approach begins with their actual offer, visitors and everyday work.",
      "This family is our own working example. We describe its decisions and functioning structure without claiming unproven revenue, traffic or ranking results.",
    ], website: "Website design", webshop: "E-commerce website design", guide: "Prepare your project" },
    next: { title: "A family with room to grow.", text: "This is the first chapter. New projects, working tools and lessons from building will give it more substance. Core holds the wider story; the studios show what takes shape in their own disciplines.", action: "Start a conversation" },
    teaser: { title: "How six worlds find a shared core.", text: "Discover why we built Core Initiative and how its studios develop their own character.", link: "Read our story" },
  },
  tr: {
    meta: { title: "Bir çekirdek, altı dünya — Core Initiative’in hikâyesi", description: "Core Initiative altı farklı stüdyoyu nasıl bir araya getiriyor? Kimlik, web, yazılım ve ortak teknik temel; web tarafındaki ilk örneğimiz Construct." },
    name: "Bir çekirdek, altı dünya", breadcrumb: "Sayfa yolu", label: "Kendi işimiz · Bölüm 01",
    title: "Birbirimize ait olmak için aynı şekle girmemiz gerekmiyor.",
    intro: "Core Initiative, birbirine bağlı altı stüdyonun ortak kökü. Tasarımın, yazılımın ve deneysel üretimin kendi karakterini geliştirebildiği; bu farklılıkların birlikte yeni olasılıklar doğurduğu bir yapı kuruyoruz.",
    note: "Bir müşteri projesini değil, kendi girişimimizi anlatıyoruz. Bu hikâye kurduğumuz yapıya ve arkasındaki kararlara odaklanıyor.",
    contents: "Bu hikâyede",
    chapters: [
      { title: "Önce bağlantı. Sonra ayrı dünyalar.", paragraphs: [
        "Bir işletmenin dijital ihtiyacı nadiren tek bir alana sığar. Web sitesi; kimliğe, içeriğe, teknolojiye ve insanların o işletmeyi nasıl keşfettiğine dokunur. Bu bağlantıyı korurken her uzmanlığa kendi biçimini bulabileceği bir alan açmak istedik.",
        "Bu yüzden merkezde Core var. Altı stüdyo, aynı girişimin uzmanlık markaları. Kendi isimleri ve giriş kapıları var, kökleri ortak. Altı ayrı şirket veya altı ayrı ekipten söz etmiyoruz.",
        "Seed of Life bu düşünceye bir şekil verdi: ortak bir merkezin çevresinde altı daire. Logomuz bu geometrinin üzerine kuruluyor. Yüzeyler yeni bir çekirdeğin çevresinde birleşiyor; bir araya geldiklerinde tek başlarına mümkün olmayan bir şey doğmasını istiyoruz.",
      ] },
      { title: "Aile benzerliği, aynı görünmekten daha derin bir şey.", paragraphs: [
        "Construct kare etrafında serin ve mekânsal bir dil kazandı. Cookie daha sıcak ve dokunsal oldu. Tool yapılarla, Agent bağlantılarla, Reflection ışık ve görünürlükle düşünüyor. Spoon renk ve deneye alan açıyor.",
        "Her birine kendi tipografisini, butonlarını, renklerini ve hareket ritmini verdik. Ortaklık; ayrıntıya gösterilen özende, anlaşılır gezinmede, okunabilir içerikte ve Core’a uzanan tanıdık bağda. Ortak kök, tek bir şablon demek değil.",
      ] },
    ],
    map: { title: "Altı giriş. Ortak bir kök.", text: "Her stüdyo aynı üretim sürecinin farklı bir tarafına bakıyor. Aşağıdan her markanın kendi dünyasına geçebilirsin.", visit: "Keşfet", caption: "Stüdyoların işaretleri ve renkleriyle bir kimlik haritası. Gerçek siteleri bağlantılardan inceleyebilirsin; bunlar ürün ekran görüntüleri değil." },
    decisions: { title: "Yüzeyin altında paylaştıklarımız.", items: [
      { title: "Bağımsız yayın, ortak geliştirme", text: "Yedi Next.js sitesi tek repoda yaşıyor. Her biri ayrı bir uygulama ve bağımsız yayınlanabiliyor. Ortak yapılandırma, aralarındaki bağlantıların tutarlı kalmasını sağlıyor." },
      { title: "Dil, yapının bir parçası", text: "Hollandaca, İngilizce ve Türkçenin kendi sayfaları var. Sayfa başlıkları, dil bağlantıları ve site haritaları da buna göre düzenleniyor; ziyaretçiler ve arama motorları farklı sürümleri ayırt edebiliyor." },
      { title: "Okunabilir bir temel üzerinde hareket", text: "Animasyon her stüdyo hakkında bir şey anlatıyor. İçerik ve gezinme, hareket olmadan da kullanılabiliyor. Klavye kullanımı, küçük ekranlar ve azaltılmış hareket tercihi bu yaklaşımın parçası." },
      { title: "Bir konuşmaya giden doğrudan yol", text: "Her stüdyonun kendi iletişim formu ve e-posta adresi var. Mesajlar ortak bir gelen kutusuna ulaşıyor. Daha kapsamlı yönetim, ileride gerçek başvuruların ihtiyaçlarına göre büyüyebilir." },
    ] },
    construct: { title: "Construct bu bağlantıya web’de bir yer açıyor.", paragraphs: [
      "Construct bu ailenin web ve e-ticaret tarafı. Kendi sitesinde hikâyenin, görsel dünyanın ve yazılımın birbirini nasıl destekleyebildiğini araştırıyor: kare formlar, sakin geçişler ve katmanlı ürün çalışmalarıyla.",
      "Seramik ve ses cihazı görselleri birer konsept çalışması; tamamlanmış müşteri işleri veya çalışan mağazalar değil. Tasarım kararlarını görünür kılmak için kullanılıyorlar. Bir müşteriyle aynı yaklaşım, onun gerçek hizmetinden, ziyaretçilerinden ve günlük işleyişinden başlar.",
      "Bu aile bizim kendi uygulama örneğimiz. Kararlarını ve çalışan yapısını anlatıyoruz; henüz kanıtlamadığımız ciro, trafik veya sıralama sonuçları iddia etmiyoruz.",
    ], website: "Web sitesi tasarımı", webshop: "E-ticaret sitesi tasarımı", guide: "Projene hazırlan" },
    next: { title: "Büyümeye devam eden bir aile.", text: "Bu ilk bölüm. Yeni projeler, çalışan araçlar ve üretirken öğrendiklerimiz hikâyeyi zenginleştirecek. Core bütünün hikâyesini tutarken stüdyolar kendi alanlarında ortaya çıkanları gösterecek.", action: "Bir konuşma başlatalım" },
    teaser: { title: "Altı dünya, ortak bir çekirdekte nasıl buluşuyor?", text: "Core Initiative’i neden kurduğumuzu ve stüdyoların kendi karakterlerini nasıl geliştirdiğini keşfet.", link: "Hikâyemizi oku" },
  },
} satisfies Record<Locale, FamilyStoryCopy>;
