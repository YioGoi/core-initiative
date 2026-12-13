import type { Locale } from "@core-initiative/common/config";

type GuideItem = { title: string; text: string; bullets: string[] };

export interface PreparationGuideCopy {
  meta: { title: string; description: string };
  labels: { home: string; name: string; contents: string; common: string; shop: string; planning: string; start: string; related: string; contact: string; sources: string; breadcrumb: string };
  hero: { eyebrow: string; title: string; intro: string; note: string; action: string };
  checklist: { title: string; intro: string; progress: string; reset: string; items: { id: string; title: string; text: string }[] };
  common: { title: string; intro: string; items: GuideItem[] };
  shop: { title: string; intro: string; items: GuideItem[]; service: { label: string; title: string; text: string; link: string } };
  planning: { title: string; paragraphs: string[] };
  start: { title: string; questions: string[]; note: string };
  related: { title: string; text: string };
  teaser: { title: string; text: string; link: string };
  sourcesNote: string;
  sourceLink: string;
}

export const preparationGuideContent = {
  "nl": {
    "meta": {
      "title": "Website of webshop laten maken: wat bereid je voor? | Construct",
      "description": "Een praktische voorbereiding voor je website of webshop: doelen, teksten, beelden, domein en productgegevens. Met een korte checklist voor het eerste gesprek."
    },
    "labels": {
      "home": "De studio",
      "name": "Voorbereidingsgids",
      "contents": "In deze gids",
      "common": "Voor elke website",
      "shop": "Extra voor een webshop",
      "planning": "Planning & budget",
      "start": "Het eerste gesprek",
      "related": "Van voorbereiding naar uitvoering",
      "contact": "Bespreek je idee",
      "sources": "Verder lezen",
      "breadcrumb": "Kruimelpad"
    },
    "hero": {
      "eyebrow": "Construct gids · Voorbereiding",
      "title": "Wat heb je nodig voor een website of webshop?",
      "intro": "Een goed begin zit in een paar heldere keuzes. Verzamel wat je al hebt, noteer wat nog openstaat en gebruik deze gids om je eerste gesprek voor te bereiden.",
      "note": "Een ruwe schets is genoeg om te beginnen. Teksten, beelden en technische keuzes kunnen we daarna samen uitwerken.",
      "action": "Begin met de checklist"
    },
    "checklist": {
      "title": "Dit helpt bij ons eerste gesprek.",
      "intro": "Vink af wat je al hebt. Wat nog ontbreekt, nemen we mee in het gesprek.",
      "progress": "{done} van {total} punten verzameld",
      "reset": "Vinkjes wissen",
      "items": [
        {
          "id": "goal",
          "title": "Je doel en doelgroep",
          "text": "Voor wie is de site en wat moet een bezoeker kunnen doen?"
        },
        {
          "id": "offer",
          "title": "Je aanbod in grote lijnen",
          "text": "Je belangrijkste diensten of een eerste overzicht van je producten."
        },
        {
          "id": "assets",
          "title": "Beschikbaar materiaal",
          "text": "Bestaande teksten, logo, beelden en voorbeelden die je aanspreken."
        },
        {
          "id": "existing",
          "title": "Je huidige online situatie",
          "text": "Een domeinnaam, bestaande website en de diensten die je gebruikt."
        },
        {
          "id": "planning",
          "title": "Je prioriteiten en planning",
          "text": "Wat eerst nodig is, je gewenste moment van livegang en een budgetrichting."
        }
      ]
    },
    "common": {
      "title": "Voor iedere website.",
      "intro": "Begin met het werk dat je doet en de mensen die je wilt bereiken. Dat helpt ons bepalen welke inhoud en functies ertoe doen.",
      "items": [
        {
          "title": "1 · Doel, bezoekers en volgende stap",
          "text": "Schrijf in een paar zinnen wat je onderneming doet. Maak daarna concreet waarom iemand je website zou bezoeken.",
          "bullets": [
            "Wie wil je bereiken en welke vragen hebben die mensen?",
            "Wat moeten bezoekers kunnen doen: je werk bekijken, contact opnemen, een afspraak aanvragen of bestellen?",
            "Welke drie dingen moeten ze over jouw onderneming onthouden?"
          ]
        },
        {
          "title": "2 · Je aanbod en de eerste teksten",
          "text": "Een lijst met onderwerpen is een bruikbaar vertrekpunt. Zet informatie die al bestaat bij elkaar, ook als die nog herschreven moet worden.",
          "bullets": [
            "Een korte introductie, je belangrijkste diensten en contactgegevens die je wilt publiceren.",
            "Voorbeelden van je werk en de uitleg die erbij hoort.",
            "Welke informatie verandert regelmatig, en wie houdt die bij?"
          ]
        },
        {
          "title": "3 · De visuele basis",
          "text": "Verzamel materiaal dat laat zien hoe je onderneming eruitziet en aanvoelt.",
          "bullets": [
            "Je logo, liefst ook als vectorbestand, en eventuele kleuren, lettertypen of een huisstijlhandleiding.",
            "Eigen foto's in de oorspronkelijke kwaliteit en beschikbare product- of teambeelden.",
            "Twee of drie websites die je aanspreken, met per voorbeeld wat je goed vindt."
          ]
        },
        {
          "title": "4 · Wat er al is",
          "text": "Breng je bestaande website en de diensten eromheen in kaart. Dat helpt bij het plannen van een uitbreiding of verhuizing.",
          "bullets": [
            "Je huidige URL, domein- en hostingaanbieder en wie de accounts beheert.",
            "Pagina's, bestanden en bestaande adressen die je wilt behouden.",
            "Boekingen, nieuwsbrief, e-mail of andere diensten waarmee de site moet samenwerken."
          ]
        }
      ]
    },
    "shop": {
      "title": "Maak je een webshop? Verzamel ook dit.",
      "intro": "Bij een winkel hoort naast de presentatie ook dagelijks werk. Een kleine productlijst en een beschrijving van je werkwijze maken dat tastbaar.",
      "items": [
        {
          "title": "1 · Een eerste productbestand",
          "text": "Een eenvoudige spreadsheet is een goed begin. Geef elke variant een eigen regel als gegevens zoals prijs of voorraad verschillen.",
          "bullets": [
            "Naam, artikelnummer of SKU, korte beschrijving en beschikbare foto's.",
            "Prijs, valuta en varianten zoals maat, kleur of uitvoering.",
            "Voorraad of beschikbaarheid, materiaal en relevante afmetingen of gewicht."
          ]
        },
        {
          "title": "2 · Hoe je assortiment werkt",
          "text": "Beschrijf hoe klanten kiezen en hoe je producten organiseert.",
          "bullets": [
            "Welke producten of collecties horen bij elkaar?",
            "Zijn er unieke stukken, producten op bestelling of wisselende voorraden?",
            "Heb je een bestaande productexport, voorraadbron of winkel die moet worden gekoppeld?"
          ]
        },
        {
          "title": "3 · Betalen en bezorgen",
          "text": "Noteer je gewenste verkoopgebieden en hoe een bestelling bij de klant komt. De passende diensten kiezen we daarna samen.",
          "bullets": [
            "Gewenste betaalmethoden en eventuele bestaande betaal- of verzendaanbieders.",
            "Verkooplanden, afhalen of verzenden, en bekende verzendkosten of verpakkingsgegevens.",
            "Je bestaande werkwijze voor retourneren, klantvragen en ordermeldingen."
          ]
        },
        {
          "title": "4 · De winkel beheren",
          "text": "Bedenk wie straks met de winkel werkt en welke handelingen vaak terugkomen.",
          "bullets": [
            "Wie voegt producten toe, past prijzen aan en verwerkt bestellingen?",
            "Welke ordergegevens of meldingen heb je nodig?",
            "Zijn er gegevens die je wilt overzetten, of koppelingen met administratie of voorraad?"
          ]
        }
      ],
      "service": {
        "label": "De volgende stap",
        "title": "Van je productlijst naar je eigen webshop.",
        "text": "Construct brengt je productinformatie, ontwerp en techniek samen. Bekijk hoe we een webshop opbouwen rond je assortiment, de bestelroute en het dagelijkse beheer.",
        "link": "Een webshop laten maken"
      }
    },
    "planning": {
      "title": "Spreek ook af wat eerst komt.",
      "paragraphs": [
        "Maak onderscheid tussen wat nodig is voor de eerste publicatie en wat later kan volgen. Een heldere productpresentatie en een werkende bestelroute kunnen bijvoorbeeld belangrijker zijn dan een uitgebreide configurator.",
        "Noem je gewenste livegang, momenten waarop jij feedback kunt geven en een budgetrichting. We nemen de bouw en eventuele terugkerende kosten voor hosting, platformen en andere diensten apart mee in het gesprek."
      ]
    },
    "start": {
      "title": "Met deze drie antwoorden kunnen we beginnen.",
      "questions": [
        "Wij maken of bieden … voor …",
        "Onze website of webshop moet bezoekers helpen om …",
        "We hebben al … en zoeken vooral hulp bij …"
      ],
      "note": "Deel voor het eerste gesprek de namen en URL's van bestaande diensten. Eventuele toegang regelen we later via een passende uitnodiging; wachtwoorden zijn niet nodig in het contactformulier."
    },
    "related": {
      "title": "Waar wil je mee verder?",
      "text": "Een website voor je verhaal, of een winkel voor je producten? Bekijk hoe we die twee trajecten aanpakken."
    },
    "teaser": {
      "title": "Wat kun je alvast voorbereiden?",
      "text": "Van een eerste idee tot je teksten, beelden en productgegevens: onze gids helpt je de juiste informatie bij elkaar te brengen.",
      "link": "Lees de voorbereidingsgids"
    },
    "sourcesNote": "Voorbeelden van productgegevens en varianten vind je ook in de officiële Shopify-documentatie. De keuze voor een winkelplatform bespreken we per project.",
    "sourceLink": "Productgegevens en varianten"
  },
  "en": {
    "meta": {
      "title": "Planning a website or online store: what to prepare | Construct",
      "description": "Prepare for your website or online store: goals, content, images, domain and product details. A practical guide and checklist for a first conversation."
    },
    "labels": {
      "home": "The studio",
      "name": "Preparation guide",
      "contents": "In this guide",
      "common": "For every website",
      "shop": "Extra for online stores",
      "planning": "Timing & budget",
      "start": "The first conversation",
      "related": "From preparation to making",
      "contact": "Discuss your idea",
      "sources": "Further reading",
      "breadcrumb": "Breadcrumb"
    },
    "hero": {
      "eyebrow": "Construct guide · Preparation",
      "title": "What do you need before building a website or online store?",
      "intro": "A good start comes from a few clear decisions. Gather what you have, note what is still open and use this guide to prepare for a first conversation.",
      "note": "An initial sketch is enough to start. We can develop the content, imagery and technical choices together afterwards.",
      "action": "Start with the checklist"
    },
    "checklist": {
      "title": "Useful for our first conversation.",
      "intro": "Tick what you already have. We can discuss what is still missing.",
      "progress": "{done} of {total} items gathered",
      "reset": "Clear ticks",
      "items": [
        {
          "id": "goal",
          "title": "Your goal and audience",
          "text": "Who is the site for, and what should a visitor be able to do?"
        },
        {
          "id": "offer",
          "title": "An outline of your services or products",
          "text": "Your main services or an initial overview of your products."
        },
        {
          "id": "assets",
          "title": "Available material",
          "text": "Existing text, logo, images and examples you like."
        },
        {
          "id": "existing",
          "title": "Your current online setup",
          "text": "A domain name, an existing website and the services you use."
        },
        {
          "id": "planning",
          "title": "Your priorities and timing",
          "text": "What is needed first, your intended launch and an idea of your budget."
        }
      ]
    },
    "common": {
      "title": "For every website.",
      "intro": "Start with the work you do and the people you want to reach. That helps us identify which content and features matter.",
      "items": [
        {
          "title": "1 · Purpose, visitors and next steps",
          "text": "Describe what your business does in a few sentences. Then explain why someone would visit your website.",
          "bullets": [
            "Who do you want to reach, and what questions do they have?",
            "What should visitors be able to do: explore your work, get in touch, request an appointment or place an order?",
            "Which three things should they remember about your business?"
          ]
        },
        {
          "title": "2 · Your services and initial content",
          "text": "A list of topics is a useful starting point. Gather information that already exists, even if it needs rewriting.",
          "bullets": [
            "A short introduction, your main services and the contact details you want to publish.",
            "Examples of your work and the explanations that go with them.",
            "Which information changes regularly, and who keeps it up to date?"
          ]
        },
        {
          "title": "3 · A visual starting point",
          "text": "Gather material that shows how your business looks and feels.",
          "bullets": [
            "Your logo, preferably including a vector version, and any colours, fonts or brand guidelines.",
            "Your own photos in their original quality and available product or team images.",
            "Two or three websites you like, with a note about what works for you in each one."
          ]
        },
        {
          "title": "4 · What already exists",
          "text": "Map your current website and the services around it. This helps us plan an extension or a migration.",
          "bullets": [
            "Your current URL, domain and hosting providers, and who manages the accounts.",
            "Pages, files and existing addresses you want to keep.",
            "Booking, newsletter, email or other services the site needs to work with."
          ]
        }
      ]
    },
    "shop": {
      "title": "Building an online store? Gather these too.",
      "intro": "A store involves everyday work as well as presentation. A small product list and a description of your workflow make that concrete.",
      "items": [
        {
          "title": "1 · An initial product file",
          "text": "A simple spreadsheet is a good start. Give each variant a separate row when details such as price or stock differ.",
          "bullets": [
            "Name, article number or SKU, short description and available photos.",
            "Price, currency and variants such as size, colour or edition.",
            "Stock or availability, materials and relevant dimensions or weight."
          ]
        },
        {
          "title": "2 · How your range works",
          "text": "Describe how customers choose and how you organise your products.",
          "bullets": [
            "Which products or collections belong together?",
            "Do you sell unique pieces, made-to-order products or changing stock?",
            "Do you have an existing product export, stock source or store that needs connecting?"
          ]
        },
        {
          "title": "3 · Payments and delivery",
          "text": "Note your intended sales regions and how an order reaches the customer. We can then choose suitable services together.",
          "bullets": [
            "Preferred payment methods and any existing payment or shipping providers.",
            "Sales countries, collection or delivery, and known shipping costs or packaging details.",
            "Your current process for returns, customer questions and order notifications."
          ]
        },
        {
          "title": "4 · Running the store",
          "text": "Think about who will use the store and which tasks come up often.",
          "bullets": [
            "Who adds products, changes prices and processes orders?",
            "Which order details or notifications do you need?",
            "Is there data to migrate, or a connection to accounting or stock management?"
          ]
        }
      ],
      "service": {
        "label": "The next step",
        "title": "From your product list to your own online store.",
        "text": "Construct brings your product information, design and development together. Explore how we build an online store around your range, checkout journey and everyday management.",
        "link": "Explore our e-commerce service"
      }
    },
    "planning": {
      "title": "Agree on what comes first.",
      "paragraphs": [
        "Separate what is needed for the first publication from what can follow later. Clear product presentation and a working checkout might matter more at launch than an elaborate configurator.",
        "Share your intended launch, when you can give feedback and an idea of your budget. We discuss development and any recurring costs for hosting, platforms and other services separately."
      ]
    },
    "start": {
      "title": "These three answers are enough to begin.",
      "questions": [
        "We make or offer … for …",
        "Our website or online store should help visitors …",
        "We already have … and mainly need help with …"
      ],
      "note": "For the first conversation, share the names and URLs of existing services. We can arrange access later through a suitable invitation; passwords are not needed in the contact form."
    },
    "related": {
      "title": "Where would you like to go next?",
      "text": "A website for your story, or a store for your products? Explore how we approach these two projects."
    },
    "teaser": {
      "title": "What can you prepare already?",
      "text": "From an initial idea to your content, images and product details, our guide helps you gather the right information.",
      "link": "Read the preparation guide"
    },
    "sourcesNote": "You can also find examples of product details and variants in Shopify's official documentation. We discuss the choice of commerce platform for each project.",
    "sourceLink": "Product details and variants"
  },
  "tr": {
    "meta": {
      "title": "Web sitesi veya e-ticaret öncesi hazırlık rehberi | Construct",
      "description": "Web sitesi veya e-ticaret projen için hedef, içerik, görsel, domain ve ürün bilgilerini hazırla. İlk görüşmeye yardımcı pratik rehber ve kontrol listesi."
    },
    "labels": {
      "home": "Stüdyo",
      "name": "Hazırlık rehberi",
      "contents": "Bu rehberde",
      "common": "Her web sitesi için",
      "shop": "E-ticaret için ek hazırlık",
      "planning": "Zamanlama ve bütçe",
      "start": "İlk görüşme",
      "related": "Hazırlıktan uygulamaya",
      "contact": "Fikrini konuşalım",
      "sources": "Ek okuma",
      "breadcrumb": "Sayfa yolu"
    },
    "hero": {
      "eyebrow": "Construct rehberi · Hazırlık",
      "title": "Web sitesi veya e-ticaret sitesi yaptırmadan önce ne hazırlamalısın?",
      "intro": "İyi bir başlangıç, birkaç konuyu netleştirmekle mümkün. Elindekileri bir araya getir, açık kalan noktaları not et ve ilk görüşmeye hazırlanırken bu rehberden yararlan.",
      "note": "Başlamak için ilk taslak yeterli. Metinleri, görselleri ve teknik tercihleri sonrasında birlikte geliştirebiliriz.",
      "action": "Kontrol listesiyle başla"
    },
    "checklist": {
      "title": "İlk görüşmemizde işimize yarayacaklar.",
      "intro": "Hazır olanları işaretle. Eksik kalanları birlikte konuşabiliriz.",
      "progress": "{total} maddenin {done} tanesi hazır",
      "reset": "İşaretleri temizle",
      "items": [
        {
          "id": "goal",
          "title": "Hedefin ve hedef kitlen",
          "text": "Site kimin için, ziyaretçi hangi işlemleri yapabilmeli?"
        },
        {
          "id": "offer",
          "title": "Ürün veya hizmetlerinin ana hatları",
          "text": "Temel hizmetlerin veya ürünlerine dair ilk liste."
        },
        {
          "id": "assets",
          "title": "Elindeki malzemeler",
          "text": "Mevcut metinler, logo, görseller ve beğendiğin örnekler."
        },
        {
          "id": "existing",
          "title": "Web’deki mevcut durumun",
          "text": "Domain, mevcut web sitesi ve kullandığın servisler."
        },
        {
          "id": "planning",
          "title": "Önceliklerin ve zamanlaman",
          "text": "Önce nelerin gerektiği, hedeflediğin yayın zamanı ve düşündüğün bütçe."
        }
      ]
    },
    "common": {
      "title": "Her web sitesi için.",
      "intro": "Yaptığın işten ve ulaşmak istediğin insanlardan başla. Bu, hangi içerik ve işlevlerin önemli olduğunu belirlememize yardımcı olur.",
      "items": [
        {
          "title": "1 · Amaç, ziyaretçi ve sonraki adım",
          "text": "İşletmenin ne yaptığını birkaç cümleyle anlat. Sonrasında birinin neden siteni ziyaret edeceğini somutlaştır.",
          "bullets": [
            "Kime ulaşmak istiyorsun, bu insanların hangi soruları var?",
            "Ziyaretçi neleri yapabilmeli: çalışmalarını incelemek, iletişim kurmak, randevu talep etmek veya sipariş vermek?",
            "İşletmen hakkında hangi üç şeyi hatırlamalı?"
          ]
        },
        {
          "title": "2 · Hizmetlerin ve ilk metinler",
          "text": "Bir konu listesi, başlangıç için işe yarar. Yeniden yazılması gerekse bile mevcut bilgileri bir araya getir.",
          "bullets": [
            "Kısa bir tanıtım, temel hizmetlerin ve yayımlamak istediğin iletişim bilgileri.",
            "Çalışmalarından örnekler ve bunlara eşlik eden açıklamalar.",
            "Hangi bilgiler düzenli değişiyor, bunları kim güncel tutacak?"
          ]
        },
        {
          "title": "3 · Görsel başlangıç noktası",
          "text": "İşletmenin nasıl göründüğünü ve hissettirdiğini anlatan malzemeleri topla.",
          "bullets": [
            "Logon, tercihen vektör sürümüyle birlikte; varsa renkler, fontlar veya marka kılavuzu.",
            "Orijinal kalitesindeki kendi fotoğrafların ve mevcut ürün veya ekip görselleri.",
            "Beğendiğin iki veya üç web sitesi ve her birinde neyi beğendiğine dair kısa bir not."
          ]
        },
        {
          "title": "4 · Mevcut yapı",
          "text": "Mevcut web siteni ve çevresindeki servisleri listele. Bu bilgiler, geliştirme veya taşıma işini planlamamıza yardımcı olur.",
          "bullets": [
            "Mevcut URL’in, domain ve hosting sağlayıcıların, hesapları kimin yönettiği.",
            "Korumak istediğin sayfalar, dosyalar ve mevcut adresler.",
            "Sitenin birlikte çalışması gereken rezervasyon, bülten, e-posta veya diğer servisler."
          ]
        }
      ]
    },
    "shop": {
      "title": "E-ticaret sitesi için bunları da ekle.",
      "intro": "Mağazanın sunumu kadar günlük işleri de var. Küçük bir ürün listesi ve çalışma biçiminin açıklaması, bu ihtiyaçları somutlaştırır.",
      "items": [
        {
          "title": "1 · İlk ürün dosyası",
          "text": "Basit bir elektronik tabloyla başlayabilirsin. Fiyat veya stok gibi bilgiler farklıysa her varyanta ayrı bir satır ver.",
          "bullets": [
            "Ad, ürün numarası veya SKU, kısa açıklama ve mevcut fotoğraflar.",
            "Fiyat, para birimi ve beden, renk ya da versiyon gibi varyantlar.",
            "Stok veya bulunabilirlik, malzeme ve ilgili ölçü ya da ağırlık bilgileri."
          ]
        },
        {
          "title": "2 · Ürün grubunun işleyişi",
          "text": "Müşterilerin nasıl seçim yaptığını ve ürünlerini nasıl düzenlediğini anlat.",
          "bullets": [
            "Hangi ürünler veya koleksiyonlar birbiriyle ilişkili?",
            "Tek parçalar, sipariş üzerine üretilen ürünler veya değişken stoklar var mı?",
            "Mevcut bir ürün dışa aktarımı, stok kaynağı veya bağlanması gereken mağaza var mı?"
          ]
        },
        {
          "title": "3 · Ödeme ve teslimat",
          "text": "Nerede satış yapmak istediğini ve siparişin müşteriye nasıl ulaştığını not et. Uygun servisleri sonrasında birlikte seçeriz.",
          "bullets": [
            "İstediğin ödeme yöntemleri ve varsa mevcut ödeme veya kargo sağlayıcıların.",
            "Satış ülkeleri, elden teslim veya kargo seçeneği, bilinen kargo maliyetleri veya paket bilgileri.",
            "İade, müşteri soruları ve sipariş bildirimleri için mevcut çalışma biçimin."
          ]
        },
        {
          "title": "4 · Mağazayı yönetmek",
          "text": "Mağazayı kimin kullanacağını ve sık tekrarlanan işleri düşün.",
          "bullets": [
            "Ürünleri kim ekliyor, fiyatları kim değiştiriyor, siparişleri kim işliyor?",
            "Hangi sipariş bilgilerine veya bildirimlerine ihtiyacın var?",
            "Taşınacak veriler veya muhasebe ve stok yönetimiyle bağlantı gerekiyor mu?"
          ]
        }
      ],
      "service": {
        "label": "Sonraki adım",
        "title": "Ürün listenden kendi e-ticaret sitene.",
        "text": "Construct, ürün bilgilerini, tasarımı ve yazılımı bir araya getirir. Ürünlerini sunan, sipariş sürecini ve günlük yönetimi gözeten bir mağazayı nasıl kurguladığımızı incele.",
        "link": "E-ticaret tasarım hizmetini incele"
      }
    },
    "planning": {
      "title": "Önce ne gerektiğini de konuşalım.",
      "paragraphs": [
        "İlk yayında gerekli olanları, sonradan eklenebileceklerden ayır. Örneğin anlaşılır bir ürün sunumu ve çalışan bir sipariş süreci, ilk aşamada kapsamlı bir ürün yapılandırıcısından daha öncelikli olabilir.",
        "Hedeflediğin yayın zamanını, geri bildirim verebileceğin dönemleri ve düşündüğün bütçeyi paylaş. Geliştirme maliyeti ile hosting, platform ve diğer servislerin olası düzenli maliyetlerini ayrı ayrı konuşuruz."
      ]
    },
    "start": {
      "title": "Bu üç cevapla başlayabiliriz.",
      "questions": [
        "Biz … için … üretiyor veya sunuyoruz.",
        "Web sitemiz veya mağazamız, ziyaretçinin … yapmasına yardımcı olmalı.",
        "Elimizde … var; özellikle … konusunda desteğe ihtiyacımız var."
      ],
      "note": "İlk görüşme için mevcut servislerin adlarını ve URL’lerini paylaşman yeterli. Gereken erişimleri daha sonra uygun bir davetle düzenleyebiliriz; iletişim formuna şifre yazmana gerek yok."
    },
    "related": {
      "title": "Nereden devam etmek istersin?",
      "text": "Hikâyen için bir web sitesi mi, ürünlerin için bir mağaza mı? Bu iki işe nasıl yaklaştığımızı incele."
    },
    "teaser": {
      "title": "Şimdiden neler hazırlayabilirsin?",
      "text": "İlk fikrinden metinlerine, görsellerine ve ürün bilgilerine kadar doğru malzemeleri bir araya getirmen için bir rehber.",
      "link": "Hazırlık rehberini oku"
    },
    "sourcesNote": "Ürün bilgileri ve varyant örneklerini Shopify’ın resmi dokümantasyonunda da inceleyebilirsin. E-ticaret platformu seçimini her proje için ayrıca değerlendiriyoruz.",
    "sourceLink": "Ürün bilgileri ve varyantlar"
  }
} satisfies Record<Locale, PreparationGuideCopy>;
