import type { Locale } from "@core-initiative/common/config";

type Item = { title: string; text: string };
export interface BusinessServiceCopy {
  meta: { title: string; description: string };
  labels: { home: string; name: string; breadcrumb: string; examples: string; control: string; process: string; faq: string; contact: string };
  hero: { eyebrow: string; title: string; text: string; primary: string; secondary: string; stages: string[]; artNote: string };
  intro: Item;
  examples: { title: string; labels: string[]; items: { title: string; situation: string; support: string; review: string }[] };
  control: { title: string; text: string; items: Item[] };
  process: { title: string; items: Item[]; note: string };
  evidence: { label: string; title: string; text: string; note: string; action: string; external: string };
  family: { title: string; text: string; action: string };
  faq: { title: string; items: { question: string; answer: string }[] };
  contact: { title: string; description: string; placeholder: string };
  homeTeaser: { title: string; text: string; link: string };
}

export const businessServiceContent = {
  "nl": {
    "meta": {
      "title": "AI-agents voor bedrijven | Agent · Core Initiative",
      "description": "AI-agents voor bedrijven en kleine teams. Van klantvragen en documentonderzoek tot verbonden werkstromen, met afgebakende toegang en menselijke controle."
    },
    "labels": {
      "home": "De studio",
      "name": "AI-agents voor bedrijven",
      "breadcrumb": "Kruimelpad",
      "examples": "Toepassingen",
      "control": "Jouw regie",
      "process": "De aanpak",
      "faq": "Vragen",
      "contact": "Bespreek je werkproces"
    },
    "hero": {
      "eyebrow": "AI-agents & werkstromen voor bedrijven",
      "title": "AI-agents voor bedrijven.",
      "text": "Een nieuwe klantvraag. Informatie verspreid over documenten. Werk dat steeds opnieuw begint. Agent ontwerpt AI-agents en werkstromen rond zulke concrete taken, met heldere grenzen en ruimte voor jouw oordeel.",
      "primary": "Vertel waar het werk vastloopt",
      "secondary": "Bekijk de toepassingen",
      "stages": [
        "Je vraag",
        "Geselecteerde bronnen",
        "Een voorstel",
        "Jouw beoordeling"
      ],
      "artNote": "Een vraag, relevante context en een voorstel voor menselijke beoordeling. Schematische werkwijze; hier draait geen AI."
    },
    "intro": {
      "title": "Begin bij het werk dat elke dag terugkomt.",
      "text": "Voor zelfstandige ondernemers, kleine teams en bedrijven die een terugkerend proces willen verbeteren. We onderzoeken eerst de taak, de beschikbare informatie en de gevolgen van een fout. Soms is een vaste automatisering genoeg; soms voegt een AI-agent iets toe."
    },
    "examples": {
      "title": "Wat zou een agent voor jouw bedrijf kunnen doen?",
      "labels": [
        "De situatie",
        "De ondersteuning",
        "Jouw rol"
      ],
      "items": [
        {
          "title": "Een antwoord voorbereiden",
          "situation": "Een nieuwe aanvraag komt binnen en vraagt om informatie uit meerdere plekken.",
          "support": "De werkstroom vat de vraag samen, zoekt relevante informatie over je aanbod en bereidt een antwoord als concept voor.",
          "review": "Jij controleert het voorstel en verstuurt het antwoord."
        },
        {
          "title": "Informatie in documenten vinden",
          "situation": "Handleidingen, projectnotities of interne afspraken zijn lastig terug te vinden.",
          "support": "Een kennisassistent zoekt in afgesproken bronnen en toont relevante passages met bronverwijzingen.",
          "review": "Je kunt de bron controleren. Ontbrekende of onduidelijke informatie wordt als zodanig gemarkeerd."
        },
        {
          "title": "Een beslissing voorbereiden",
          "situation": "Je vergelijkt informatie voor een project, een planning of een volgende stap.",
          "support": "Gerichte taken verzamelen en ordenen de informatie tot een overzicht met bronnen en open vragen.",
          "review": "Jij beoordeelt de afwegingen en maakt de keuze."
        }
      ]
    },
    "control": {
      "title": "Jij bepaalt wat zelfstandig mag.",
      "text": "AI kan informatie verkeerd begrijpen of een onjuist voorstel doen. Daarom ontwerpen we de grenzen en controles tegelijk met de werkstroom.",
      "items": [
        {
          "title": "Toegang met een doel",
          "text": "We spreken af welke bronnen en tools nodig zijn en welke handelingen zijn toegestaan."
        },
        {
          "title": "Stoppen bij twijfel",
          "text": "Bij ontbrekende informatie of een stap buiten de afgesproken grenzen gaat de vraag terug naar een mens."
        },
        {
          "title": "Akkoord vóór een handeling",
          "text": "Voor acties met gevolgen bepalen we vooraf wie goedkeurt. Een concept en een verzonden bericht zijn verschillende stappen."
        },
        {
          "title": "Testen met praktijkgevallen",
          "text": "We toetsen normale situaties, uitzonderingen en foutgevallen voordat we afspraken maken over gebruik in je dagelijkse werk."
        }
      ]
    },
    "process": {
      "title": "Van één taak naar een bruikbare werkstroom.",
      "items": [
        {
          "title": "Het proces begrijpen",
          "text": "We bekijken wat je nu doet, welke informatie je gebruikt en waar tijd of aandacht verloren gaat."
        },
        {
          "title": "Een klein voorbeeld bouwen",
          "text": "We kiezen een afgebakende toepassing en maken de invoer, stappen, koppelingen en beoordeling concreet."
        },
        {
          "title": "Samen toetsen",
          "text": "We bekijken uitkomsten aan de hand van realistische voorbeelden. Je ziet wat werkt, wat onzeker blijft en waar aanpassing nodig is."
        },
        {
          "title": "Gebruik en beheer afspreken",
          "text": "We bepalen wie de werkstroom beheert, welke controles nodig blijven en hoe model- of toolkosten worden gevolgd."
        }
      ],
      "note": "Omvang, oplevering, planning en eventuele terugkerende kosten spreken we per project af."
    },
    "evidence": {
      "label": "Uit onze eigen praktijk",
      "title": "AI Team: samenwerken met controle.",
      "text": "AI Team is een eigen engineeringproject van Yiğit Doğan. Het brengt AI-codingagents samen voor planning, uitvoering en controle, met een overdracht aan een mens. Die ervaring nemen we mee in hoe we rollen, bevoegdheden en reviewmomenten ontwerpen.",
      "note": "Een eigen ontwikkelproject. De toepassingen hierboven zijn voorbeelden van mogelijke werkstromen, geen klantcases of live demonstraties.",
      "action": "Bekijk AI Team",
      "external": "opent in een nieuw tabblad"
    },
    "family": {
      "title": "Een eigen expertise, een gedeelde kern.",
      "text": "Agent is de AI-richting binnen Core Initiative. Voor een eigen toepassing of systeemkoppeling kan Tool aansluiten; Construct geeft een dienst een plek op het web. Op Core vertellen we hoe deze disciplines samenkomen.",
      "action": "Lees het verhaal van Core Initiative"
    },
    "faq": {
      "title": "Vragen over AI in je bedrijf.",
      "items": [
        {
          "question": "Wat bedoelen jullie met een AI-agent?",
          "answer": "Een chatvenster zegt op zichzelf weinig over wat een systeem mag doen. Met een AI-agent bedoelen we hier een systeem dat binnen afgesproken grenzen informatie gebruikt en stappen met tools kan uitvoeren. We kiezen per taak hoeveel vrijheid nodig is; een vast proces kan soms beter passen."
        },
        {
          "question": "Met welke toepassing kunnen we beginnen?",
          "answer": "Kies een terugkerende taak met een duidelijke invoer en een resultaat dat je kunt beoordelen. Bijvoorbeeld een aanvraag samenvatten, informatie uit geselecteerde documenten vinden of een antwoord voorbereiden. Een eerste gesprek helpt de omvang af te bakenen."
        },
        {
          "question": "Welke bestaande tools kunnen jullie koppelen?",
          "answer": "Dat hangt af van de beschikbare API’s, toegangsrechten en de kwaliteit van de informatie. We onderzoeken je bestaande documenten en systemen voordat we een koppeling toezeggen. Een lijst met de diensten die je gebruikt is genoeg voor een eerste gesprek."
        },
        {
          "question": "Gaat een agent zelfstandig klanten mailen of gegevens wijzigen?",
          "answer": "Niet standaard. We bepalen vooraf welke stappen alleen een voorstel opleveren en welke handelingen na akkoord mogen plaatsvinden. Voor een eerste toepassing kan het resultaat bijvoorbeeld uitsluitend een concept zijn dat je zelf controleert en verstuurt."
        },
        {
          "question": "Welke informatie moeten we delen?",
          "answer": "Begin met een procesbeschrijving en een paar geanonimiseerde voorbeelden. Eventuele toegang regelen we later via passende uitnodigingen en afgebakende rechten. Deel geen wachtwoorden, API-sleutels of vertrouwelijke klantgegevens in het contactformulier."
        },
        {
          "question": "Wat bepaalt de kosten en planning?",
          "answer": "De taak, het aantal koppelingen, de kwaliteit van de bronnen en de benodigde controles bepalen de omvang. We bespreken ontwikkeling en mogelijke kosten voor modellen, tools, hosting en onderhoud apart, voordat de bouw begint."
        }
      ]
    },
    "contact": {
      "title": "Welke taak wil je beter laten verlopen?",
      "description": "Vertel wat je nu doet, waar de herhaling zit en wat een bruikbaar resultaat zou zijn. Een uitgewerkt AI-plan is niet nodig.",
      "placeholder": "We doen nu … met … en willen vooral … verbeteren."
    },
    "homeTeaser": {
      "title": "AI-agents voor jouw dagelijkse werk.",
      "text": "Concrete toepassingen, heldere bevoegdheden en een eerste stap die bij je bedrijf past.",
      "link": "AI-agents voor bedrijven"
    }
  },
  "en": {
    "meta": {
      "title": "AI agents for business | Agent · Core Initiative",
      "description": "AI agents for businesses and small teams. Support for enquiries, document research and connected workflows, with defined access and human review."
    },
    "labels": {
      "home": "The studio",
      "name": "AI agents for business",
      "breadcrumb": "Breadcrumb",
      "examples": "Applications",
      "control": "Your control",
      "process": "The approach",
      "faq": "Questions",
      "contact": "Discuss your workflow"
    },
    "hero": {
      "eyebrow": "AI agents & workflows for business",
      "title": "AI agents for business.",
      "text": "A new customer enquiry. Information spread across documents. Work that keeps starting over. Agent designs AI agents and workflows around concrete tasks like these, with clear boundaries and room for your judgement.",
      "primary": "Tell us where work gets stuck",
      "secondary": "Explore the applications",
      "stages": [
        "Your question",
        "Selected sources",
        "A proposal",
        "Your review"
      ],
      "artNote": "A question, relevant context and a proposal for human review. An illustrative workflow; no AI runs here."
    },
    "intro": {
      "title": "Start with the work that comes up every day.",
      "text": "For independent businesses, small teams and companies looking to improve a recurring process. We first examine the task, available information and consequences of an error. Sometimes a fixed automation is enough; sometimes an AI agent adds value."
    },
    "examples": {
      "title": "What could an agent help your business do?",
      "labels": [
        "The situation",
        "The support",
        "Your role"
      ],
      "items": [
        {
          "title": "Prepare a customer response",
          "situation": "A new enquiry arrives and needs information from several places.",
          "support": "The workflow summarises the question, finds relevant information about your offer and prepares a draft response.",
          "review": "You check the proposal and send the reply."
        },
        {
          "title": "Find information in documents",
          "situation": "Manuals, project notes or internal agreements are difficult to find.",
          "support": "A knowledge assistant searches agreed sources and presents relevant passages with source references.",
          "review": "You can check the source. Missing or unclear information is marked accordingly."
        },
        {
          "title": "Prepare for a decision",
          "situation": "You are comparing information for a project, a plan or a next step.",
          "support": "Focused tasks gather and organise the information into an overview with sources and open questions.",
          "review": "You review the reasoning and make the decision."
        }
      ]
    },
    "control": {
      "title": "You decide what can run independently.",
      "text": "AI can misunderstand information or produce an incorrect proposal. We design the boundaries and checks alongside the workflow.",
      "items": [
        {
          "title": "Access with a purpose",
          "text": "We agree which sources and tools are needed and which actions are allowed."
        },
        {
          "title": "Stop when uncertain",
          "text": "Missing information or a step outside the agreed boundaries sends the question back to a person."
        },
        {
          "title": "Approval before action",
          "text": "We agree who approves actions with consequences. A draft and a sent message are separate steps."
        },
        {
          "title": "Test against real situations",
          "text": "We check ordinary cases, exceptions and failures before agreeing how the workflow should be used in everyday work."
        }
      ]
    },
    "process": {
      "title": "From one task to a useful workflow.",
      "items": [
        {
          "title": "Understand the process",
          "text": "We look at what you do now, which information you use and where time or attention is lost."
        },
        {
          "title": "Build a small example",
          "text": "We choose a bounded application and make its input, steps, connections and review concrete."
        },
        {
          "title": "Evaluate together",
          "text": "We examine results using realistic examples. You see what works, what remains uncertain and what needs adjusting."
        },
        {
          "title": "Agree on use and management",
          "text": "We decide who manages the workflow, which checks remain necessary and how model or tool costs are tracked."
        }
      ],
      "note": "Scope, deliverables, timing and any recurring costs are agreed for each project."
    },
    "evidence": {
      "label": "From our own practice",
      "title": "AI Team: collaboration with control.",
      "text": "AI Team is an independent engineering project by Yiğit Doğan. It brings AI coding agents together for planning, implementation and checks, with a handoff to a person. That experience informs how we design roles, permissions and review points.",
      "note": "Our own development project. The applications above illustrate possible workflows; they are not client case studies or live demonstrations.",
      "action": "Explore AI Team",
      "external": "opens in a new tab"
    },
    "family": {
      "title": "A distinct expertise, a shared core.",
      "text": "Agent is the AI direction within Core Initiative. Tool can support a custom application or system integration; Construct gives a service a place on the web. On Core, we share how these disciplines connect.",
      "action": "Read the Core Initiative story"
    },
    "faq": {
      "title": "Questions about AI in your business.",
      "items": [
        {
          "question": "What do you mean by an AI agent?",
          "answer": "A chat window alone says little about what a system is allowed to do. Here, an AI agent means a system that uses information and can carry out steps with tools within agreed boundaries. We choose the level of freedom for each task; a fixed process may sometimes fit better."
        },
        {
          "question": "Which application could we start with?",
          "answer": "Choose a recurring task with clear input and a result you can evaluate. Examples include summarising an enquiry, finding information in selected documents or preparing a reply. An initial conversation helps define the scope."
        },
        {
          "question": "Which existing tools can you connect?",
          "answer": "That depends on the available APIs, permissions and information quality. We examine your existing documents and systems before committing to an integration. A list of the services you use is enough for the first conversation."
        },
        {
          "question": "Will an agent email customers or change data independently?",
          "answer": "Not by default. We agree which steps only produce proposals and which actions may happen after approval. An initial application might produce only a draft that you check and send yourself."
        },
        {
          "question": "What information should we share?",
          "answer": "Start with a description of the process and a few anonymised examples. Access can be arranged later through suitable invitations and scoped permissions. Do not share passwords, API keys or confidential customer details in the contact form."
        },
        {
          "question": "What determines the cost and timing?",
          "answer": "The task, number of integrations, source quality and necessary checks determine the scope. We discuss development separately from possible costs for models, tools, hosting and maintenance before building begins."
        }
      ]
    },
    "contact": {
      "title": "Which task would you like to improve?",
      "description": "Tell us what you do now, where the repetition is and what a useful result would look like. You do not need a detailed AI plan.",
      "placeholder": "We currently do … using … and mainly want to improve …"
    },
    "homeTeaser": {
      "title": "AI agents for your everyday work.",
      "text": "Concrete applications, clear permissions and a first step that fits your business.",
      "link": "AI agents for business"
    }
  },
  "tr": {
    "meta": {
      "title": "İşletmeler için AI agent’ları | Agent · Core Initiative",
      "description": "İşletmeler ve küçük ekipler için AI agent’ları. Başvurular, belge araştırması ve bağlantılı iş akışları; sınırları belirli erişim ve insan kontrolüyle."
    },
    "labels": {
      "home": "Stüdyo",
      "name": "İşletmeler için AI agent’ları",
      "breadcrumb": "Sayfa yolu",
      "examples": "Kullanım alanları",
      "control": "Kontrol sende",
      "process": "Yaklaşımımız",
      "faq": "Sorular",
      "contact": "İş akışını konuşalım"
    },
    "hero": {
      "eyebrow": "İşletmeler için AI agent’ları ve iş akışları",
      "title": "İşletmeler için AI agent’ları.",
      "text": "Yeni bir müşteri başvurusu. Belgelere dağılmış bilgiler. Her seferinde yeniden başlayan işler. Agent, bu somut görevler etrafında sınırları açık, senin değerlendirmene alan bırakan AI agent’ları ve iş akışları tasarlar.",
      "primary": "İşin nerede tıkandığını anlat",
      "secondary": "Kullanım alanlarını incele",
      "stages": [
        "İlk soru",
        "Seçilen kaynaklar",
        "Bir öneri",
        "Senin değerlendirmen"
      ],
      "artNote": "Bir soru, ilgili bilgiler ve insan değerlendirmesine sunulan bir öneri. Şematik iş akışı; burada AI çalışmıyor."
    },
    "intro": {
      "title": "Her gün tekrarlanan işten başlayalım.",
      "text": "Tekrarlanan bir süreci geliştirmek isteyen bağımsız işletmeler, küçük ekipler ve şirketler için. Önce görevi, eldeki bilgileri ve bir hatanın sonuçlarını inceleriz. Bazen sabit bir otomasyon yeterlidir; bazen bir AI agent ek değer sağlar."
    },
    "examples": {
      "title": "Bir agent işletmende hangi işe yardımcı olabilir?",
      "labels": [
        "Mevcut durum",
        "Sağladığı destek",
        "Senin rolün"
      ],
      "items": [
        {
          "title": "Müşteri yanıtı hazırlamak",
          "situation": "Yeni bir başvuru geliyor ve farklı yerlerdeki bilgileri bir araya getirmek gerekiyor.",
          "support": "İş akışı talebi özetler, hizmetlerinle ilgili bilgileri bulur ve bir cevap taslağı hazırlar.",
          "review": "Öneriyi sen kontrol eder, cevabı sen gönderirsin."
        },
        {
          "title": "Belgelerde bilgi bulmak",
          "situation": "Kılavuzlara, proje notlarına veya ekip içi kararlara ulaşmak zorlaşıyor.",
          "support": "Bir bilgi asistanı, belirlenen kaynaklarda arama yapıp ilgili bölümleri kaynak bağlantılarıyla sunar.",
          "review": "Kaynağı kontrol edebilirsin. Eksik veya belirsiz bilgiler ayrıca işaretlenir."
        },
        {
          "title": "Bir karara hazırlanmak",
          "situation": "Bir proje, planlama veya sonraki adım için bilgileri karşılaştırıyorsun.",
          "support": "Görevler bilgileri toplar, düzenler ve kaynaklarıyla açık sorularını içeren bir özet oluşturur.",
          "review": "Değerlendirmeleri sen inceler, kararı sen verirsin."
        }
      ]
    },
    "control": {
      "title": "Hangi adımın bağımsız ilerleyeceğini sen belirlersin.",
      "text": "AI bilgiyi yanlış anlayabilir veya hatalı bir öneri üretebilir. Bu yüzden sınırları ve kontrolleri iş akışıyla birlikte tasarlarız.",
      "items": [
        {
          "title": "Amacı belirli erişim",
          "text": "Hangi kaynakların ve araçların gerektiğini, hangi işlemlere izin verildiğini birlikte belirleriz."
        },
        {
          "title": "Belirsizlikte durmak",
          "text": "Bilgi eksikse veya bir adım belirlenen sınırların dışına çıkıyorsa soru yeniden insana döner."
        },
        {
          "title": "İşlemden önce onay",
          "text": "Sonuç doğuran işlemleri kimin onaylayacağını önceden konuşuruz. Bir taslak ile gönderilmiş mesaj ayrı adımlardır."
        },
        {
          "title": "Gerçekçi örneklerle denemek",
          "text": "Günlük kullanımı konuşmadan önce olağan durumları, istisnaları ve hatalı sonuçları birlikte değerlendiririz."
        }
      ]
    },
    "process": {
      "title": "Tek bir görevden işe yarayan bir akışa.",
      "items": [
        {
          "title": "Süreci anlamak",
          "text": "Şu an ne yaptığını, hangi bilgileri kullandığını ve nerede zaman ya da dikkat kaybettiğini inceleriz."
        },
        {
          "title": "Küçük bir örnek kurmak",
          "text": "Kapsamı belirli bir uygulama seçer; girdileri, adımları, bağlantıları ve kontrol noktalarını somutlaştırırız."
        },
        {
          "title": "Birlikte değerlendirmek",
          "text": "Gerçekçi örneklerle sonuçlara bakarız. Neyin çalıştığını, nelerin belirsiz kaldığını ve nerede değişiklik gerektiğini görürsün."
        },
        {
          "title": "Kullanım ve yönetimi netleştirmek",
          "text": "Akışı kimin yöneteceğini, hangi kontrollerin süreceğini ve model ya da araç maliyetlerinin nasıl izleneceğini belirleriz."
        }
      ],
      "note": "Kapsamı, teslimi, zamanlamayı ve olası düzenli maliyetleri her proje için ayrıca konuşuruz."
    },
    "evidence": {
      "label": "Kendi pratiğimizden",
      "title": "AI Team: kontrolü koruyarak birlikte çalışmak.",
      "text": "AI Team, Yiğit Doğan’ın bağımsız mühendislik projesi. AI kodlama agent’larını planlama, uygulama ve kontrol için bir araya getirip sonucu insana devreder. Roller, yetkiler ve inceleme noktalarını tasarlarken bu deneyimden yararlanıyoruz.",
      "note": "Kendi geliştirme projemiz. Yukarıdaki kullanım alanları, olası iş akışlarını anlatıyor; müşteri projesi veya canlı demo değiller.",
      "action": "AI Team’i incele",
      "external": "yeni sekmede açılır"
    },
    "family": {
      "title": "Kendine ait bir uzmanlık, ortak bir çekirdek.",
      "text": "Agent, Core Initiative’in AI tarafı. Özel bir uygulama veya sistem bağlantısı gerektiğinde Tool katılabilir; Construct bir hizmete web’de yer açar. Bu disiplinlerin nasıl birleştiğini Core’da anlatıyoruz.",
      "action": "Core Initiative’in hikâyesini oku"
    },
    "faq": {
      "title": "İşletmende AI kullanımı hakkında sorular.",
      "items": [
        {
          "question": "AI agent ile neyi kastediyorsunuz?",
          "answer": "Bir sohbet penceresi, sistemin hangi işlemleri yapabildiğini tek başına anlatmaz. Burada AI agent derken belirlenen sınırlar içinde bilgileri kullanan ve araçlarla adımlar yürütebilen bir sistemi kastediyoruz. Her görev için gereken hareket alanını seçeriz; bazen sabit bir süreç daha uygun olabilir."
        },
        {
          "question": "Hangi uygulamayla başlayabiliriz?",
          "answer": "Girdisi açık, sonucu değerlendirebileceğin ve tekrarlanan bir iş seçebiliriz. Bir başvuruyu özetlemek, belirli belgelerde bilgi bulmak veya cevap hazırlamak gibi. İlk görüşmede bu işin kapsamını birlikte belirleriz."
        },
        {
          "question": "Kullandığımız hangi araçları bağlayabilirsiniz?",
          "answer": "Bu, mevcut API’lere, erişim yetkilerine ve bilgi kalitesine bağlı. Bir bağlantı için söz vermeden önce belgelerini ve sistemlerini inceleriz. İlk görüşmede kullandığın servisleri listelemen yeterli."
        },
        {
          "question": "Agent kendi başına müşterilere mail atar veya verileri değiştirir mi?",
          "answer": "Varsayılan yaklaşımımız bu değil. Hangi adımın yalnızca öneri üreteceğini, hangi işlemin onaydan sonra yapılabileceğini önceden belirleriz. İlk uygulama, sadece senin inceleyip göndereceğin bir taslak da üretebilir."
        },
        {
          "question": "Hangi bilgileri paylaşmalıyız?",
          "answer": "Sürecin açıklaması ve kimlik bilgileri çıkarılmış birkaç örnekle başlayabiliriz. Gereken erişimleri daha sonra uygun davetler ve kapsamı belirli yetkilerle düzenleriz. İletişim formunda şifre, API anahtarı veya gizli müşteri bilgisi paylaşma."
        },
        {
          "question": "Maliyeti ve zamanlamayı ne belirliyor?",
          "answer": "Görev, bağlantı sayısı, kaynakların kalitesi ve gereken kontroller kapsamı belirler. Geliştirmeye başlamadan önce yazılım işini; model, araç, hosting ve bakımın olası maliyetlerinden ayrı konuşuruz."
        }
      ]
    },
    "contact": {
      "title": "Hangi işinin daha iyi ilerlemesini istersin?",
      "description": "Şu an ne yaptığını, nerede tekrar olduğunu ve işe yarayan bir sonucun nasıl görüneceğini anlat. Ayrıntılı bir AI planına ihtiyacın yok.",
      "placeholder": "Şu an … kullanarak … yapıyoruz; özellikle … kısmını geliştirmek istiyoruz."
    },
    "homeTeaser": {
      "title": "Günlük işlerin için AI agent’ları.",
      "text": "Somut kullanım alanları, açık yetkiler ve işletmene uygun bir ilk adım.",
      "link": "İşletmeler için AI agent’ları"
    }
  }
} satisfies Record<Locale, BusinessServiceCopy>;
