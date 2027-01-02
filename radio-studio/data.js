const MISSIONS = [
  {
    "id": "demo",
    "level": "demo",
    "guest": "Alex",
    "topic": "School clubs",
    "task": "Find out which club Alex goes to.",
    "taskEl": "Μάθε σε ποιον όμιλο πηγαίνει ο Alex.",
    "questions": [
      "Which club do you go to?",
      "When do you go to the club?",
      "Who goes with you?"
    ],
    "questionWhy": [
      [
        "When asks for a time, not the name of a club.",
        "Το When ζητά χρόνο, όχι το όνομα του ομίλου."
      ],
      [
        "Who asks about a person, not a club.",
        "Το Who ζητά πρόσωπο, όχι όμιλο."
      ]
    ],
    "script": "I go to the chess club.",
    "options": [
      "Chess club",
      "Drama club",
      "Art club"
    ],
    "answerWhy": [
      "Listen for the name of the club.",
      "Άκου το όνομα του ομίλου."
    ],
    "exampleEn": "Alex goes to the chess club.",
    "exampleEl": "Ο Alex πηγαίνει στον όμιλο σκακιού."
  },
  {
    "id": "a01",
    "level": "A1",
    "guest": "Mia",
    "topic": "After school",
    "task": "Find out where Mia plays basketball.",
    "taskEl": "Μάθε πού παίζει μπάσκετ η Mia.",
    "questions": [
      "Where do you play basketball?",
      "When do you play basketball?",
      "Who do you play basketball with?"
    ],
    "questionWhy": [
      [
        "When asks about time. We need a place.",
        "Το When ζητά χρόνο. Χρειαζόμαστε τόπο."
      ],
      [
        "Who asks about people. We need a place.",
        "Το Who ζητά πρόσωπα. Χρειαζόμαστε τόπο."
      ]
    ],
    "script": "I play basketball at the sports centre.",
    "options": [
      "At the sports centre",
      "At school",
      "In the park"
    ],
    "answerWhy": [
      "Listen for the place after “at”.",
      "Άκου τον τόπο μετά το “at”."
    ],
    "exampleEn": "Mia plays basketball at the sports centre.",
    "exampleEl": "Η Mia παίζει μπάσκετ στο αθλητικό κέντρο."
  },
  {
    "id": "a02",
    "level": "A1",
    "guest": "Ben",
    "topic": "Daily life",
    "task": "Find out when Ben gets up.",
    "taskEl": "Μάθε τι ώρα σηκώνεται ο Ben.",
    "questions": [
      "What time do you get up?",
      "What do you have for breakfast?",
      "Where do you have breakfast?"
    ],
    "questionWhy": [
      [
        "That asks about food, not the time.",
        "Αυτό ζητά φαγητό, όχι ώρα."
      ],
      [
        "Where asks about a place.",
        "Το Where ζητά τόπο."
      ]
    ],
    "script": "I get up at half past seven.",
    "options": [
      "7:30",
      "7:00",
      "8:30"
    ],
    "answerWhy": [
      "Half past means thirty minutes after the hour.",
      "Το half past σημαίνει και μισή."
    ],
    "exampleEn": "Ben gets up at half past seven.",
    "exampleEl": "Ο Ben σηκώνεται στις επτά και μισή."
  },
  {
    "id": "a03",
    "level": "A1",
    "guest": "Zoe",
    "topic": "Pets",
    "task": "Find out how many cats Zoe has.",
    "taskEl": "Μάθε πόσες γάτες έχει η Zoe.",
    "questions": [
      "How many cats have you got?",
      "What colour are your cats?",
      "What are your cats’ names?"
    ],
    "questionWhy": [
      [
        "What colour asks for colours, not a number.",
        "Το What colour ζητά χρώματα, όχι αριθμό."
      ],
      [
        "Names are not the number of cats.",
        "Τα ονόματα δεν είναι ο αριθμός των γατών."
      ]
    ],
    "script": "I have got three cats.",
    "options": [
      "Three",
      "Two",
      "Four"
    ],
    "answerWhy": [
      "Listen for the number before “cats”.",
      "Άκου τον αριθμό πριν από το “cats”."
    ],
    "exampleEn": "Zoe has got three cats.",
    "exampleEl": "Η Zoe έχει τρεις γάτες."
  },
  {
    "id": "a04",
    "level": "A1",
    "guest": "Leo",
    "topic": "School",
    "task": "Find out Leo’s favourite subject.",
    "taskEl": "Μάθε το αγαπημένο μάθημα του Leo.",
    "questions": [
      "What is your favourite subject?",
      "Who is your teacher?",
      "When is your English lesson?"
    ],
    "questionWhy": [
      [
        "Who asks for a person, not a subject.",
        "Το Who ζητά πρόσωπο, όχι μάθημα."
      ],
      [
        "When asks when the lesson takes place.",
        "Το When ζητά πότε γίνεται το μάθημα."
      ]
    ],
    "script": "My favourite subject is science.",
    "options": [
      "Science",
      "Maths",
      "English"
    ],
    "answerWhy": [
      "Listen for the subject after “is”.",
      "Άκου το μάθημα μετά το “is”."
    ],
    "exampleEn": "Leo’s favourite subject is science.",
    "exampleEl": "Το αγαπημένο μάθημα του Leo είναι οι φυσικές επιστήμες."
  },
  {
    "id": "a05",
    "level": "A1",
    "guest": "Mia",
    "topic": "Weekend",
    "task": "Find out who Mia visits on Sundays.",
    "taskEl": "Μάθε ποιον επισκέπτεται η Mia τις Κυριακές.",
    "questions": [
      "Who do you visit on Sundays?",
      "Where do you go on Sundays?",
      "What do you do on Sundays?"
    ],
    "questionWhy": [
      [
        "Where asks for a place, not a person.",
        "Το Where ζητά τόπο, όχι πρόσωπο."
      ],
      [
        "What do you do asks about an activity, not specifically a person.",
        "Αυτό ζητά δραστηριότητα, όχι συγκεκριμένο πρόσωπο."
      ]
    ],
    "script": "I visit my grandmother on Sundays.",
    "options": [
      "Her grandmother",
      "Her cousin",
      "Her friend"
    ],
    "answerWhy": [
      "Listen for the family member after “visit”.",
      "Άκου το μέλος της οικογένειας μετά το “visit”."
    ],
    "exampleEn": "Mia visits her grandmother on Sundays.",
    "exampleEl": "Η Mia επισκέπτεται τη γιαγιά της τις Κυριακές."
  },
  {
    "id": "a06",
    "level": "A1",
    "guest": "Ben",
    "topic": "Hobbies",
    "task": "Find out which musical instrument Ben can play.",
    "taskEl": "Μάθε ποιο μουσικό όργανο μπορεί να παίξει ο Ben.",
    "questions": [
      "What instrument can you play?",
      "Where do you practise music?",
      "When do you practise music?"
    ],
    "questionWhy": [
      [
        "Where asks for a place.",
        "Το Where ζητά τόπο."
      ],
      [
        "When asks for a time.",
        "Το When ζητά χρόνο."
      ]
    ],
    "script": "I can play the guitar.",
    "options": [
      "Guitar",
      "Piano",
      "Drums"
    ],
    "answerWhy": [
      "Listen for the instrument after “play”.",
      "Άκου το όργανο μετά το “play”."
    ],
    "exampleEn": "Ben can play the guitar.",
    "exampleEl": "Ο Ben μπορεί να παίξει κιθάρα."
  },
  {
    "id": "a07",
    "level": "A1",
    "guest": "Zoe",
    "topic": "Transport",
    "task": "Find out how Zoe gets to school.",
    "taskEl": "Μάθε πώς πηγαίνει στο σχολείο η Zoe.",
    "questions": [
      "How do you get to school?",
      "Where is your school?",
      "What time do you start school?"
    ],
    "questionWhy": [
      [
        "Where asks about the school’s location.",
        "Το Where ζητά την τοποθεσία του σχολείου."
      ],
      [
        "What time asks about a time, not transport.",
        "Το What time ζητά ώρα, όχι μέσο μετακίνησης."
      ]
    ],
    "script": "I go to school by bus.",
    "options": [
      "By bus",
      "By car",
      "By bike"
    ],
    "answerWhy": [
      "Listen for the means of transport after “by”.",
      "Άκου το μεταφορικό μέσο μετά το “by”."
    ],
    "exampleEn": "Zoe goes to school by bus.",
    "exampleEl": "Η Zoe πηγαίνει στο σχολείο με λεωφορείο."
  },
  {
    "id": "a08",
    "level": "A1",
    "guest": "Leo",
    "topic": "Food",
    "task": "Find out what Leo likes for lunch.",
    "taskEl": "Μάθε τι του αρέσει να τρώει για μεσημεριανό.",
    "questions": [
      "What do you like for lunch?",
      "Where do you eat lunch?",
      "What time do you eat lunch?"
    ],
    "questionWhy": [
      [
        "Where asks for a place, not food.",
        "Το Where ζητά τόπο, όχι φαγητό."
      ],
      [
        "What time asks about time.",
        "Το What time ζητά ώρα."
      ]
    ],
    "script": "I like chicken and rice for lunch.",
    "options": [
      "Chicken and rice",
      "Fish and chips",
      "Pasta and cheese"
    ],
    "answerWhy": [
      "Listen for both foods, joined by “and”.",
      "Άκου και τα δύο φαγητά που συνδέονται με “and”."
    ],
    "exampleEn": "Leo likes chicken and rice for lunch.",
    "exampleEl": "Στον Leo αρέσει κοτόπουλο με ρύζι."
  },
  {
    "id": "b01",
    "level": "A2",
    "guest": "Mia",
    "topic": "Sport",
    "task": "Find out the number of times Mia swims in a normal week.",
    "taskEl": "Το ρεπορτάζ χρειάζεται πόσο συχνά κολυμπά συνήθως η Mia.",
    "questions": [
      "How often do you go swimming?",
      "How long do you swim for?",
      "How many friends swim with you?"
    ],
    "questionWhy": [
      [
        "How long asks about duration, not frequency.",
        "Το How long ζητά διάρκεια, όχι συχνότητα."
      ],
      [
        "How many asks about the number of friends.",
        "Το How many ζητά αριθμό φίλων."
      ]
    ],
    "script": "I go swimming twice a week. In the summer holidays, I swim every day.",
    "options": [
      "Twice a week",
      "Every day",
      "Once a week"
    ],
    "answerWhy": [
      "The question asks about the usual routine, not the summer holidays.",
      "Η ερώτηση αφορά τη συνηθισμένη ρουτίνα, όχι τις καλοκαιρινές διακοπές."
    ],
    "exampleEn": "Mia usually goes swimming twice a week.",
    "exampleEl": "Η Mia συνήθως κολυμπά δύο φορές την εβδομάδα."
  },
  {
    "id": "b02",
    "level": "A2",
    "guest": "Ben",
    "topic": "School journey",
    "task": "Find out how Ben travels to school now.",
    "taskEl": "Μάθε πώς πηγαίνει τώρα ο Ben στο σχολείο.",
    "questions": [
      "How do you get to school now?",
      "How long does the journey take?",
      "Who do you go to school with?"
    ],
    "questionWhy": [
      [
        "How long asks about duration.",
        "Το How long ζητά διάρκεια."
      ],
      [
        "Who asks who goes with him.",
        "Το Who ζητά ποιος πηγαίνει μαζί του."
      ]
    ],
    "script": "Last year I took the bus, but now I walk with my cousin.",
    "options": [
      "On foot",
      "By bus",
      "By bike"
    ],
    "answerWhy": [
      "“Last year” refers to the past; “now” gives the current answer.",
      "Το last year αφορά το παρελθόν· το now δίνει τη σημερινή απάντηση."
    ],
    "exampleEn": "Ben walks to school now.",
    "exampleEl": "Ο Ben πηγαίνει τώρα στο σχολείο με τα πόδια."
  },
  {
    "id": "b03",
    "level": "A2",
    "guest": "Zoe",
    "topic": "Birthday party",
    "task": "Find out why Zoe’s party moved indoors.",
    "taskEl": "Μάθε γιατί το πάρτι της Zoe μεταφέρθηκε σε εσωτερικό χώρο.",
    "questions": [
      "Why did you have the party indoors?",
      "Where did you have the party?",
      "What did you eat at the party?"
    ],
    "questionWhy": [
      [
        "Where asks for the place, not the reason.",
        "Το Where ζητά τόπο, όχι αιτία."
      ],
      [
        "What asks about food.",
        "Το What ζητά φαγητό."
      ]
    ],
    "script": "We planned a picnic in the park, but it started raining. So we had the party at home.",
    "options": [
      "Because it started raining",
      "Because it was too hot",
      "Because the park was closed"
    ],
    "answerWhy": [
      "The rain is the reason; “at home” is the place.",
      "Η βροχή είναι η αιτία· το at home είναι ο τόπος."
    ],
    "exampleEn": "They moved indoors because it started raining.",
    "exampleEl": "Πήγαν μέσα επειδή άρχισε να βρέχει."
  },
  {
    "id": "b04",
    "level": "A2",
    "guest": "Leo",
    "topic": "Music",
    "task": "Find out how long Leo practises the piano on school days.",
    "taskEl": "Μάθε πόση ώρα εξασκείται ο Leo στο πιάνο τις σχολικές ημέρες.",
    "questions": [
      "How long do you practise on school days?",
      "How often do you have a piano lesson?",
      "What time do you start practising?"
    ],
    "questionWhy": [
      [
        "How often asks for frequency, not duration.",
        "Το How often ζητά συχνότητα, όχι διάρκεια."
      ],
      [
        "What time asks when, not for how long.",
        "Το What time ζητά πότε, όχι πόση ώρα."
      ]
    ],
    "script": "I practise for twenty minutes after school. On Saturdays I practise for an hour.",
    "options": [
      "Twenty minutes",
      "An hour",
      "Thirty minutes"
    ],
    "answerWhy": [
      "The report needs school days, not Saturday.",
      "Το ρεπορτάζ χρειάζεται τις σχολικές ημέρες, όχι το Σάββατο."
    ],
    "exampleEn": "Leo practises for twenty minutes on school days.",
    "exampleEl": "Ο Leo εξασκείται είκοσι λεπτά τις σχολικές ημέρες."
  },
  {
    "id": "b05",
    "level": "A2",
    "guest": "Mia",
    "topic": "Plans",
    "task": "Find out what Mia is going to bring to the school fair.",
    "taskEl": "Μάθε τι πρόκειται να φέρει η Mia στη σχολική γιορτή.",
    "questions": [
      "What are you going to bring to the fair?",
      "Who is going to help you?",
      "Where is the fair going to be?"
    ],
    "questionWhy": [
      [
        "Who asks about a person, not the item.",
        "Το Who ζητά πρόσωπο, όχι αντικείμενο."
      ],
      [
        "Where asks where the fair will be.",
        "Το Where ζητά πού θα γίνει η γιορτή."
      ]
    ],
    "script": "My friend is bringing cakes. I am going to bring some homemade lemonade.",
    "options": [
      "Lemonade",
      "Cakes",
      "Sandwiches"
    ],
    "answerWhy": [
      "The friend brings cakes; Mia says “I am going to bring”.",
      "Η φίλη φέρνει κέικ· η Mia λέει I am going to bring."
    ],
    "exampleEn": "Mia is going to bring lemonade.",
    "exampleEl": "Η Mia πρόκειται να φέρει λεμονάδα."
  },
  {
    "id": "b06",
    "level": "A2",
    "guest": "Ben",
    "topic": "Reading",
    "task": "Find out which book Ben chose in the end.",
    "taskEl": "Μάθε ποιο βιβλίο διάλεξε τελικά ο Ben.",
    "questions": [
      "Which book did you choose in the end?",
      "Why did you go to the library?",
      "How many books did you borrow?"
    ],
    "questionWhy": [
      [
        "Why asks for a reason, not the book.",
        "Το Why ζητά αιτία, όχι βιβλίο."
      ],
      [
        "How many asks for a number.",
        "Το How many ζητά αριθμό."
      ]
    ],
    "script": "I looked at a comic and a book about space, but I chose the book about dolphins.",
    "options": [
      "The book about dolphins",
      "The comic",
      "The book about space"
    ],
    "answerWhy": [
      "The word “chose” signals the final decision; the other books were only considered.",
      "Το chose δηλώνει την τελική επιλογή· τα άλλα βιβλία απλώς τα κοίταξε."
    ],
    "exampleEn": "Ben chose the book about dolphins.",
    "exampleEl": "Ο Ben διάλεξε το βιβλίο για τα δελφίνια."
  },
  {
    "id": "b07",
    "level": "A2",
    "guest": "Zoe",
    "topic": "School trip",
    "task": "Find out the new departure time after a change of plans.",
    "taskEl": "Μάθε τη νέα ώρα αναχώρησης μετά την αλλαγή σχεδίων.",
    "questions": [
      "What time are you leaving now?",
      "How long is the school trip?",
      "Where are you going?"
    ],
    "questionWhy": [
      [
        "How long asks about the duration of the trip.",
        "Το How long ζητά τη διάρκεια του ταξιδιού."
      ],
      [
        "Where asks for the destination.",
        "Το Where ζητά προορισμό."
      ]
    ],
    "script": "We were going to leave at nine, but the coach is late. We are leaving at half past nine instead.",
    "options": [
      "9:30",
      "9:00",
      "10:00"
    ],
    "answerWhy": [
      "“Instead” introduces the changed time, not the original plan.",
      "Το instead δηλώνει τη νέα ώρα, όχι την αρχική."
    ],
    "exampleEn": "They are leaving at half past nine.",
    "exampleEl": "Αναχωρούν στις εννέα και μισή."
  },
  {
    "id": "b08",
    "level": "A2",
    "guest": "Leo",
    "topic": "Helping at home",
    "task": "Find out who will feed the dog this evening.",
    "taskEl": "Μάθε ποιος θα ταΐσει τον σκύλο σήμερα το βράδυ.",
    "questions": [
      "Who is going to feed the dog this evening?",
      "When do you usually feed the dog?",
      "What does your dog eat?"
    ],
    "questionWhy": [
      [
        "When asks about the usual time, not who will do it today.",
        "Το When ζητά τη συνηθισμένη ώρα, όχι ποιος θα το κάνει σήμερα."
      ],
      [
        "What asks about food, not the person.",
        "Το What ζητά φαγητό, όχι πρόσωπο."
      ]
    ],
    "script": "I usually feed the dog, but I have a football match tonight. My sister is going to feed him.",
    "options": [
      "His sister",
      "Leo",
      "His father"
    ],
    "answerWhy": [
      "Leo describes his usual routine, then names his sister for tonight.",
      "Ο Leo περιγράφει τη ρουτίνα του και κατόπιν ονομάζει την αδελφή του για σήμερα."
    ],
    "exampleEn": "Leo’s sister will feed the dog tonight.",
    "exampleEl": "Η αδελφή του Leo θα ταΐσει τον σκύλο απόψε."
  }
];
if(typeof module!=="undefined") module.exports=MISSIONS;
