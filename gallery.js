const themes=["Όλες","Προφορά","Σχολικά βιβλία","Διαθεματικά","Γραμματική","Λέξεις και ορθογραφία","Μικρές τάξεις","Για εκπαιδευτικούς"]
const apps=[["Sounds English to Me · Professional",1,"Ακουστική διάκριση ήχων της βρετανικής προφοράς, με 14 ενότητες και συνθετικές φωνές.","https://apokrit1.github.io/sounds-english-studio/",0],["Αγγλικά Ε΄ Δημοτικού",2,"Διαδραστικό σχολικό βιβλίο με ιστορίες, λεξιλόγιο, ακρόαση και εξάσκηση.","https://apokrit1.github.io/coursebook-fifth-grade-english/",3],["Αγγλικά ΣΤ΄ Δημοτικού",2,"Ψηφιακό σχολικό βιβλίο και ασκήσεις λεξιλογίου με ηχητικά παραδείγματα.","https://apokrit1.github.io/student-book-sixth-grade-english/",4],["Mediterranean Quest",3,"Διαθεματική περιπέτεια για τη Μεσόγειο, βασισμένη στην πρώτη ενότητα του βιβλίου της ΣΤ΄.","https://apokrit1.github.io/mediterranean-quest-pages/",2],["Sentence Express",4,"Βάλε τις λέξεις στη σειρά για προτάσεις, αρνήσεις ή ερωτήσεις στον απλό ενεστώτα. A1–A2, με επεξήγηση λαθών.","https://apokrit1.github.io/english-apps-lab/sentence-express/"],["Present Simple Practice",4,"Συμπλήρωσε προτάσεις από τράπεζα λέξεων και συμβουλέψου τους κανόνες του απλού ενεστώτα.","https://appcrafting-playground-09.lovable.app/"],["Present Tense Showdown",4,"Διάλεξε ερώτηση και ξεχώρισε πότε χρησιμοποιούμε Present Simple και πότε Present Continuous.","https://present-tense-champions.lovable.app/"],["Present Playtime",4,"Εξάσκηση στη διάκριση απλού και διαρκείας ενεστώτα.","https://present-playtime-pal.lovable.app/"],["Choose the Correct Tense",4,"Επίλεξε τον κατάλληλο χρόνο με βάση τα συμφραζόμενα και δες γιατί αν κάνεις λάθος.","https://apokrit1.github.io/present-tense-challenge/"],["Word Train",5,"Φτιάξε αλυσίδα αγγλικών λέξεων σε ένα παιχνίδι εναντίον του υπολογιστή.","https://word-train-adventure.lovable.app/"],["Jumble Words",5,"Βάλε τα γράμματα στη σωστή σειρά για να σχηματίσεις αγγλικές λέξεις.","https://plan-to-pinnacle.lovable.app/"],["Spell Food and Drinks",5,"Εξασκήσου στην ορθογραφία λέξεων για φαγητά και ποτά.","https://apokrit1.github.io/spell-food-and-drinks/"],["Spell the Animal Names",5,"Παιχνίδι ορθογραφίας με αγγλικές ονομασίες ζώων.","https://apokrit1.github.io/spell-animal-names/"],["6–7 Meme Number Speller",5,"Σύντομη εξάσκηση στη γραφή αγγλικών αριθμών.","https://apokrit1.github.io/number-speller/"],["Interactive Petshop Vocabulary",5,"Οπτικό λεξικό με αγγλικό λεξιλόγιο για κατοικίδια.","https://apokrit1.github.io/pet-shop-vocabulary/"],["Mood Master",5,"Δραστηριότητα λεξιλογίου για διαθέσεις και συναισθήματα.","https://gemini.google.com/share/ecfec3c823cf"],["Christmas Word Adventure",5,"Παιχνίδι με αγγλικό χριστουγεννιάτικο λεξιλόγιο.","https://apokrit1.github.io/christmas-vocabulary-practice/"],["Color Recognition Game · Νοέμβριος",6,"Παιχνίδι αναγνώρισης των χρωμάτων στα Αγγλικά.","https://apokrit1.github.io/english-apps-lab/color-match-adventure/"],["Color Recognition Game · Μάρτιος",6,"Δεύτερη δραστηριότητα αναγνώρισης των χρωμάτων, από την ανάρτηση του Μαρτίου.","https://gemini.google.com/share/17635c1cfc3f"],["Pop the Letters A–E",6,"Παιχνίδι αναγνώρισης των πρώτων αγγλικών γραμμάτων.","https://apokrit1.github.io/pop-the-letters-a-e/"],["Balloon Pop · P, Q, R",6,"Αναγνώρισε τα αγγλικά γράμματα P, Q και R.","https://apokrit1.github.io/balloon-pop-pqr/"],["Balloon Keys Game",6,"Παιχνίδι με μπαλόνια για εξοικείωση με γράμματα και πλήκτρα.","https://balloonkeys-guhrq4jq.manus.space/"],["Αγγλικά Α΄ Δημοτικού · Α0",6,"Διαδραστικό υλικό πρώτης επαφής με τα Αγγλικά.","https://apokrit1.github.io/english-apps-lab/grade-1-english-a0/"],["Cities · Reading Comprehension",3,"Εξάσκηση στην κατανόηση αγγλικού κειμένου για πόλεις.","https://apokrit1.github.io/english-apps-lab/cities-reading/"],["Igor Sikorsky",3,"Αγγλικό εκπαιδευτικό υλικό με θέμα τη ζωή και το έργο του Igor Sikorsky.","https://apokrit1.github.io/english-apps-lab/igor-sikorsky/"],["Mythical Creatures and Their Hobbies",3,"Διαθεματική δραστηριότητα στα Αγγλικά με μυθικά πλάσματα και χόμπι.","https://egpdr3lk7z7w.space.minimax.io/"],["Math Tug of War",3,"Διαδραστικό παιχνίδι μαθηματικών σε μορφή διελκυστίνδας.","https://tug-o-math-fun.lovable.app/"],["A Different School · Unit 2",2,"Συμπληρωματική δραστηριότητα για τη σχολική ενότητα A Different School.","https://apokrit1.github.io/english-apps-lab/different-school/"],["Nadine’s Daily Routine · Unit 2",2,"Δραστηριότητα για καθημερινές συνήθειες με τη Nadine.","https://apokrit1.github.io/english-apps-lab/nadine-daily-routine/"],["Αγγλικά Δ΄ · Unit 2, δραστηριότητα 1",2,"Η πρώτη διαδραστική δραστηριότητα της ανάρτησης για την ενότητα 2 της Δ΄ Δημοτικού.","https://gemini.google.com/share/399f401b652f"],["Αγγλικά Δ΄ · Unit 2, δραστηριότητα 2",2,"Η δεύτερη διαδραστική δραστηριότητα της ίδιας ενότητας.","https://gemini.google.com/share/08f5f102c0ae"],["Animal Chores Platform 3.0",4,"Ιστορία και δραστηριότητες με ζώα που κάνουν δουλειές του σπιτιού, για χρήση του Present Continuous.","https://apokrit1.github.io/english-apps-lab/animal-chores-3/"],["App Creator Studio",7,"Εργαλείο για εκπαιδευτικούς που θέλουν να σχεδιάζουν διαδραστικές δραστηριότητες χωρίς κώδικα.","https://teach-app-craft.lovable.app/"],["Coloring Pages for All",7,"Εργαλείο για δημιουργία χρωμοσελίδων και αξιοποίησή τους στο μάθημα.","https://gemini.google.com/share/49edefc652d7"],["Sports Matching Game",5,"Παιχνίδι αντιστοίχισης για λεξιλόγιο αθλημάτων.","https://9jaunua58rxx.space.minimax.io/"],["A Minimal Pairs Game",1,"Ακουστική εξάσκηση με ζευγάρια αγγλικών λέξεων που διαφέρουν σε έναν ήχο.","https://oghrayro.manus.space/versions/v0.8/"]]
apps.push(["Sound Signal · Listen and Choose",1,"Άκουσε λέξεις με βρετανική προφορά και διάλεξε ποια από τις δύο παρόμοιες λέξεις άκουσες. A1–A2.","https://apokrit1.github.io/english-apps-lab/sound-signal/"]);
apps.push(...[["Knowledge Quiz",3,"Δέκα ερωτήσεις γενικών γνώσεων στα Αγγλικά, με άμεση βαθμολογία.","https://apokrit1.github.io/english-apps-lab/knowledge-quiz/"],["English Verb Master",4,"Κάρτες 55 ρημάτων, κουίζ Simple Past και Present Perfect με εξήγηση των λαθών.","https://apokrit1.github.io/english-apps-lab/english-verb-master/"],["Λεξιλόγιο Δ΄ Δημοτικού · Unit 1",2,"Διάλεξε την ελληνική μετάφραση λέξεων για το σχολείο και τα μαθήματα.","https://apokrit1.github.io/english-apps-lab/grade-4-unit-1-vocabulary/"]]);
apps.push(...[["Prepositions of Time",4,"Δεκαπέντε ερωτήσεις επιλογής των in, on, at με δίγλωσση εξήγηση στα λάθη.","https://apokrit1.github.io/english-apps-lab/prepositions-of-time/"],["Tech it Easy! 2 · Test 2",2,"Διαδραστικό τεστ για τα μαθήματα 7–12 με λεξιλόγιο, γραμματική και παραγωγή γραπτού λόγου.","https://apokrit1.github.io/english-apps-lab/tech-it-easy-2-test-2/"]]);
apps.push(...[["Numbers 1–10 Recognition",6,"Άκου τους αριθμούς 1–10 και διάλεξε τη σωστή αγγλική λέξη.","https://apokrit1.github.io/english-apps-lab/number-recognition/"],["Math Whiz",3,"Λύσε μια αριθμητική πράξη και σχημάτισε την αγγλική λέξη του αποτελέσματος.","https://apokrit1.github.io/english-apps-lab/math-whiz/"],["Mascot Coloring Fun",6,"Χρωμάτισε τις μασκότ Mary και Terry, άλλαξε χρώματα ή εκτύπωσε τη ζωγραφιά.","https://apokrit1.github.io/english-apps-lab/mascot-coloring/"],["World Flag Quiz",3,"Αναγνώρισε σημαίες 81 χωρών, επίλεξε ήπειρο και άκουσε την αγγλική ονομασία.","https://apokrit1.github.io/english-apps-lab/world-flag-quiz/"]]);
apps.push(["Our Multicultural Class · ΣΤ΄ Unit 1",2,"Διάβασε και άκουσε τις ιστορίες για Ουκρανία, Αλβανία και Γεωργία και συμπλήρωσε τους πίνακες.","https://apokrit1.github.io/english-apps-lab/grade-6-unit-1-blogger/"]);
apps.push(["Market Basket",5,"Μάθε 24 τρόφιμα με εικονογραφημένες κάρτες και ήχο. Διάβασε τις λίστες και διάλεξε προϊόντα χωρίς γραπτές ετικέτες. A1–A2: a/an, μερίδες και δοχεία.","https://apokrit1.github.io/english-apps-lab/market-basket/"]);
apps.push(["Parcel Patrol · Willow Town",4,"Διάβασε στοιχεία τοποθεσίας και παράδωσε δέματα στον χάρτη της πόλης. A1–A2: next to, between, opposite, on the corner.","https://apokrit1.github.io/english-apps-lab/parcel-patrol/"]);
apps.push(["Lost Property Office",5,"Άκου περιγραφές χαμένων αντικειμένων και αναγνώρισε χρώμα και σχέδιο. 16 αντικείμενα, 32 ηχογραφημένα μηνύματα, A1–A2.","https://apokrit1.github.io/english-apps-lab/lost-property/"]);
apps.push(["Museum Day Planner",3,"Διάβασε τι θέλει να δει κάθε ομάδα και οργάνωσε την επίσκεψη με βάση το ωράριο. A1–A2, 16 αποστολές, πολλαπλές έγκυρες λύσεις.","https://apokrit1.github.io/english-apps-lab/museum-day/"]);
apps.push(["Travel Desk · Compare & Choose",4,"Διάβασε ταξιδιωτικές απαιτήσεις, διάλεξε εισιτήριο και ολοκλήρωσε σύγκριση τιμής ή διάρκειας. A1–A2, 16 αποστολές, δίγλωσσο Why?.","https://apokrit1.github.io/english-apps-lab/travel-desk/"]);
apps.push(["Story Workshop · Put it together",4,"Οργάνωσε γεγονότα στη σωστή σειρά, εξήγησε τη σύνδεσή τους, άκουσε και αφηγήσου. A1–A2, 16 μικρές ιστορίες με δίγλωσσο Why?.","https://apokrit1.github.io/english-apps-lab/story-workshop/"]);
apps.push(["Radio Studio · Ask & Listen", 4, "Γίνε δημοσιογράφος: επίλεξε την κατάλληλη ερώτηση, άκου την απάντηση και κατέγραψε τη σωστή πληροφορία. A1–A2, 16 συνεντεύξεις με δίγλωσσο Why?.", "https://apokrit1.github.io/english-apps-lab/radio-studio/"]);
const english = {
  "https://apokrit1.github.io/english-apps-lab/radio-studio/": ["Radio Studio · Ask & Listen", "Choose a question to obtain a missing fact, listen to the guest and complete the report. A1–A2, 16 interviews with bilingual Why? feedback."],
  "https://apokrit1.github.io/english-apps-lab/story-workshop/": ["Story Workshop · Put it together","Build a coherent story, explain the connections, then listen and retell. A1–A2, 16 short stories with bilingual Why? feedback."],
  "https://apokrit1.github.io/english-apps-lab/travel-desk/": ["Travel Desk · Compare & Choose","Read a traveller’s request, recommend a ticket and complete a comparison of price or journey time. A1–A2, 16 missions with bilingual explanations."],
  "https://apokrit1.github.io/english-apps-lab/museum-day/": ["Museum Day Planner","Read museum visitors’ requests and build a feasible timetable. A1–A2, 16 missions with valid alternative schedules."],
  "https://apokrit1.github.io/english-apps-lab/lost-property/": ["Lost Property Office","Listen to lost-property messages and match both the colour and the mark. 16 objects, 32 recorded messages, A1–A2."],
  "https://apokrit1.github.io/english-apps-lab/parcel-patrol/": ["Parcel Patrol · Willow Town","Read location clues and deliver parcels on a town map. A1–A2: next to, between, opposite and on the corner."],
  "https://apokrit1.github.io/english-apps-lab/market-basket/": ["Market Basket","Study 24 foods with illustrated flashcards and audio, then match shopping lists to unlabelled product pictures. A1–A2: a/an, food portions and containers."],
  "https://apokrit1.github.io/english-apps-lab/grade-6-unit-1-blogger/": ["Our Multicultural Class · Grade 6 Unit 1","Read and listen to reports about Ukraine, Albania and Georgia, then complete the geography tables."],

  "https://apokrit1.github.io/english-apps-lab/number-recognition/": ["Numbers 1–10 Recognition","Listen to numbers 1–10 and choose the matching English number word."],
  "https://apokrit1.github.io/english-apps-lab/math-whiz/": ["Math Whiz","Solve an arithmetic problem and spell its answer in English."],
  "https://apokrit1.github.io/english-apps-lab/mascot-coloring/": ["Mascot Coloring Fun","Colour the Mary and Terry mascots, change colours, or print your picture."],
  "https://apokrit1.github.io/english-apps-lab/world-flag-quiz/": ["World Flag Quiz","Identify the flags of 81 countries, choose a region, and listen to each country’s English name."],

  "https://apokrit1.github.io/english-apps-lab/prepositions-of-time/": ["Prepositions of Time","Fifteen questions on in, on or at, with bilingual explanations after errors."],
  "https://apokrit1.github.io/english-apps-lab/tech-it-easy-2-test-2/": ["Tech it Easy! 2 · Test 2","Interactive test for lessons 7–12 covering vocabulary, grammar, context and writing."],

  "https://apokrit1.github.io/english-apps-lab/knowledge-quiz/": ["Knowledge Quiz","Ten general-knowledge questions in English with immediate scoring."],
  "https://apokrit1.github.io/english-apps-lab/english-verb-master/": ["English Verb Master","Study 55 verb flashcards and practise the simple past and present perfect, with explanations after errors."],
  "https://apokrit1.github.io/english-apps-lab/grade-4-unit-1-vocabulary/": ["Grade 4 English · Unit 1 Vocabulary","Choose Greek translations for vocabulary about school places and subjects."],

  "https://apokrit1.github.io/english-apps-lab/sound-signal/": ["Sound Signal · Listen and Choose", "Listen to British English minimal pairs and choose the word you heard. Ten rounds, A1–A2."],
  "https://apokrit1.github.io/sounds-english-studio/": [
    "Sounds English to Me · Professional",
    "Practise distinguishing British English speech sounds across 14 sections, using synthetic voices."
  ],
  "https://apokrit1.github.io/coursebook-fifth-grade-english/": [
    "Grade 5 English",
    "An interactive coursebook with stories, vocabulary, listening and practice activities."
  ],
  "https://apokrit1.github.io/student-book-sixth-grade-english/": [
    "Grade 6 English",
    "A digital coursebook and vocabulary exercises with audio examples."
  ],
  "https://apokrit1.github.io/mediterranean-quest-pages/": [
    "Mediterranean Quest",
    "A cross-curricular adventure around the Mediterranean, based on Unit 1 of the Grade 6 coursebook."
  ],
  "https://apokrit1.github.io/english-apps-lab/sentence-express/": [
    "Sentence Express",
    "Put words in order to form affirmative sentences, negatives or questions in the present simple. A1–A2, with explanations after errors."
  ],
  "https://appcrafting-playground-09.lovable.app/": [
    "Present Simple Practice",
    "Complete sentences using a word bank and refer to the present simple grammar rules."
  ],
  "https://present-tense-champions.lovable.app/": [
    "Present Tense Showdown",
    "Choose a question and decide when to use the present simple or present continuous."
  ],
  "https://present-playtime-pal.lovable.app/": [
    "Present Playtime",
    "Practise telling the present simple and present continuous apart."
  ],
  "https://apokrit1.github.io/present-tense-challenge/": [
    "Choose the Correct Tense",
    "Choose the appropriate tense from the context, with explanations after errors."
  ],
  "https://word-train-adventure.lovable.app/": [
    "Word Train",
    "Build a chain of English words in a game against the computer."
  ],
  "https://plan-to-pinnacle.lovable.app/": [
    "Jumble Words",
    "Rearrange letters to form English words."
  ],
  "https://apokrit1.github.io/spell-food-and-drinks/": [
    "Spell Food and Drinks",
    "Practise spelling English words for food and drinks."
  ],
  "https://apokrit1.github.io/spell-animal-names/": [
    "Spell the Animal Names",
    "A spelling game featuring English animal names."
  ],
  "https://apokrit1.github.io/number-speller/": [
    "6–7 Meme Number Speller",
    "Quick practice in spelling English numbers."
  ],
  "https://apokrit1.github.io/pet-shop-vocabulary/": [
    "Interactive Petshop Vocabulary",
    "A visual dictionary of English vocabulary for pets."
  ],
  "https://gemini.google.com/share/ecfec3c823cf": [
    "Mood Master",
    "A vocabulary activity about moods and feelings."
  ],
  "https://apokrit1.github.io/christmas-vocabulary-practice/": [
    "Christmas Word Adventure",
    "A game featuring English Christmas vocabulary."
  ],
  "https://apokrit1.github.io/english-apps-lab/color-match-adventure/": [
    "Color Recognition Game · November",
    "A game for recognising colours in English."
  ],
  "https://gemini.google.com/share/17635c1cfc3f": [
    "Color Recognition Game · March",
    "A second colour recognition activity from the March blog post."
  ],
  "https://apokrit1.github.io/pop-the-letters-a-e/": [
    "Pop the Letters A–E",
    "A game for recognising the first letters of the English alphabet."
  ],
  "https://apokrit1.github.io/balloon-pop-pqr/": [
    "Balloon Pop · P, Q, R",
    "Recognise the English letters P, Q and R."
  ],
  "https://balloonkeys-guhrq4jq.manus.space/": [
    "Balloon Keys Game",
    "A balloon game introducing letters and keyboard keys."
  ],
  "https://apokrit1.github.io/english-apps-lab/grade-1-english-a0/": [
    "Grade 1 English · A0",
    "Interactive material for children taking their first steps in English."
  ],
  "https://apokrit1.github.io/english-apps-lab/cities-reading/": [
    "Cities · Reading Comprehension",
    "Practise reading comprehension with an English text about cities."
  ],
  "https://apokrit1.github.io/english-apps-lab/igor-sikorsky/": [
    "Igor Sikorsky",
    "English learning material about the life and work of Igor Sikorsky."
  ],
  "https://egpdr3lk7z7w.space.minimax.io/": [
    "Mythical Creatures and Their Hobbies",
    "A cross-curricular English activity about mythical creatures and hobbies."
  ],
  "https://tug-o-math-fun.lovable.app/": [
    "Math Tug of War",
    "An interactive maths game in a tug-of-war format."
  ],
  "https://apokrit1.github.io/english-apps-lab/different-school/": [
    "A Different School · Unit 2",
    "An additional activity for the coursebook unit A Different School."
  ],
  "https://apokrit1.github.io/english-apps-lab/nadine-daily-routine/": [
    "Nadine’s Daily Routine · Unit 2",
    "Explore daily routines with Nadine."
  ],
  "https://gemini.google.com/share/399f401b652f": [
    "Grade 4 English · Unit 2, Activity 1",
    "The first interactive activity from the Grade 4 Unit 2 blog post."
  ],
  "https://gemini.google.com/share/08f5f102c0ae": [
    "Grade 4 English · Unit 2, Activity 2",
    "The second interactive activity from the same unit."
  ],
  "https://apokrit1.github.io/english-apps-lab/animal-chores-3/": [
    "Animal Chores Platform 3.0",
    "A story and activities about animals doing household chores, practising the present continuous."
  ],
  "https://teach-app-craft.lovable.app/": [
    "App Creator Studio",
    "A tool for teachers who want to create interactive activities without coding."
  ],
  "https://gemini.google.com/share/49edefc652d7": [
    "Coloring Pages for All",
    "A tool for creating colouring pages and using them in the classroom."
  ],
  "https://9jaunua58rxx.space.minimax.io/": [
    "Sports Matching Game",
    "A matching game for sports vocabulary."
  ],
  "https://oghrayro.manus.space/versions/v0.8/": [
    "A Minimal Pairs Game",
    "Listening practice with pairs of English words that differ by one sound."
  ]
};
const enThemes = ["All","Pronunciation","Coursebooks","Cross-curricular","Grammar","Vocabulary & Spelling","Young Learners","For Teachers"];
const translations = {
 el:{title:"Εφαρμογές Αγγλικών",name:"Απόστολος Κριτσινιώτης",intro:"Ψηφιακά βιβλία, παιχνίδια και εργαλεία για το μάθημα των Αγγλικών.",footer:"Απόστολος Κριτσινιώτης · Εκπαιδευτικός Αγγλικών ΠΕ06",nav:"Θεματικές",applications:"Εφαρμογές",language:"Γλώσσα",login:"Απαιτείται σύνδεση Google",count:n=>n===1?"1 εφαρμογή":n+" εφαρμογές"},
 en:{title:"English Learning Apps",name:"Apostolos Kritsiniotis",intro:"Digital coursebooks, games and tools for English language learning.",footer:"Apostolos Kritsiniotis · English Language Teacher (PE06)",nav:"Categories",applications:"Applications",language:"Language",login:"Google sign-in required",count:n=>n===1?"1 app":n+" apps"}
};
let language="el", activeCategory=0;
try {const query=new URLSearchParams(location.search).get("lang");const saved=localStorage.getItem("english-apps-lab-language"); if(query==="en"||query==="el")language=query;else if(saved==="en")language=saved;}catch{}
function setLanguage(next){
 language=next==="en"?"en":"el";
 try{localStorage.setItem("english-apps-lab-language",language)}catch{}
 try{const u=new URL(location.href);u.searchParams.set('lang',language);history.replaceState(null,'',u.href)}catch{}
 const t=translations[language];
 document.documentElement.lang=language;
 document.title=t.title+" · English Apps Lab";
 document.querySelector("#author-name").textContent=t.name;
 document.querySelector("h1").textContent=t.title;
 document.querySelector("#intro").textContent=t.intro;
 document.querySelector("footer").textContent=t.footer;
 document.querySelector("nav").setAttribute("aria-label",t.nav);
 document.querySelector("section").setAttribute("aria-label",t.applications);
 document.querySelector("#language-switch").setAttribute("aria-label",t.language);
 document.querySelectorAll("#language-switch button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===language));
 document.querySelectorAll("nav button").forEach((b,i)=>b.textContent=(language==="en"?enThemes:themes)[i]);
 render(activeCategory);
}
const star=(x,y,s,c='white')=>`<path transform="translate(${x} ${y}) scale(${s})" fill="${c}" d="M0 -12Q1 -1 10 0Q1 1 0 12Q-1 1 -10 0Q-1 -1 0 -12"/>`
const art=[
`<rect width="400" height="210" fill="#c6b5fb"/><circle cx="200" cy="112" r="130" fill="#b29af2"/>
<path d="M0 125Q55 67 98 133T204 130T302 128T410 119" stroke="#e4dcff" fill="none" stroke-width="3"/>
<g transform="rotate(-10 200 108)"><path d="M126 130V98a74 74 0 0 1 148 0v34" fill="none" stroke="#272158" stroke-width="20"/><path d="M126 96a74 74 0 0 1 148 0" fill="none" stroke="#5742aa" stroke-width="11"/>
${[0,1].map(k=>`<g transform="${k?'translate(400 0) scale(-1 1)':''}"><rect x="101" y="106" width="46" height="60" rx="20" fill="#e68622"/><rect x="101" y="101" width="46" height="57" rx="21" fill="#ffda59"/><rect x="130" y="92" width="29" height="82" rx="14" fill="#302565"/><rect x="135" y="95" width="12" height="69" rx="6" fill="#51479d"/></g>`).join('')}</g>
${[12,34,56,28,44,18,8].map((h,i)=>`<rect x="${167+i*10}" y="${113-h/2}" width="6" height="${h}" rx="3" fill="white"/>`).join('')}${star(84,58,1.3)}${star(320,135,1.4,'#ffec82')}${star(346,109,.6)}`,
`<rect width="400" height="210" fill="#a2e8de"/><circle cx="194" cy="115" r="87" fill="#126caa"/><circle cx="190" cy="109" r="84" fill="#218ed2"/>
<clipPath id="earth"><circle cx="190" cy="109" r="84"/></clipPath><g clip-path="url(#earth)" fill="#85dc86"><path d="M110 10H218L194 35 170 41 163 57 143 53 131 68 111 59ZM162 69L178 60 196 64 203 48 216 55 245 38 280 60 278 111 255 103 243 121 232 106 224 87 209 93 198 79 183 82 185 72 163 83Z M163 86L191 88 201 104 222 106 213 121 202 128 199 149 180 171 169 145 171 125 149 121 143 105ZM104 111L132 136 120 163 94 158Z"/><g stroke="white" opacity=".28" fill="none" stroke-width="1.5"><ellipse cx="190" cy="109" rx="47" ry="84"/><path d="M90 105H290M100 55Q190 82 280 55M100 155Q190 131 280 155"/></g></g>
<path d="M104 85C-45 220 225 157 307 65" stroke="#154e71" stroke-width="3" stroke-dasharray="6 6" fill="none"/>
<g transform="translate(308 56) rotate(-35)"><path fill="#f35f42" d="M-39 2L-15 0 4 38 14 38 8 3 39 1 25 10 -24 13Z"/><path fill="#fffdf3" d="M-46 -21L-34 -21 -20 -6H-7L-18 -40 -6 -40 13 -6Q48 -8 46 2Q45 9 10 9L-6 35H-16L-6 9 -34 9Z"/></g>${star(71,52,1.2)}${star(326,155,1.5)}`,
`<rect width="400" height="210" fill="#ffd595"/><circle cx="258" cy="85" r="55" fill="#fff1b1"/><path fill="#ed9364" d="M0 85L47 76 129 126 222 126 313 98 358 83 400 87V155H0"/><path fill="#b75951" d="M0 88L41 95 120 136H250L333 119 400 92V156H0"/><path fill="#309db9" d="M0 133H400V210H0"/><path fill="#166e98" d="M0 154Q55 141 134 165T304 162T400 151V210H0"/><path fill="#154873" d="M0 185Q87 162 178 185T400 173V210H0"/>
<g transform="translate(198 144)"><path d="M0 -113V5" stroke="#3b3654" stroke-width="5"/><path fill="#fffaf0" d="M-6 -100L-6 -9H-70Q-31 -50 -6 -100"/><path fill="#f05a3b" d="M5 -93Q47 -58 62 -10H5Z"/><path fill="#ffad46" d="M5 -55L33 -64 45 -47 5 -34Z"/><path fill="#fff" d="M-83 0H82L58 21H-60Z"/><path fill="#333456" d="M-73 10H71L56 24H-59Z"/><path fill="#f35336" d="M2 -115L35 -108 2 -101Z"/></g><path stroke="#62414c" stroke-width="3" fill="none" d="M63 51q9 -2 17 7q5 -10 15 -11M95 35q8 0 12 6q6 -8 13 -7"/><path stroke="white" stroke-width="3" stroke-linecap="round" d="M58 148h45m157 31h58m-170 0h62m86 -37h30"/>`
]
function book(i){
 const fifth=i===3, colors=fifth?['#ffbfce','#f492b1','#b82855','#ed4875','#ffdc56']:['#b9dafe','#92befc','#223c92','#3c63c9','#62e1cb']
 const [bg,shade,edge,cover,accent]=colors
 return `<rect width="400" height="210" fill="${bg}"/><circle cx="200" cy="110" r="126" fill="${shade}"/>${star(88,54,1.6)}${star(319,158,1.4)}
 <g transform="translate(200 105) rotate(${fifth?-11:10})"><rect x="-63" y="-75" width="132" height="166" rx="11" fill="${edge}"/><rect x="-58" y="-69" width="123" height="155" rx="7" fill="#fff8e4"/><rect x="-68" y="-82" width="133" height="158" rx="10" fill="${cover}"/><path d="M-50 -82V76" stroke="${edge}" stroke-width="5"/><circle cx="7" cy="-7" r="44" fill="${accent}"/><text x="7" y="19" font-family="system-ui" text-anchor="middle" font-weight="850" font-size="75" fill="${edge}">${i+2}</text><path d="M-21 56H35" stroke="white" stroke-width="6" stroke-linecap="round"/></g>
 <g transform="translate(293 44) rotate(28)"><rect width="19" height="90" rx="5" fill="#ffcc42"/><path fill="#ffeac8" d="M0 90H19L10 112Z"/><path fill="#24274b" d="M6 103H14L10 112Z"/><rect width="19" height="14" rx="4" fill="#ff684e"/><path stroke="#fff" stroke-width="5" d="M0 15H19"/></g>`
}

const glyphs=['','↔','▤','◎','Aa','ABC','★','✎'];
const palette=['','#6041a6','#a33660','#007367','#3055a8','#895521','#4a6577','#704d87'];
function render(k){
 activeCategory=k;
 const words=translations[language], labels=language==='en'?enThemes:themes;
 document.querySelectorAll('nav button').forEach((b,j)=>b.setAttribute('aria-pressed',j===k));
 const grid=document.querySelector('section');
 grid.replaceChildren();
 for(const [title,t,desc,url,i] of apps){
  if(k&&k!==t)continue;
  const link=document.createElement('a');
  link.href=url;link.target='_blank';link.rel='noopener noreferrer';
  if(i!==undefined){
   link.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 400 210">'+(art[i]||book(i))+'</svg>');
  }else if(illustratedCovers[url]){
   link.insertAdjacentHTML('beforeend','<svg aria-hidden="true" viewBox="0 0 400 210">'+illustratedCovers[url]+'</svg>');
  }else{
   const tile=document.createElement('div');tile.className='app-icon';tile.style.color=palette[t];tile.setAttribute('aria-hidden','true');tile.textContent=glyphs[t];link.append(tile);
  }
  const article=document.createElement('article');
  const label=document.createElement('small');label.style.color=palette[t];label.textContent=labels[t];
  const h=document.createElement('h2');h.textContent=language==='en'?(english[url]?.[0]??title):title;
  const p=document.createElement('p');p.textContent=language==='en'?(english[url]?.[1]??desc):desc;article.append(label,h,p);
  if(/^https:\/\/(share\.)?gemini\.google(?:\.com)?\//.test(url)){
   const login=document.createElement('span');login.className='app-note';login.textContent=words.login;article.append(login);
  }
  link.append(article);grid.append(link);
 }
 document.querySelector('#app-count').textContent=words.count(grid.children.length);
}
themes.forEach((name,i)=>{const b=document.createElement('button');b.type='button';b.textContent=name;b.onclick=()=>render(i);document.querySelector('nav').append(b)});
document.querySelectorAll('#language-switch button').forEach(b=>b.onclick=()=>setLanguage(b.dataset.lang));
setLanguage(language);
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').then(r=>r.update()).catch(()=>{});
