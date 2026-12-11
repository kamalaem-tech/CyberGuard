import { content, type Language } from "./content";
import type { ScanResult } from "./scanner";

type ThreatGuide = {
  title: string;
  explanation: string;
  mechanics: string;
  signs: string[];
  example: string;
  prevention: string;
  safeAction: string;
};

type Lesson = {
  title: string;
  description: string;
  objectives: string[];
  content: string[];
  example: string;
  recommendations: string[];
};

type Education = {
  threats: { title: string; description: string; jump: string; mechanics: string; signs: string; example: string; prevention: string; safeAction: string; guides: ThreatGuide[] };
  scanner: { title: string; description: string; privacy: string; limits: string; guidance: string; steps: Record<ScanResult["level"], string[]> };
  academy: { title: string; description: string; objectives: string; lesson: string; example: string; recommendations: string; modules: Lesson[] };
};

export const education = {
  az: {
    threats: {
      title: "Onlayn təhlükələri tanıyın",
      description: "Fişinqi, saxta saytları, zərərli keçidləri və dələduzluğu tanıyın. Hər vəziyyətdə hansı əlamətlərə baxmalı və necə davranmalı olduğunuzu öyrənin.",
      jump: "Təhlükə kateqoriyaları",
      mechanics: "Necə baş verir?",
      signs: "Xəbərdarlıq əlamətləri",
      example: "Vəziyyət nümunəsi",
      prevention: "Qarşısını necə almalı?",
      safeAction: "Nə etməli?",
      guides: [
        {
          title: "Fişinq hücumları",
          explanation: "Fişinq etibarlı şəxsin və ya qurumun adından sizi məlumat verməyə, pul köçürməyə və ya zərərli fayl açmağa sövq edən aldatmadır.",
          mechanics: "E-poçt, SMS və ya sosial şəbəkə mesajı hesab, sifariş və ya dərslə bağlı gözlənilməz tələb irəli sürür. Məqsəd qərarınızı tələsdirməkdir.",
          signs: ["Göndəricinin ünvanı göstərilən adla uyğun gəlmir.", "Hesabın bağlanacağı deyilir və təcili giriş, ödəniş və ya kod tələb olunur."],
          example: "Universitetdən gəldiyi iddia olunan mesaj təqaüdü saxlamaq üçün hesabda dərhal giriş tələb edir.",
          prevention: "Xidmətləri ünvanını bildiyiniz rəsmi sayt və ya tətbiqdən açın. Mümkündürsə, hesabda keçid açarı və ya əlavə doğrulama qurun.",
          safeAction: "Mesajdakı əlaqə məlumatından istifadə etmədən sorğunu rəsmi kanaldan dəqiqləşdirin. Şübhəli mesajı platformaya bildirin.",
        },
        {
          title: "Saxta vebsaytlar",
          explanation: "Saxta sayt tanış xidmətin görünüşünü təqlid edir və giriş məlumatı, ödəniş və ya şəxsi məlumat istəyə bilər.",
          mechanics: "Şübhəli reklam, axtarış nəticəsi və ya mesaj sizi rəsmi xidmətə bənzəyən səhifəyə aparır. Loqo və HTTPS saytın kimliyini təsdiqləmir.",
          signs: ["Domen səhv yazılıb və ya xidmətin adi ünvanından fərqlənir.", "Səhifə gözlənilmədən kart məlumatı, təsdiq kodu və ya əlavə ödəniş istəyir."],
          example: "Çatdırılma səhifəsinə bənzəyən sayt bağlamanı təhvil vermək üçün kiçik məbləğ ödəməyinizi istəyir.",
          prevention: "Giriş və ödəniş üçün rəsmi tətbiqdən və ya saxladığınız etibarlı əlfəcindən istifadə edin. Domeni tanıdığınız ünvanla müqayisə edin.",
          safeAction: "Səhifəni bağlayın. Kart məlumatı ötürmüsünüzsə, rəsmi nömrə ilə bankınıza müraciət edin.",
        },
        {
          title: "Zərərli linklər",
          explanation: "Zərərli link sizi təhlükəli səhifəyə yönləndirə və ya istəmədiyiniz faylı endirməyə sövq edə bilər.",
          mechanics: "Keçid mesajda, şərhdə və ya QR kodunda görünə bilər. Qısaldılmış ünvan təyinatı gizlədə, keçid isə sizi başqa ünvana yönləndirə bilər.",
          signs: ["Ünvanın təyinatı aydın deyil və ya mesajın mövzusuna uyğun gəlmir.", "Keçid gözlənilməz fayl endirməyi və ya proqram quraşdırmağı təklif edir."],
          example: "Sinif qrupunda yayılan keçid imtahan cədvəli vəd edir, amma tanınmayan faylın endirilməsini istəyir.",
          prevention: "Keçidi açmadan təyinatını yoxlayın və gözlədiyiniz resursu rəsmi mənbədən tapın. Brauzeri və cihazı yeniləyin.",
          safeAction: "Faylı açmayın və icazə verməyin. Göndəricini tanısanız belə, keçidin məqsədini ayrıca kanaldan dəqiqləşdirin.",
        },
        {
          title: "Onlayn dələduzluq",
          explanation: "Onlayn dələduzluq saxta təklif və ya münasibət vasitəsilə pul və şəxsi məlumat əldə etməyə çalışır.",
          mechanics: "Saxta iş, sərmayə və ya satış təklifi əvvəlcə inam yaradır, sonra sizi tələsdirir və ya ödənişi platformadan kənara çıxarmağa çalışır.",
          signs: ["Qazanc və ya mükafat zəmanəti verilir, yaxud əvvəlcədən ödəniş tələb olunur.", "Qarşı tərəf qorunan ödəniş üsulundan və ya rəsmi yazışmadan yayınır."],
          example: "Satıcı çox ucuz telefon üçün beh istəyir və ödənişi elan platformasından kənarda qəbul edir.",
          prevention: "Satıcını və təklifi müstəqil mənbələrdən yoxlayın. Ticarət platformasının qorunan ödəniş üsullarından istifadə edin.",
          safeAction: "Ödənişi dayandırın, yazışmanı saxlayın və platformaya bildirin. Pul köçürmüsünüzsə, bankla mümkün qədər tez əlaqə saxlayın.",
        },
      ],
    },
    scanner: {
      title: "Şübhəli link və mesajları yoxlayın",
      description: "Link və ya mesajın mətnini daxil edin. Nümayiş skaneri ümumi risk əlamətlərini izah edir və növbəti addımları göstərir.",
      privacy: "Təhlil brauzerinizdə aparılır. Daxil etdiyiniz mətn serverə göndərilmir və skaner linkləri açmır.",
      limits: "Bunlar sadə qaydalara əsaslanan nümunəvi nəticələrdir. Skaner saytın təhlükəsiz və ya zərərli olduğunu təsdiqləmir.",
      guidance: "Təhlükəsiz növbəti addımlar",
      steps: {
        low: ["Göndəricini və ünvanı rəsmi mənbədən yenə də yoxlayın.", "Giriş və ödəniş üçün xidmətin rəsmi tətbiqini açın."],
        medium: ["Sorğunu göndəricidən ayrıca, etibarlı kanalla təsdiqləyin.", "Sorğu dəqiqləşənədək linki açmayın və məlumat paylaşmayın."],
        high: ["Linki açmayın, fayl endirməyin və mesajı platformaya bildirin.", "Artıq məlumat paylaşmısınızsa, təsirlənən hesabı rəsmi tətbiqdən qoruyun; ödəniş məlumatı paylaşılıbsa bankınızla əlaqə saxlayın."],
      },
    },
    academy: {
      title: "Rəqəmsal təhlükəsizlik akademiyası",
      description: "Beş praktik dərslə şübhəli mesajları tanımağı, hesablarınızı qorumağı və onlayn qərarlarınızı yoxlamağı öyrənin.",
      objectives: "Öyrənmə məqsədləri",
      lesson: "Dərsin məzmunu",
      example: "Praktik nümunə",
      recommendations: "Təhlükəsizlik tövsiyələri",
      modules: [
        {
          title: content.az.lessons[0].title,
          description: content.az.lessons[0].intro,
          objectives: ["Göndəricinin adını tam ünvandan ayırd etmək.", "Təcili tələbi ayrıca kanaldan yoxlamaq."],
          content: content.az.lessons[0].body,
          example: "Müəllim adından gələn mesaj faylı açmağınızı istəyir. Məktəbin rəsmi platformasından müəllimə yazıb faylın göndərildiyini təsdiqləyin.",
          recommendations: ["Təsdiqlənməmiş qoşmanı açmayın.", "Şübhəli mesajı e-poçt xidmətində fişinq kimi bildirin."],
        },
        {
          title: content.az.lessons[1].title,
          description: content.az.lessons[1].intro,
          objectives: ["Unikal parolların təkrar istifadədən doğan riski necə azaltdığını öyrənmək.", "Keçid açarı və iki mərhələli doğrulamanın rolunu anlamaq."],
          content: content.az.lessons[1].body,
          example: "Oyun hesabının parolu sızıb və həmin parolu başqa saytda da istifadə etmisiniz. Hər hesab üçün fərqli parol yaradın və son girişləri yoxlayın.",
          recommendations: ["Hesab bildirişlərini aktiv edin.", "Gözləmədiyiniz giriş təsdiqi sorğusunu rədd edin."],
        },
        {
          title: "Zərərli linklərdən necə qorunmalı?",
          description: content.az.lessons[2].intro,
          objectives: ["Linkin görünən mətnini və təyinat ünvanını fərqləndirmək.", "Gözlənilməz fayl və qısaldılmış keçidlərə düzgün reaksiya vermək."],
          content: content.az.lessons[2].body,
          example: "Tədbirə qeydiyyat üçün qısaldılmış link göndərilib. Təşkilatçının rəsmi tədbir səhifəsindən qeydiyyat formasını tapın.",
          recommendations: ["Təyinatı aydın olmayan linkləri açmayın.", "Gözlənilməz fayl və ya proqram təklifini qəbul etməyin."],
        },
        {
          title: "Saxta vebsaytları necə müəyyən etməli?",
          description: "Ödəniş və girişdən əvvəl saytın domenini və mənbəyini yoxlamağı öyrənin.",
          objectives: ["Rəsmi domeni oxşar ünvandan ayırmaq.", "HTTPS-in nəyi qoruduğunu anlamaq."],
          content: ["Axtarış nəticəsindəki reklam və ya tanış loqo saytın kimliyini təsdiqləmir. Domeni etibarlı əlfəcin, rəsmi tətbiq və ya başqa etibarlı mənbə ilə müqayisə edin.", "HTTPS cihazınızla açdığınız sayt arasındakı əlaqəni şifrələyir. Saytın kimə məxsus olduğunu ayrıca yoxlayın."],
          example: "Mağazanın adını daşıyan reklam sizi fərqli domendəki giriş ekranına yönəldir. Mağazanın rəsmi tətbiqindən sifarişi yoxlayın.",
          recommendations: ["Ödəniş səhifəsində ünvanı yenidən yoxlayın.", "Şübhəli sayta kart məlumatı vermisinizsə, bankla rəsmi kanaldan əlaqə saxlayın."],
        },
        {
          title: "Onlayn dələduzluqdan qorunma",
          description: "Saxta təklifləri yoxlayın və ödəniş üçün təhlükəsiz addımları seçin.",
          objectives: ["Təzyiq, zəmanətli qazanc və əvvəlcədən ödəniş tələblərini tanımaq.", "Şübhəli təklifi yoxlamaq və bildirmək."],
          content: ["Təklifin arxasında duran şəxsi və ya şirkəti müstəqil mənbələrdən yoxlayın. Rəyləri müxtəlif mənbələrdən oxuyun və qaytarma şərtlərinə baxın.", "Satıcı qorunan ödənişdən yayınırsa və ya dərhal pul istəyirsə, sövdələşməni dayandırın. Şübhə olduqda yazışmanı və ödəniş qəbzini saxlayın."],
          example: "Uzaqdan iş təklifi işə başlamaq üçün avadanlıq haqqı istəyir. Vakansiyanı şirkətin rəsmi karyera səhifəsində yoxlayın və ödəniş etməyin.",
          recommendations: ["Platformadan kənar ödəniş tələblərini qəbul etməyin.", "Şübhəli təklifi platformaya bildirin. Ödəmisinizsə, bankla əlaqə saxlayın."],
        },
      ],
    },
  },
  en: {
    threats: {
      title: "Recognize online threats",
      description: "Learn to spot phishing, fake websites, malicious links, and scams. See the warning signs for each threat and what to do if you encounter one.",
      jump: "Threat categories",
      mechanics: "How it works",
      signs: "Warning signs",
      example: "Example scenario",
      prevention: "How to prevent it",
      safeAction: "What to do",
      guides: [
        {
          title: "Phishing attacks",
          explanation: "Phishing impersonates a trusted person or organization to persuade you to share information, send money, or open a harmful attachment.",
          mechanics: "An email, text, or social message makes an unexpected request about an account, purchase, or class. The sender tries to rush your decision.",
          signs: ["The sender’s full address does not match the displayed name.", "The message threatens account closure and asks you to sign in, pay, or share a code urgently."],
          example: "A message claiming to be from your university asks you to sign in immediately to keep your scholarship.",
          prevention: "Open services through a known official address or app. Set up a passkey or additional verification where available.",
          safeAction: "Verify the request through an official channel you already know. Report the message as suspected phishing.",
        },
        {
          title: "Fake websites",
          explanation: "A fake site imitates a familiar service and may ask for login details, a payment, or personal information.",
          mechanics: "An ad, search result, or message leads you to a page that resembles an official service. A familiar logo and HTTPS do not establish the site’s identity.",
          signs: ["The domain is misspelled or differs from the service’s usual address.", "The page unexpectedly asks for card details, a verification code, or an additional payment."],
          example: "A page that looks like a delivery service asks you to pay a small fee before it will deliver a package.",
          prevention: "Use the official app or a trusted bookmark for logins and payments. Compare the domain with the address you know.",
          safeAction: "Close the page. If you entered card details, contact your bank using its official number.",
        },
        {
          title: "Malicious links",
          explanation: "A malicious link can send you to a harmful page or prompt an unwanted download.",
          mechanics: "A link may appear in a message, comment, or QR code. A short address can hide its destination, and the link may redirect elsewhere.",
          signs: ["The destination is unclear or unrelated to the message.", "The link asks you to download an unexpected file or install software."],
          example: "A link posted in a class chat promises the exam schedule but asks you to download an unfamiliar file.",
          prevention: "Check the destination before opening a link and find expected resources through official sources. Keep your browser and device up to date.",
          safeAction: "Avoid opening the file or granting permissions. Confirm the purpose of the link separately, even if you know the sender.",
        },
        {
          title: "Online scams",
          explanation: "An online scam uses a deceptive offer or relationship to try to obtain money or personal information.",
          mechanics: "A fake job, investment, or sale builds trust, then pressures you to act or moves the payment outside the platform.",
          signs: ["The offer promises guaranteed returns or a prize, or asks for an upfront fee.", "The other party avoids protected payment options or official messaging."],
          example: "A seller advertises a very cheap phone, asks for a deposit, and insists on taking payment outside the marketplace.",
          prevention: "Check the seller and the offer through independent sources. Use the marketplace’s protected payment options.",
          safeAction: "Stop the payment, keep the conversation, and report the offer to the platform. If you already sent money, contact your bank promptly.",
        },
      ],
    },
    scanner: {
      title: "Check suspicious links and messages",
      description: "Enter a link or the text of a message. The demo scanner explains common warning signs and suggests what to do next.",
      privacy: "Analysis runs in your browser. Your text stays on the device, and the scanner never opens submitted links.",
      limits: "These results are illustrative and use simple rules. The scanner cannot verify whether a site is safe or malicious.",
      guidance: "Safe next steps",
      steps: {
        low: ["Still verify the sender and destination through an official source.", "Open the service’s official app for sign-ins or payments."],
        medium: ["Use a separate, trusted channel to confirm the request with the sender.", "Wait for confirmation before opening the link or sharing information."],
        high: ["Avoid opening the link or downloading files. Report the message to the platform.", "If you shared information, secure the affected account through its official app. Contact your bank if payment details were involved."],
      },
    },
    academy: {
      title: "Digital safety academy",
      description: "Five practical modules help you spot suspicious messages, protect your accounts, and make safer decisions online.",
      objectives: "Learning objectives",
      lesson: "Lesson content",
      example: "Practical example",
      recommendations: "Security recommendations",
      modules: [
        {
          title: "How to recognize phishing attacks",
          description: content.en.lessons[0].intro,
          objectives: ["Distinguish a display name from the full sender address.", "Verify an urgent request over a separate channel."],
          content: content.en.lessons[0].body,
          example: "A message from an apparent teacher asks you to open a file. Use the school’s official platform to ask the teacher whether they sent it.",
          recommendations: ["Avoid opening attachments you cannot verify.", "Report the message as phishing in your email service."],
        },
        {
          title: content.en.lessons[1].title,
          description: content.en.lessons[1].intro,
          objectives: ["Explain how unique passwords reduce the risk of reuse.", "Understand what passkeys and two-step verification add."],
          content: content.en.lessons[1].body,
          example: "A gaming account password was exposed, and you reused it elsewhere. Set a different password for every affected account and review recent sign-ins.",
          recommendations: ["Enable account alerts.", "Decline sign-in approval prompts that you did not initiate."],
        },
        {
          title: "How to avoid malicious links",
          description: content.en.lessons[2].intro,
          objectives: ["Distinguish the text of a link from its destination.", "Respond safely to unexpected files and shortened links."],
          content: content.en.lessons[2].body,
          example: "A shortened link offers event registration. Find the form through the organizer’s official event page.",
          recommendations: ["Avoid links with destinations you cannot establish.", "Decline unexpected prompts to download a file or install software."],
        },
        {
          title: "How to identify fake websites",
          description: "Check a site’s domain and source before signing in or paying.",
          objectives: ["Distinguish an official domain from a lookalike address.", "Understand what HTTPS protects."],
          content: ["A sponsored search result or a familiar logo does not establish the site’s identity. Compare the domain with a trusted bookmark, an official app, or another reliable source.", "HTTPS encrypts the connection between your device and the site you opened. Check who runs the site separately."],
          example: "An ad using a store’s name leads to a sign-in page on a different domain. Check your order in the store’s official app.",
          recommendations: ["Check the address again on the payment page.", "If you entered card details on a suspicious site, contact your bank through an official channel."],
        },
        {
          title: "Protection against online scams",
          description: "Check offers independently and choose safer payment options.",
          objectives: ["Recognize pressure, guaranteed returns, and requests for upfront payments.", "Know how to verify and report a suspicious offer."],
          content: ["Check the person or company behind an offer through independent sources. Read reviews from several sources and check the return terms.", "If a seller avoids a protected payment method or demands money immediately, stop the transaction. Keep the conversation and any payment receipt if you suspect a scam."],
          example: "A remote job offer requests an equipment fee before your start date. Find the vacancy on the company’s official careers page and avoid paying.",
          recommendations: ["Decline requests to pay outside the marketplace.", "Report suspicious offers to the platform. If you paid, contact your bank."],
        },
      ],
    },
  },
} satisfies Record<Language, Education>;

export type EducationPage = "threats" | "scanner" | "academy";

export function getPageMetadata(pathname: string, language: Language) {
  switch (pathname) {
    case "/threats":
    case "/scanner":
    case "/academy": {
      const key = pathname.slice(1) as EducationPage;
      const page = education[language][key];
      return { title: `${page.title} | CyberGuard`, description: page.description };
    }
    default:
      return { title: content[language].metaTitle, description: content[language].metaDescription };
  }
}
