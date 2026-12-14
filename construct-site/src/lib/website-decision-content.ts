import type { Locale } from "@core-initiative/common/config";

type Item = { title: string; text: string };
export interface WebsiteDecisionCopy {
  meta: { title: string; description: string };
  labels: { home: string; name: string; breadcrumb: string; contents: string; routes: string; comparison: string; care: string; visibility: string; questions: string; next: string; contact: string; table: string };
  hero: { eyebrow: string; title: string; intro: string; action: string; note: string };
  answer: Item;
  routes: { title: string; items: (Item & { points: string[] })[] };
  comparison: { title: string; intro: string; columns: [string, string, string, string]; rows: [string, string, string, string][] };
  care: { title: string; intro: string; items: Item[] };
  visibility: { title: string; text: string; note: string; source: string };
  practice: Item & { link: string };
  faq: { title: string; items: { question: string; answer: string }[] };
  next: Item & { website: string; webshop: string; prepare: string };
  related: Item & { link: string };
}

export const websiteDecisionContent = {
  "nl": {
    "meta": {
      "title": "Zelf een website maken of laten maken? | Construct",
      "description": "Zelf een website maken of laten maken? Vergelijk eigen tijd, ontwerp, techniek en beheer. Een praktische keuzehulp voor ondernemers, ook met een webshop."
    },
    "labels": {
      "home": "De studio",
      "name": "Zelf bouwen of laten maken",
      "breadcrumb": "Kruimelpad",
      "contents": "In deze gids",
      "routes": "Drie routes",
      "comparison": "Vergelijken",
      "care": "Na de lancering",
      "visibility": "Zichtbaarheid",
      "questions": "Vragen",
      "next": "Een volgende stap",
      "contact": "Bespreek je website",
      "table": "Vergelijking van drie manieren om een website te bouwen"
    },
    "hero": {
      "eyebrow": "Construct / Keuzehulp",
      "title": "Zelf een website maken of laten maken?",
      "intro": "Je kunt een website zelf opbouwen, samen met een studio ontwikkelen of het ontwerp en de bouw uitbesteden. De beste route hangt af van wat de site moet doen en hoeveel tijd je zelf kunt blijven investeren.",
      "action": "Vergelijk de drie routes",
      "note": "Voor ondernemers die een eerste website, een nieuwe versie of een webshop overwegen."
    },
    "answer": {
      "title": "Het korte antwoord.",
      "text": "Zelf bouwen past als je aanbod eenvoudig is, je graag met een bestaand systeem werkt en je tijd hebt voor inhoud, inrichting en beheer. Ondersteuning wordt relevanter zodra een eigen ontwerp, een belangrijke bestelroute of een koppeling extra aandacht vraagt. Uitbesteden neemt niet alle keuzes of het dagelijkse beheer van je over."
    },
    "routes": {
      "title": "Er zit ook een route tussenin.",
      "items": [
        {
          "title": "Zelf opbouwen",
          "text": "Een afgebakende site met een bestaand thema kan een goed begin zijn. Denk aan een zelfstandige met een helder aanbod en een contactmogelijkheid.",
          "points": [
            "Je kunt werken binnen de mogelijkheden van het systeem.",
            "Je maakt tijd voor teksten, beelden, testen en updates.",
            "Je weet bij wie je terechtkunt als iets niet werkt."
          ]
        },
        {
          "title": "Samen opbouwen",
          "text": "Jij kent je onderneming; een studio helpt op de punten waar je vastloopt. Denk aan een bestaande site die vooral een betere structuur en een duidelijkere contactroute nodig heeft.",
          "points": [
            "Je verzamelt zelf de inhoud en praktijkvoorbeelden.",
            "Je spreekt af wie ontwerp, bouw en invoer oppakt.",
            "Je krijgt een overdracht waarmee je verder kunt."
          ]
        },
        {
          "title": "Laten ontwerpen en bouwen",
          "text": "Meer begeleiding past wanneer meerdere onderdelen op elkaar moeten aansluiten. Denk aan een webshop met varianten, een bestelproces en voorraadkoppelingen.",
          "points": [
            "Je wilt ontwerp en techniek vanuit één plan benaderen.",
            "Je kunt tijd vrijmaken voor input, feedback en acceptatie.",
            "Je spreekt beheer en vervolgwerk apart af."
          ]
        }
      ]
    },
    "comparison": {
      "title": "Vergelijk het werk, niet alleen de eerste rekening.",
      "intro": "Deze vergelijking is een denkhulp. Een opdracht kan elementen van meerdere routes combineren; de precieze verdeling spreek je vooraf af.",
      "columns": [
        "Onderdeel",
        "Zelf opbouwen",
        "Samen opbouwen",
        "Laten bouwen"
      ],
      "rows": [
        [
          "Je eigen tijd",
          "Je verzorgt de inrichting, inhoud en controles.",
          "Je verdeelt de uitvoering en houdt tijd vrij voor afstemming.",
          "Je levert input, beoordeelt keuzes en test de oplevering."
        ],
        [
          "Ontwerp",
          "Je werkt vooral binnen een bestaand thema of systeem.",
          "Een studio kan structuur, stijl of specifieke schermen uitwerken.",
          "Structuur en ontwerp worden rond je aanbod uitgewerkt."
        ],
        [
          "Techniek",
          "Je zoekt uit wat het systeem ondersteunt en hoe je problemen oplost.",
          "Je krijgt hulp bij vooraf gekozen onderdelen en koppelingen.",
          "Bouw, koppelingen en controles vallen binnen de afgesproken opdracht."
        ],
        [
          "Na oplevering",
          "Je regelt updates, inhoud en ondersteuning zelf.",
          "Beheertaken worden expliciet verdeeld.",
          "Beheer volgt een aparte afspraak; vraag wat inbegrepen is."
        ],
        [
          "Kosten om te bespreken",
          "Abonnementen, domein, tools en je eigen uren.",
          "Studio-uren naast platform-, hosting- en beheerkosten.",
          "Projectkosten naast eventuele hosting, licenties en onderhoud."
        ]
      ]
    },
    "care": {
      "title": "Een website blijft werk vragen.",
      "intro": "Ongeacht wie bouwt: maak vóór de lancering duidelijk wie verantwoordelijk is voor deze onderdelen.",
      "items": [
        {
          "title": "Inhoud en contact",
          "text": "Wie houdt aanbod, openingstijden en contactgegevens actueel en volgt aanvragen op?"
        },
        {
          "title": "Techniek en herstel",
          "text": "Wie beheert updates, toegangsrechten en backups, en wat gebeurt er bij een storing?"
        },
        {
          "title": "Accounts en overdracht",
          "text": "Wie beheert het domein en de dienstaccounts? Vraag welke bestanden, gegevens en toegang je bij een overdracht ontvangt."
        },
        {
          "title": "Een webshop in het dagelijks werk",
          "text": "Wie past producten, voorraad en verzendinformatie aan en controleert of bestellen en betalen werken?"
        }
      ]
    },
    "visibility": {
      "title": "Zichtbaarheid is geen eigenschap van de bouwroute.",
      "text": "Een zelfgebouwde site kan heldere, bruikbare informatie bevatten; een maatwerkwebsite krijgt niet vanzelf bezoekers. Bij beide routes blijven leesbare inhoud, een begrijpelijke structuur, werkende pagina’s en duidelijke links belangrijk. AI kan helpen bij een eerste opzet, maar controleer feiten en voeg je eigen aanbod en voorbeelden toe.",
      "note": "Google benadrukt behulpzame inhoud voor mensen. Een tool, een template of een AI-label geeft op zichzelf geen garantie op posities of vermeldingen in AI-antwoorden.",
      "source": "Google: behulpzame, betrouwbare inhoud"
    },
    "practice": {
      "title": "Onze eigen familie als werkterrein.",
      "text": "Binnen Core Initiative bouwen we specialistische sites met een eigen visuele richting en gedeelde technische afspraken. Construct laat onze webaanpak zien. Dat is ons eigen initiatief; wat een klant nodig heeft bepalen we aan de hand van diens situatie.",
      "link": "Lees het verhaal achter Core Initiative"
    },
    "faq": {
      "title": "Wat ondernemers vaak willen weten.",
      "items": [
        {
          "question": "Is zelf bouwen altijd goedkoper?",
          "answer": "Een lager startbedrag vertelt niet het hele verhaal. Tel ook abonnementen, betaalde functies, ondersteuning en je eigen uren mee. Vergelijk bij een offerte wat inbegrepen is, wat je zelf aanlevert en welke kosten kunnen terugkomen."
        },
        {
          "question": "Kan ik klein beginnen en later hulp inschakelen?",
          "answer": "Ja, dat kan een logische aanpak zijn. Bewaar je teksten en oorspronkelijke beelden en houd overzicht over je domein en accounts. Wat later kan worden meegenomen, hangt af van het gebruikte systeem en de gewenste verandering."
        },
        {
          "question": "Moet ik meteen een volledig eigen ontwerp laten maken?",
          "answer": "Dat hoeft niet. Een goede inhoudsstructuur en een passende basis kunnen genoeg zijn voor een eerste versie. Een eigen ontwerp is vooral het bespreken waard als je aanbod, identiteit of klantreis meer vraagt dan de huidige basis toelaat."
        },
        {
          "question": "Kan AI de hele website voor me maken?",
          "answer": "AI kan helpen met een eerste versie van teksten, ontwerp of code. Iemand moet blijven controleren of de inhoud klopt, de site bruikbaar is en formulieren of bestellingen werkelijk werken. Kies ook wie wijzigingen en problemen na de lancering oppakt."
        }
      ]
    },
    "next": {
      "title": "Kies een eerste stap die bij je past.",
      "text": "Nog aan het kiezen? Gebruik deze gids als gespreksonderwerp. We kunnen eerst kijken waar je zelf verder kunt en waar ondersteuning iets toevoegt.",
      "website": "Bekijk onze website-aanpak",
      "webshop": "Bekijk onze webshop-aanpak",
      "prepare": "Al een richting gekozen? Bereid je website of webshop voor."
    },
    "related": {
      "title": "Nog aan het kiezen hoe je wilt bouwen?",
      "text": "Vergelijk zelf opbouwen, samenwerken en laten maken voordat je de voorbereiding verder uitwerkt.",
      "link": "Zelf een website maken of laten maken?"
    }
  },
  "en": {
    "meta": {
      "title": "Build your own website or hire a studio? | Construct",
      "description": "Build a website yourself or hire a studio? Compare your time, design, development and ongoing care. A practical guide for businesses, including online stores."
    },
    "labels": {
      "home": "The studio",
      "name": "Build yourself or hire",
      "breadcrumb": "Breadcrumb",
      "contents": "In this guide",
      "routes": "Three routes",
      "comparison": "Compare",
      "care": "After launch",
      "visibility": "Visibility",
      "questions": "Questions",
      "next": "A next step",
      "contact": "Discuss your website",
      "table": "Comparison of three ways to build a website"
    },
    "hero": {
      "eyebrow": "Construct / Decision guide",
      "title": "Build your own website or hire a studio?",
      "intro": "You can build a website yourself, work with a studio or commission its design and development. The right route depends on what the site needs to do and how much time you can keep investing in it.",
      "action": "Compare the three routes",
      "note": "For businesses considering their first website, a new version or an online store."
    },
    "answer": {
      "title": "The short answer.",
      "text": "Building yourself can fit a simple offer when you are comfortable with an existing system and have time for content, setup and maintenance. Support becomes more useful when a distinct design, an important checkout journey or an integration needs extra attention. Hiring a studio still leaves you with decisions and everyday responsibilities."
    },
    "routes": {
      "title": "There is a route in between.",
      "items": [
        {
          "title": "Build it yourself",
          "text": "A focused site using an existing theme can be a sound starting point. Think of an independent business with a clear offer and a way to get in touch.",
          "points": [
            "You can work within the system’s capabilities.",
            "You make time for copy, images, testing and updates.",
            "You know where to get help when something breaks."
          ]
        },
        {
          "title": "Build it together",
          "text": "You know your business; a studio helps where you get stuck. Think of an existing site that mainly needs a better structure and a clearer enquiry journey.",
          "points": [
            "You gather the content and examples from your own work.",
            "You agree who handles design, development and content entry.",
            "You receive a handover you can work with."
          ]
        },
        {
          "title": "Commission design and development",
          "text": "More support can fit when several parts need to work together. Think of a store with product variants, a checkout journey and inventory connections.",
          "points": [
            "You want design and development to follow one plan.",
            "You can make time for input, feedback and acceptance.",
            "You agree ongoing care and later work separately."
          ]
        }
      ]
    },
    "comparison": {
      "title": "Compare the work as well as the first invoice.",
      "intro": "Use this comparison to guide your thinking. A project can combine these routes; agree the actual division of work in advance.",
      "columns": [
        "Area",
        "Build yourself",
        "Build together",
        "Commission a build"
      ],
      "rows": [
        [
          "Your time",
          "You handle setup, content and checks.",
          "You divide the work and make time to coordinate.",
          "You provide input, review decisions and test the delivery."
        ],
        [
          "Design",
          "You mainly work within an existing theme or system.",
          "A studio can develop structure, styling or selected screens.",
          "Structure and design are developed around your offer."
        ],
        [
          "Development",
          "You establish what the system supports and how to resolve problems.",
          "You get help with agreed parts and integrations.",
          "Development, integrations and checks follow the agreed scope."
        ],
        [
          "After handover",
          "You arrange updates, content and support.",
          "Management tasks are explicitly divided.",
          "Ongoing care follows a separate agreement; ask what is included."
        ],
        [
          "Costs to discuss",
          "Subscriptions, domain, tools and your own hours.",
          "Studio time alongside platform, hosting and care costs.",
          "Project costs alongside any hosting, licences and maintenance."
        ]
      ]
    },
    "care": {
      "title": "A website continues to need attention.",
      "intro": "Whoever builds it, agree who is responsible for these areas before launch.",
      "items": [
        {
          "title": "Content and contact",
          "text": "Who keeps the offer, opening hours and contact details current, and follows up enquiries?"
        },
        {
          "title": "Development and recovery",
          "text": "Who manages updates, access and backups, and what happens if something stops working?"
        },
        {
          "title": "Accounts and handover",
          "text": "Who manages the domain and service accounts? Ask which files, data and access you receive in a handover."
        },
        {
          "title": "Running an online store",
          "text": "Who updates products, stock and shipping information, and checks that ordering and payment work?"
        }
      ]
    },
    "visibility": {
      "title": "Visibility is not determined by the building route.",
      "text": "A website you build yourself can contain clear, useful information; custom development does not automatically bring visitors. Both routes need readable content, a clear structure, working pages and useful links. AI can help with an initial draft, but check the facts and add your own offer and examples.",
      "note": "Google emphasises helpful content for people. A tool, template or AI label alone does not guarantee rankings or mentions in AI answers.",
      "source": "Google: helpful, reliable content"
    },
    "practice": {
      "title": "Our own family as a place to build.",
      "text": "Within Core Initiative, we build specialist sites with distinct visual directions and shared technical practices. Construct demonstrates our approach to the web. It is our own initiative; a client’s needs are defined by their circumstances.",
      "link": "Read the Core Initiative story"
    },
    "faq": {
      "title": "Questions businesses often ask.",
      "items": [
        {
          "question": "Is building it myself always cheaper?",
          "answer": "A lower starting price does not tell the whole story. Include subscriptions, paid features, support and your own hours. When comparing a quote, check what is included, what you provide and which costs may recur."
        },
        {
          "question": "Can I start small and get help later?",
          "answer": "Yes, that can be a sensible approach. Keep your copy and original images, and keep track of your domain and accounts. What can be carried forward depends on the system and the changes you want."
        },
        {
          "question": "Do I need a fully custom design from the start?",
          "answer": "You may not. A good content structure and a suitable starting point can be enough for a first version. A distinct design is especially worth discussing when your offer, identity or customer journey needs more than the current foundation allows."
        },
        {
          "question": "Can AI make the whole website for me?",
          "answer": "AI can help with a first version of copy, design or code. Someone still needs to check the facts, usability and whether forms or orders actually work. Also decide who handles changes and problems after launch."
        }
      ]
    },
    "next": {
      "title": "Choose a first step that fits.",
      "text": "Still deciding? Use this guide to start a conversation. We can first look at what you can move forward yourself and where support would add value.",
      "website": "Explore our website approach",
      "webshop": "Explore our online-store approach",
      "prepare": "Chosen a direction? Prepare your website or online store."
    },
    "related": {
      "title": "Still choosing how to build?",
      "text": "Compare building yourself, working together and commissioning a site before taking your preparation further.",
      "link": "Build your own website or hire a studio?"
    }
  },
  "tr": {
    "meta": {
      "title": "Web sitesini kendin yapmak mı, yaptırmak mı? | Construct",
      "description": "Web sitesini kendin yapmak mı, yaptırmak mı? Zaman, tasarım, yazılım ve bakım sorumluluklarını karşılaştır. İşletmeler ve e-ticaret için karar rehberi."
    },
    "labels": {
      "home": "Stüdyo",
      "name": "Kendin yapmak mı, yaptırmak mı?",
      "breadcrumb": "Sayfa yolu",
      "contents": "Bu rehberde",
      "routes": "Üç yol",
      "comparison": "Karşılaştırma",
      "care": "Yayından sonra",
      "visibility": "Görünürlük",
      "questions": "Sorular",
      "next": "Sonraki adım",
      "contact": "Web siteni konuşalım",
      "table": "Web sitesi oluşturmanın üç yolunu karşılaştırma"
    },
    "hero": {
      "eyebrow": "Construct / Karar rehberi",
      "title": "Web sitesini kendin yapmak mı, yaptırmak mı?",
      "intro": "Web siteni kendin kurabilir, bir stüdyoyla birlikte geliştirebilir veya tasarım ve yazılımını yaptırabilirsin. Doğru yol, sitenin ne yapacağına ve ona düzenli olarak ne kadar zaman ayırabileceğine bağlı.",
      "action": "Üç yolu karşılaştır",
      "note": "İlk web sitesini, mevcut sitesinin yeni sürümünü veya e-ticareti düşünen işletmeler için."
    },
    "answer": {
      "title": "Kısa cevap.",
      "text": "Hizmetin basitse, mevcut bir sistemle çalışabiliyorsan ve içerik, kurulum ve bakıma zaman ayırabiliyorsan kendin yapmak uygun olabilir. Özgün bir tasarım, önemli bir sipariş akışı veya bağlantı daha fazla dikkat gerektirdiğinde destek almak anlam kazanır. Bir stüdyoyla çalışmak, bütün kararları ve günlük sorumlulukları ortadan kaldırmaz."
    },
    "routes": {
      "title": "İkisinin arasında bir yol da var.",
      "items": [
        {
          "title": "Kendin kurmak",
          "text": "Mevcut bir tema üzerinde kapsamı belirli bir site iyi bir başlangıç olabilir. Hizmeti açık ve iletişim olanağı yeterli olan bağımsız bir işletmeyi düşün.",
          "points": [
            "Sistemin sunduğu olanaklarla çalışabiliyorsun.",
            "Metin, görsel, test ve güncellemelere zaman ayırıyorsun.",
            "Bir şey bozulduğunda nereden destek alacağını biliyorsun."
          ]
        },
        {
          "title": "Birlikte geliştirmek",
          "text": "İşini sen tanırsın; stüdyo takıldığın noktalarda yardımcı olur. Özellikle daha iyi bir yapıya ve daha açık bir iletişim yoluna ihtiyaç duyan mevcut bir siteyi düşün.",
          "points": [
            "İçerikleri ve kendi işinden örnekleri sen toplarsın.",
            "Tasarımı, yazılımı ve içerik girişini kimin yapacağını belirlersin.",
            "Devam edebileceğin bir devir ve kullanım açıklaması alırsın."
          ]
        },
        {
          "title": "Tasarım ve yazılımını yaptırmak",
          "text": "Birden fazla parçanın birlikte çalışması gerekiyorsa daha fazla destek uygun olabilir. Varyantları, sipariş süreci ve stok bağlantıları olan bir mağazayı düşün.",
          "points": [
            "Tasarım ve yazılımın ortak bir planı izlemesini istersin.",
            "Bilgi paylaşımı, geri bildirim ve kabul için zaman ayırabilirsin.",
            "Bakımı ve sonraki işleri ayrıca konuşursun."
          ]
        }
      ]
    },
    "comparison": {
      "title": "İlk faturayla birlikte yapılacak işi de karşılaştır.",
      "intro": "Bu tablo, düşünmene yardımcı olmak için var. Bir proje farklı yolların parçalarını birleştirebilir; gerçek iş bölümünü baştan konuşmak gerekir.",
      "columns": [
        "Konu",
        "Kendin kurmak",
        "Birlikte geliştirmek",
        "Yaptırmak"
      ],
      "rows": [
        [
          "Senin zamanın",
          "Kurulumu, içerikleri ve kontrolleri sen yaparsın.",
          "İşi paylaşırsın; koordinasyon için zaman ayırırsın.",
          "Bilgi paylaşırsın, kararları değerlendirir ve teslimi denersin."
        ],
        [
          "Tasarım",
          "Ağırlıklı olarak mevcut tema veya sistemle çalışırsın.",
          "Stüdyo yapıyı, görsel dili veya seçilen ekranları geliştirebilir.",
          "Yapı ve tasarım, sunduğun hizmet etrafında geliştirilir."
        ],
        [
          "Yazılım",
          "Sistemin neyi desteklediğini ve sorunları nasıl çözeceğini araştırırsın.",
          "Belirlenen parçalar ve bağlantılar için destek alırsın.",
          "Yazılım, bağlantılar ve kontroller belirlenen kapsama göre ilerler."
        ],
        [
          "Teslimden sonra",
          "Güncellemeleri, içerikleri ve desteği sen düzenlersin.",
          "Yönetim görevleri açıkça paylaşılır.",
          "Bakım ayrı bir anlaşmaya bağlıdır; nelerin dahil olduğunu sorarsın."
        ],
        [
          "Konuşulacak maliyetler",
          "Abonelikler, domain, araçlar ve kendi zamanın.",
          "Platform, hosting ve bakımın yanında stüdyonun çalışma zamanı.",
          "Projenin yanında olası hosting, lisans ve bakım giderleri."
        ]
      ]
    },
    "care": {
      "title": "Bir web sitesi ilgi istemeye devam eder.",
      "intro": "Kim yaparsa yapsın, yayından önce bu sorumlulukların kimde olduğunu netleştir.",
      "items": [
        {
          "title": "İçerik ve iletişim",
          "text": "Hizmetleri, çalışma saatlerini ve iletişim bilgilerini kim güncel tutacak; başvurulara kim dönecek?"
        },
        {
          "title": "Teknik bakım ve toparlanma",
          "text": "Güncellemeleri, erişimleri ve yedekleri kim yönetecek; bir sorun olduğunda ne yapılacak?"
        },
        {
          "title": "Hesaplar ve devir",
          "text": "Domain ve servis hesaplarını kim yönetecek? Devirde hangi dosya, veri ve erişimleri alacağını sor."
        },
        {
          "title": "E-ticaretin günlük işleri",
          "text": "Ürün, stok ve gönderim bilgilerini kim güncelleyecek; sipariş ve ödemenin çalıştığını kim kontrol edecek?"
        }
      ]
    },
    "visibility": {
      "title": "Görünürlük, hangi yolu seçtiğinle tek başına belirlenmez.",
      "text": "Kendin yaptığın bir site açık ve yararlı bilgiler içerebilir; özel yazılım da kendiliğinden ziyaretçi getirmez. İki yolda da okunabilir içerik, anlaşılır bir yapı, çalışan sayfalar ve açık bağlantılar önemini korur. AI ilk taslağa yardımcı olabilir; bilgileri kontrol edip kendi hizmetini ve örneklerini eklemelisin.",
      "note": "Google, insanlar için yararlı içerikleri vurgular. Tek başına bir araç, tema veya AI etiketi; sıralama ya da AI yanıtlarında yer alma garantisi sağlamaz.",
      "source": "Google: yararlı ve güvenilir içerik"
    },
    "practice": {
      "title": "Kendi ailemiz, geliştirdiğimiz bir alan.",
      "text": "Core Initiative içinde ayrı görsel dillere ve ortak teknik yaklaşımlara sahip uzmanlık siteleri geliştiriyoruz. Construct, web yaklaşımımızı gösteriyor. Bu, kendi girişimimiz; bir müşterinin ihtiyacını ise kendi koşulları üzerinden belirliyoruz.",
      "link": "Core Initiative’in hikâyesini oku"
    },
    "faq": {
      "title": "İşletmelerin sık düşündüğü sorular.",
      "items": [
        {
          "question": "Kendim yapmak her zaman daha mı ucuz?",
          "answer": "Düşük bir başlangıç tutarı her şeyi anlatmaz. Abonelikleri, ücretli özellikleri, desteği ve kendi zamanını da düşün. Bir teklifi karşılaştırırken nelerin dahil olduğunu, neleri senin sağlayacağını ve hangi giderlerin tekrarlanabileceğini kontrol et."
        },
        {
          "question": "Küçük başlayıp sonra destek alabilir miyim?",
          "answer": "Evet, bu mantıklı bir yol olabilir. Metinlerini ve görsellerinin asıllarını sakla; domain ve hesaplarının takibini tut. Sonradan nelerin taşınabileceği, kullanılan sisteme ve istediğin değişikliklere bağlı."
        },
        {
          "question": "En baştan tamamen özgün bir tasarım mı yaptırmalıyım?",
          "answer": "Şart değil. İyi bir içerik yapısı ve uygun bir temel ilk sürüm için yeterli olabilir. Hizmetin, kimliğin veya müşteri yolculuğun mevcut temelden fazlasını gerektiriyorsa özgün tasarımı konuşmak daha anlamlı hale gelir."
        },
        {
          "question": "AI web sitesinin tamamını benim için yapabilir mi?",
          "answer": "AI, metin, tasarım veya kodun ilk sürümüne yardımcı olabilir. Bilgilerin doğruluğunu, kullanılabilirliği ve formların ya da siparişlerin gerçekten çalıştığını birinin kontrol etmesi gerekir. Yayından sonraki değişiklik ve sorunları kimin üstleneceğini de belirle."
        }
      ]
    },
    "next": {
      "title": "Sana uygun bir ilk adım seç.",
      "text": "Hâlâ karar veriyorsan bu rehberi konuşmanın başlangıcı yapabilirsin. Önce kendi başına nerede ilerleyebileceğine ve desteğin nerede değer katacağına bakabiliriz.",
      "website": "Web sitesi yaklaşımımızı incele",
      "webshop": "E-ticaret yaklaşımımızı incele",
      "prepare": "Yönünü seçtin mi? Web sitesi veya e-ticaret hazırlığına geç."
    },
    "related": {
      "title": "Nasıl geliştireceğine hâlâ karar mı veriyorsun?",
      "text": "Hazırlığını ayrıntılandırmadan önce kendin kurmayı, birlikte geliştirmeyi ve yaptırmayı karşılaştır.",
      "link": "Web sitesini kendin yapmak mı, yaptırmak mı?"
    }
  }
} satisfies Record<Locale, WebsiteDecisionCopy>;
