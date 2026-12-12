import type { Locale } from "@core-initiative/common/config";

export const familyStoryTeaser = {
  nl: { label: "Ons eigen initiatief", title: "Het verhaal achter deze familie.", text: "Construct is één van zes specialistische merken binnen Core Initiative. Op Core vertellen we hoe de verschillende werelden ontstaan, wat ze delen en welke rol Construct daarin heeft.", link: "Lees het verhaal op Core" },
  en: { label: "Our own initiative", title: "The story behind this family.", text: "Construct is one of six specialist brands within Core Initiative. On Core, we share how these individual worlds take shape, what connects them and the part Construct plays.", link: "Read the story on Core" },
  tr: { label: "Kendi girişimimiz", title: "Bu ailenin arkasındaki hikâye.", text: "Construct, Core Initiative içindeki altı uzmanlık markasından biri. Farklı dünyaların nasıl doğduğunu, neleri paylaştığını ve Construct’ın bu yapıdaki rolünü Core’da anlatıyoruz.", link: "Hikâyeyi Core’da oku" },
} satisfies Record<Locale, { label: string; title: string; text: string; link: string }>;
