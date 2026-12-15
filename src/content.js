// All user-facing copy lives here (Polish), so text can be edited without touching layout code.

export const NAV_LINKS = [
  { href: '#dlaczego', label: 'Zalety badania krwi' },
  { href: '#objawy', label: 'Objawy' },
  { href: '#co-zrobic', label: 'Wykonanie morfologii' },
];

export const SYMPTOMS = [
  'Przewlekłe zmęczenie i senność',
  'Osłabienie i brak energii',
  'Częste bóle głowy lub zawroty',
  'Bladość skóry, zimne dłonie i stopy',
  'Zadyszka lub kołatanie serca przy małym wysiłku',
  'Częste infekcje, wolno gojące się rany',
  'Siniaki, które pojawiają się znikąd',
  'Wypadające włosy, łamliwe paznokcie',
  'Bóle mięśni lub stawów bez wyraźnej przyczyny',
  'Niezamierzona utrata wagi',
  'Uczucie ciągłego pragnienia',
  'Utrzymujące się złe samopoczucie',
];

export const SYMPTOM_VERDICTS = [
  {
    min: 0,
    text: 'Wiele chorób długo nie daje objawów, prewencyjne badanie i tak warto wykonać raz w roku.',
  },
  {
    min: 1,
    text: 'Te sygnały mogą mieć wiele przyczyn, często niegroźnych. Jeśli trwają od dłuższego czasu, warto skonsultować to z lekarzem i poprosić o morfologię.',
  },
  {
    min: 3,
    text: 'Widzisz u siebie kilka niepokojących objawów, warto umówić się do lekarza pierwszego kontaktu jeszcze w tym tygodniu.',
  },
];

export const REASONS = [
  {
    title: 'Wiedza o własnym zdrowiu',
    text: 'Badania krwi robi się po to, żeby sprawdzić stan swojego zdrowia.',
  },
  {
    title: 'Szybkie wykrycie problemów',
    text: 'Regularna profilaktyka pozwala wykryć nieprawidłowości, na które można dzięki temu szybko zareagować. Wyłapane na wczesnym etapie będą o wiele mniejszym problemem.',
  },
  {
    title: 'Odpowiedź na niepokojące objawy',
    text: 'Jeśli skarżysz się na przewlekłe zmęczenie, niewyjaśnione bóle czy infekcje, badanie pomoże znaleźć przyczynę takiego stanu. Często są to tylko niedobory, które wynikają z nieodpowiedniej diety czy trybu życia.',
  },
  {
    title: 'Lepszy stan zdrowia',
    text: 'Informacje, które uzyskasz z tego szybkiego badania, mogą bezpośrednio poprawić jakość Twojego życia.',
  },
];

export const STEPS = [
  {
    title: 'Umów wizytę u lekarza pierwszego kontaktu',
    text: 'Zadzwoń, umów się online albo przyjdź bezpośrednio do przychodni.',
  },
  {
    title: 'Powiedz o objawach',
    text: 'Nawet te, które wydają się nieistotne, mogą mieć znaczenie. Powiedz lekarzowi, kiedy ostatnio została wykonana morfologia. Jeśli ponad rok temu, tym bardziej poproś o skierowanie na badania krwi.',
  },
  {
    title: 'Pobranie krwi na czczo',
    text: 'Wodę możesz pić, ale nic nie jedz przez około 10 godzin przed wizytą, ma to wpływ na wynik badań. Pobranie trwa kilka minut, a wyniki dostaniesz zwykle po około 2 dniach.',
  },
  {
    title: 'Wróć z wynikami do lekarza',
    text: 'Niech specjalista wypowie się na temat Twoich wyników. Możliwe, że dostaniesz zalecenia zdrowotne czy skierowanie na dalsze badania.',
  },
];
