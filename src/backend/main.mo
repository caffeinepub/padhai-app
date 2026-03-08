import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type Flashcard = {
    termHindi : Text;
    termEnglish : Text;
    answerHindi : Text;
    answerEnglish : Text;
  };

  type QuizQuestion = {
    questionHindi : Text;
    questionEnglish : Text;
    optionsHindi : [Text];
    optionsEnglish : [Text];
    correctAnswerIndex : Nat;
  };

  type UserProgress = {
    flashcardsSeen : Nat;
    bestQuizScore : Nat;
    totalQuestions : Nat;
  };

  type SubjectData = {
    flashcards : [Flashcard];
    quizQuestions : [QuizQuestion];
  };

  let subjects : Map.Map<Text, SubjectData> = Map.empty<Text, SubjectData>();

  let userProgress = Map.empty<Text, Map.Map<Text, UserProgress>>();

  let flashcardsMath = [
    {
      termHindi = "गिनती";
      termEnglish = "Counting";
      answerHindi = "संख्या को 1, 2, 3, 4, 5, ... से गिनना";
      answerEnglish = "Counting numbers as 1, 2, 3, 4, 5, ...";
    },
    {
      termHindi = "जोड़";
      termEnglish = "Addition";
      answerHindi = "दो या दो से अधिक संख्याओं को एक साथ जोड़ना";
      answerEnglish = "Combining two or more numbers together";
    },
    {
      termHindi = "घटाना";
      termEnglish = "Subtraction";
      answerHindi = "एक संख्या से दूसरी संख्या को घटाना";
      answerEnglish = "Taking away one number from another";
    },
    {
      termHindi = "गुणा";
      termEnglish = "Multiplication";
      answerHindi = "एक संख्या को बार-बार जोड़ना";
      answerEnglish = "Repeatedly adding a number";
    },
    {
      termHindi = "भाग करना";
      termEnglish = "Division";
      answerHindi = "संख्याओं को बराबर हिस्सों में बाँटना";
      answerEnglish = "Sharing numbers into equal parts";
    },
    {
      termHindi = "आकार";
      termEnglish = "Shapes";
      answerHindi = "तरह-तरह के ज्यामितीय आकृतियाँ";
      answerEnglish = "Different geometric figures";
    },
    {
      termHindi = "समय";
      termEnglish = "Time";
      answerHindi = "घड़ी में घंटा और मिनट";
      answerEnglish = "Reading hour and minute on the clock";
    },
    {
      termHindi = "मापन";
      termEnglish = "Measurement";
      answerHindi = "लंबाई, वजन, क्षमता मापना";
      answerEnglish = "Measuring length, weight, capacity";
    },
  ];

  let quizQuestionsMath = [
    {
      questionHindi = "5 + 3 का उत्तर क्या है?";
      questionEnglish = "What is 5 + 3?";
      optionsHindi = ["7", "8", "9", "6"];
      optionsEnglish = ["7", "8", "9", "6"];
      correctAnswerIndex = 1;
    },
    {
      questionHindi = "घड़ी में कितने मिनट होते हैं?";
      questionEnglish = "How many minutes are there in an hour?";
      optionsHindi = ["50", "30", "60", "45"];
      optionsEnglish = ["50", "30", "60", "45"];
      correctAnswerIndex = 2;
    },
    {
      questionHindi = "4 x 2 का उत्तर क्या है?";
      questionEnglish = "What is 4 x 2?";
      optionsHindi = ["6", "8", "12", "10"];
      optionsEnglish = ["6", "8", "12", "10"];
      correctAnswerIndex = 1;
    },
    {
      questionHindi = "आधा घण्टा कितने मिनट का होता है?";
      questionEnglish = "How many minutes are there in half an hour?";
      optionsHindi = ["30 मिनट", "15 मिनट", "45 मिनट", "60 मिनट"];
      optionsEnglish = ["30 minutes", "15 minutes", "45 minutes", "60 minutes"];
      correctAnswerIndex = 0;
    },
    {
      questionHindi = "56 - 7 का उत्तर क्या है?";
      questionEnglish = "What is 56 - 7?";
      optionsHindi = ["49", "50", "51", "52"];
      optionsEnglish = ["49", "50", "51", "52"];
      correctAnswerIndex = 0;
    },
    {
      questionHindi = "14 को 2 से भाग करने पर कितना बचेगा?";
      questionEnglish = "What is 14 divided by 2?";
      optionsHindi = ["5", "6", "7", "8"];
      optionsEnglish = ["5", "6", "7", "8"];
      correctAnswerIndex = 2;
    },
    {
      questionHindi = "आकार में से कौन सा आकृति है?";
      questionEnglish = "Which is a shape?";
      optionsHindi = ["संख्या", "त्रिभुज", "किताब", "घड़ी"];
      optionsEnglish = ["Number", "Triangle", "Book", "Clock"];
      correctAnswerIndex = 1;
    },
    {
      questionHindi = "वजन को किससे मापा जाता है?";
      questionEnglish = "How do we measure weight?";
      optionsHindi = ["लीटर", "ग्राम", "मीटर", "घण्टा"];
      optionsEnglish = ["Litre", "Gram", "Meter", "Hour"];
      correctAnswerIndex = 1;
    },
  ];

  let flashcardsScience = [
    {
      termHindi = "पौधों";
      termEnglish = "Plants";
      answerHindi = "हरे जीव जो सूर्य के प्रकाश से भोजन बनाते हैं";
      answerEnglish = "Green organisms that make food from sunlight";
    },
    {
      termHindi = "जानवर";
      termEnglish = "Animals";
      answerHindi = "जीवित प्राणी जो सांस लेते हैं और भोजन खाते हैं";
      answerEnglish = "Living beings that breathe and eat food";
    },
    {
      termHindi = "पानी";
      termEnglish = "Water";
      answerHindi = "जीवन के लिए आवश्यक तरल";
      answerEnglish = "Essential liquid for life";
    },
    {
      termHindi = "हवा";
      termEnglish = "Air";
      answerHindi = "जिसे हम सांस लेते हैं";
      answerEnglish = "What we breathe in";
    },
    {
      termHindi = "सूर्य";
      termEnglish = "Sun";
      answerHindi = "धरती के लिए ऊर्जा और प्रकाश का स्रोत";
      answerEnglish = "Source of energy and light for Earth";
    },
    {
      termHindi = "मौसम";
      termEnglish = "Weather";
      answerHindi = "सूरज, बादल, वर्षा, हवा जैसी प्राकृतिक घटनाएँ";
      answerEnglish = "Natural phenomena like sun, clouds, rain, wind";
    },
    {
      termHindi = "मानव शरीर";
      termEnglish = "Human body";
      answerHindi = "मनुष्य का शरीर जिसमें अंग होते हैं";
      answerEnglish = "Human body with organs";
    },
    {
      termHindi = "पर्यावरण";
      termEnglish = "Environment";
      answerHindi = "हमारे चारों ओर का प्राकृतिक स्थान";
      answerEnglish = "Natural surroundings around us";
    },
  ];

  let quizQuestionsScience = [
    {
      questionHindi = "पौधे क्या बनाते हैं?";
      questionEnglish = "What do plants make?";
      optionsHindi = ["भोजन", "घर", "पानी", "हवा"];
      optionsEnglish = ["Food", "Home", "Water", "Air"];
      correctAnswerIndex = 0;
    },
    {
      questionHindi = "जीवित प्राणी कौन सा है?";
      questionEnglish = "Which one is a living thing?";
      optionsHindi = ["सूर्य", "चान्द", "जानवर", "पत्थर"];
      optionsEnglish = ["Sun", "Moon", "Animal", "Stone"];
      correctAnswerIndex = 2;
    },
    {
      questionHindi = "पानी कैसा होता है?";
      questionEnglish = "What is water?";
      optionsHindi = ["गैस", "तरल", "ठोस", "None"];
      optionsEnglish = ["Gas", "Liquid", "Solid", "None"];
      correctAnswerIndex = 1;
    },
    {
      questionHindi = "हमें किसकी सांस लेने की आवश्यकता है?";
      questionEnglish = "What do we need to breathe?";
      optionsHindi = ["पानी", "हवा", "भोजन", "मिट्टी"];
      optionsEnglish = ["Water", "Air", "Food", "Soil"];
      correctAnswerIndex = 1;
    },
    {
      questionHindi = "सूर्य का क्या कार्य है?";
      questionEnglish = "What is the role of the sun?";
      optionsHindi = ["प्रकाश", "घण्टी", "आहार", "गति"];
      optionsEnglish = ["Light", "Bell", "Food", "Movement"];
      correctAnswerIndex = 0;
    },
    {
      questionHindi = "मौसम क्या है?";
      questionEnglish = "What is weather?";
      optionsHindi = ["प्राकृतिक घटना", "बर्तन", "जानवर", "विशेष भोजन"];
      optionsEnglish = ["Natural" # "phenomenon", "Vessel", "Animal", "Special food"];
      correctAnswerIndex = 0;
    },
    {
      questionHindi = "शरीर में अंग कौन सा है?";
      questionEnglish = "What is an organ in the body?";
      optionsHindi = [" किताब", "हृदय", "पानी", "वृक्ष"];
      optionsEnglish = ["Book", "Heart", "Water", "Tree"];
      correctAnswerIndex = 1;
    },
    {
      questionHindi = "पर्यावरण क्या है?";
      questionEnglish = "What is environment?";
      optionsHindi = ["Our surroundings", "Vessel", "Animal", "Special food"];
      optionsEnglish = ["Our surroundings", "Vessel", "Animal", "Special food"];
      correctAnswerIndex = 0;
    },
  ];

  let flashcardsHindi = [
    {
      termHindi = "व्यंजन";
      termEnglish = "Consonants";
      answerHindi = "क, ख, ग, घ, ...";
      answerEnglish = "Sounds other than vowels";
    },
    {
      termHindi = "स्वर";
      termEnglish = "Vowels";
      answerHindi = "अ, आ, इ, ई, ...";
      answerEnglish = "Open sounds in Hindi";
    },
    {
      termHindi = "संज्ञा";
      termEnglish = "Noun";
      answerHindi = "व्यक्ति, स्थान या वस्तु का नाम";
      answerEnglish = "Name of a person, place, or thing";
    },
    {
      termHindi = "सर्वनाम";
      termEnglish = "Pronoun";
      answerHindi = "नाम के स्थान पर आने वाला शब्द";
      answerEnglish = "Word used in place of a noun";
    },
    {
      termHindi = "क्रिया";
      termEnglish = "Verb";
      answerHindi = "काम को बताने वाले शब्द";
      answerEnglish = "Words that denote actions";
    },
    {
      termHindi = "प्रत्यय";
      termEnglish = "Suffix";
      answerHindi = "शब्द के अंत में जोड़ा जाने वाला भाग";
      answerEnglish = "Part added at the end of a word";
    },
    {
      termHindi = "धातु";
      termEnglish = "Root verb";
      answerHindi = "शुद्ध रूप में क्रिया";
      answerEnglish = "Pure form of a verb";
    },
    {
      termHindi = "काल";
      termEnglish = "Tense";
      answerHindi = "कार्य का समय";
      answerEnglish = "Time of the action";
    },
  ];

  let quizQuestionsHindi = [
    {
      questionHindi = "स्वरों की कितनी संख्या होती है?";
      questionEnglish = "How many vowels are there?";
      optionsHindi = ["10", "12", "14", "16"];
      optionsEnglish = ["10", "12", "14", "16"];
      correctAnswerIndex = 1;
    },
    {
      questionHindi = "'लड़का' किसका उदाहरण है?";
      questionEnglish = "What does 'ladka' represent?";
      optionsHindi = ["क्रिया", "संज्ञा", "विशेषण", "सर्वनाम"];
      optionsEnglish = ["Verb", "Noun", "Adjective", "Pronoun"];
      correctAnswerIndex = 1;
    },
    {
      questionHindi = "'वह' क्या है?";
      questionEnglish = "What is 'woh'?";
      optionsHindi = ["विशेषण", "क्रिया", "संज्ञा", "सर्वनाम"];
      optionsEnglish = ["Adjective", "Verb", "Noun", "Pronoun"];
      correctAnswerIndex = 3;
    },
    {
      questionHindi = "'खाना' किसका उदाहरण है?";
      questionEnglish = "What does 'khana' represent?";
      optionsHindi = ["क्रिया", "संज्ञा", "विशेषण", "सर्वनाम"];
      optionsEnglish = ["Verb", "Noun", "Adjective", "Pronoun"];
      correctAnswerIndex = 0;
    },
    {
      questionHindi = "'-ता' किसका उदाहरण है?";
      questionEnglish = "What is an example of '-ta'?";
      optionsHindi = ["प्रत्यय", "क्रिया", "संज्ञा", "विशेषण"];
      optionsEnglish = ["Suffix", "Verb", "Noun", "Adjective"];
      correctAnswerIndex = 0;
    },
    {
      questionHindi = "'जाने' धातु है?";
      questionEnglish = "What is the root verb for 'jaane'?";
      optionsHindi = ["जाना", "खाना", "पीना", "बैठना"];
      optionsEnglish = ["Jana", "Khana", "Pina", "Baithna"];
      correctAnswerIndex = 0;
    },
    {
      questionHindi = "क्रिया किसके लिए उपयोग होती है?";
      questionEnglish = "What is a verb used for?";
      optionsHindi = ["क्रिया", "संज्ञा", "विशेषण", "काम"];
      optionsEnglish = ["Verb", "Noun", "Adjective", "Action"];
      correctAnswerIndex = 3;
    },
    {
      questionHindi = "काल किसके लिए उपयोग होता है?";
      questionEnglish = "What is tense used for?";
      optionsHindi = ["समय", "नाम", "काम", "झगड़ा"];
      optionsEnglish = ["Time", "Name", "Work", "Fight"];
      correctAnswerIndex = 0;
    },
  ];

  let flashcardsEnglish = [
    {
      termHindi = "Noun";
      termEnglish = "Noun";
      answerHindi = "व्यक्ति, स्थान, वस्तु या विचार को नामित करें";
      answerEnglish = "Names a person, place, thing or idea";
    },
    {
      termHindi = "Verb";
      termEnglish = "Verb";
      answerHindi = "कार्रवाई या स्थिति को दर्शाता है";
      answerEnglish = "Shows action or state";
    },
    {
      termHindi = "Adjective";
      termEnglish = "Adjective";
      answerHindi = "संज्ञा या सर्वनाम का वर्णन करें";
      answerEnglish = "Describes a noun or pronoun";
    },
    {
      termHindi = "Article";
      termEnglish = "Article";
      answerHindi = "'a', 'an', 'the' अंग्रेजी लेख हैं";
      answerEnglish = "'a', 'an', 'the' are English articles";
    },
    {
      termHindi = "Preposition";
      termEnglish = "Preposition";
      answerHindi = "शब्दों के बीच संबंध दिखाएं";
      answerEnglish = "Shows relationship between words";
    },
    {
      termHindi = "Conjunction";
      termEnglish = "Conjunction";
      answerHindi = "वाक्यांशों या छंदों को जोड़ें";
      answerEnglish = "Connects clauses or phrases";
    },
    {
      termHindi = "Subject";
      termEnglish = "Subject";
      answerHindi = "वाक्य में कौन या क्या जानकारी देता है";
      answerEnglish = "Who or what a sentence is about";
    },
    {
      termHindi = "Predicate";
      termEnglish = "Predicate";
      answerHindi = "वाक्य के बारे में क्या कहा जाता है";
      answerEnglish = "What is said about the subject";
    },
  ];

  let quizQuestionsEnglish = [
    {
      questionHindi = "किस शब्द का उपयोग व्यक्ति, स्थान या वस्तु के लिए होता है?";
      questionEnglish = "What word is used for a person, place, or thing?";
      optionsHindi = ["Verb", "Noun", "Adjective", "Article"];
      optionsEnglish = ["Verb", "Noun", "Adjective", "Article"];
      correctAnswerIndex = 1;
    },
    {
      questionHindi = "कौन सा क्रिया का उदाहरण है?";
      questionEnglish = "Which is a verb example?";
      optionsHindi = ["Run", "Beautiful", "Book", "Table"];
      optionsEnglish = ["Run", "Beautiful", "Book", "Table"];
      correctAnswerIndex = 0;
    },
    {
      questionHindi = "'a' और 'an' उदाहरण के लिए किसका उपयोग करते हैं?";
      questionEnglish = "When do we use 'a' and 'an'?";
      optionsHindi = ["पूरक", "लेख", "प्रतिशब्द", "विषय"];
      optionsEnglish = ["Complement", "Article", "Pronoun", "Subject"];
      correctAnswerIndex = 1;
    },
    {
      questionHindi = "कौन सा सम्पर्ककारी है?";
      questionEnglish = "Which one is a conjunction?";
      optionsHindi = ["And", "Book", "Table", "House"];
      optionsEnglish = ["And", "Book", "Table", "House"];
      correctAnswerIndex = 0;
    },
    {
      questionHindi = "विषय किसके लिए उपयोग होता है?";
      questionEnglish = "What is a subject?";
      optionsHindi = ["कौन या क्या", "कोण", "क्रिया", "लेख"];
      optionsEnglish = ["Who or what", "Angle", "Verb", "Article"];
      correctAnswerIndex = 0;
    },
    {
      questionHindi = "Adjective किसके लिए प्रयोग होता है?";
      questionEnglish = "What does an adjective describe?";
      optionsHindi = ["क्रिया", "संज्ञा/सर्वनाम", "लेख", "प्रीपोजीशन"];
      optionsEnglish = ["Verb", "Noun/Pronoun", "Article", "Preposition"];
      correctAnswerIndex = 1;
    },
    {
      questionHindi = "Preposition का उपयोग किस लिए होता है?";
      questionEnglish = "What is a preposition used for?";
      optionsHindi = ["संख्या", "संख्या/विषय", "रिश्तों", "Subject"];
      optionsEnglish = ["Numbers", "Nouns/Subjects", "Relationships", "Subject"];
      correctAnswerIndex = 2;
    },
    {
      questionHindi = "Predicate का उपयोग किसके लिए होता है?";
      questionEnglish = "What is a predicate used for?";
      optionsHindi = ["विषय", "कार्य", "रिश्तों", "Subject"];
      optionsEnglish = ["Subject", "Action", "Relationships", "Subject"];
      correctAnswerIndex = 1;
    },
  ];

  public type UserProfile = {
    name : Text;
  };

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let userProfiles = Map.empty<Principal, UserProfile>();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  let subjectData = [
    ("Math", flashcardsMath, quizQuestionsMath),
    ("Science", flashcardsScience, quizQuestionsScience),
    ("Hindi", flashcardsHindi, quizQuestionsHindi),
    ("English", flashcardsEnglish, quizQuestionsEnglish),
  ];

  for ((subject, flashcards, quizQuestions) in subjectData.values()) {
    let data : SubjectData = {
      flashcards;
      quizQuestions;
    };
    subjects.add(subject, data);
  };

  public query ({ caller }) func getSubjects() : async [Text] {
    subjects.keys().toArray();
  };

  public query ({ caller }) func getFlashcards(subject : Text) : async [Flashcard] {
    switch (subjects.get(subject)) {
      case (null) { [] };
      case (?data) { data.flashcards };
    };
  };

  public query ({ caller }) func getQuizQuestions(subject : Text) : async [QuizQuestion] {
    switch (subjects.get(subject)) {
      case (null) { [] };
      case (?data) { data.quizQuestions };
    };
  };

  public shared ({ caller }) func saveProgress(subject : Text, flashcardsSeen : Nat, quizScore : Nat, totalQuestions : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save progress");
    };

    var userKey : Text = debug_show (caller);
    var currentTotalQuestions = getTotalQuestionsForSubject(subject);

    let progress : UserProgress = {
      flashcardsSeen;
      bestQuizScore = quizScore;
      totalQuestions = currentTotalQuestions;
    };

    switch (userProgress.get(userKey)) {
      case (null) {
        let newMap = Map.empty<Text, UserProgress>();
        newMap.add(subject, progress);
        userProgress.add(userKey, newMap);
      };
      case (?userMap) {
        userMap.add(subject, progress);
      };
    };
  };

  public query ({ caller }) func getProgress(subject : Text) : async ?UserProgress {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can fetch progress");
    };
    switch (userProgress.get(debug_show (caller))) {
      case (null) { null };
      case (?userMap) {
        userMap.get(subject);
      };
    };
  };

  public query ({ caller }) func getAllProgress() : async [(Text, UserProgress)] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can fetch progress");
    };
    let userKey = debug_show (caller);
    switch (userProgress.get(userKey)) {
      case (null) { [] };
      case (?userMap) {
        let values = List.empty<(Text, UserProgress)>();
        for ((subject, progress) in userMap.entries()) {
          values.add((subject, progress));
        };
        values.toArray();
      };
    };
  };

  func getTotalQuestionsForSubject(subject : Text) : Nat {
    switch (subjects.get(subject)) {
      case (null) { 0 };
      case (?data) { data.quizQuestions.size() };
    };
  };
};
