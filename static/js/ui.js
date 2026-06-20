// ═══════════════════════════════════════════
// LANGUAGE SYSTEM
// ═══════════════════════════════════════════
let currentLang = localStorage.getItem('medismart_lang') || 'en';

const TRANSLATIONS = {
  en: {
    patientPortal: 'Patient Portal', welcomeBack: 'Welcome back',
    signIn: 'Sign In', register: 'Register', username: 'Username', password: 'Password',
    signInBtn: 'Sign In →', noAccount: "Don't have an account?", createOne: 'Create one',
    firstName: 'First Name', lastName: 'Last Name', age: 'Age', gender: 'Gender',
    select: 'Select', male: 'Male', female: 'Female', other: 'Other',
    weightKg: 'Weight (kg)', bloodGroup: 'Blood Group',
    createAccount: 'Create Account →', haveAccount: 'Already have an account?',
    navigation: 'Navigation', analyzeSymptoms: 'Analyze Symptoms',
    diagnosisResults: 'Diagnosis Results', medicineDiet: 'Medicine & Diet',
    myProfile: 'My Profile', emergency: 'Emergency', language: 'Language',
    analyzeSubtitle: 'Describe your symptoms for an AI-powered diagnosis',
    apiKeyRequired: 'AI API Key Required',
    apiKeyDesc: 'Enter your API key to enable AI-powered diagnosis and analysis.',
    saveKey: 'Save Key', aiKeyActive: 'AI Key Active', change: 'Change',
    patientVitals: 'Patient Vitals', weight: 'Weight', years: 'years',
    bloodPressure: 'Blood Pressure', temperature: 'Temperature', heartRate: 'Heart Rate', type: 'type',
    symptoms: 'Symptoms',
    describeSymptoms: 'Describe in your own words (optional)',
    symptomPlaceholder: 'e.g. I have had a persistent headache for 2 days along with mild fever...',
    quickSelect: 'Quick Select Common Symptoms', medicalBackground: 'Medical Background',
    knownAllergies: 'Known Allergies', allergyPlaceholder: 'e.g. Penicillin, Peanuts...',
    currentMedications: 'Current Medications', medicationPlaceholder: 'e.g. Metformin 500mg...',
    medicalHistory: 'Medical History', historyPlaceholder: 'e.g. Type 2 Diabetes since 2018...',
    quickFollowup: 'Quick Follow-up', skipAnalyze: 'Skip & Analyze →',
    thinkingNext: 'Thinking of next question…',
    allDone: 'All done!', answersHelp: 'Your answers will help improve diagnosis accuracy.',
    runAIAnalysis: '⚡ Run AI Analysis',
    disclaimer: 'For educational purposes only. Not a substitute for professional medical advice.',
    resultsSubtitle: 'AI-powered analysis of your symptoms',
    newAnalysis: '← New Analysis', noResultsYet: 'No Results Yet',
    noResultsDesc: 'Run a symptom analysis to see your diagnosis here.',
    medicineSubtitle: 'Personalized treatment recommendations',
    noRecommendations: 'No Recommendations Yet',
    noRecDesc: 'Complete a symptom analysis to get medicine and diet recommendations.',
    profileSubtitle: 'Your health profile and settings',
    emergencyGuide: 'Emergency Guide',
    emergencySubtitle: 'Critical numbers, warning signs, and first-aid steps',
    emergencyDetected: 'EMERGENCY DETECTED',
    emergencyCallNow: 'Please call 112 immediately or go to the nearest hospital. Do not delay.',
    yesLabel: 'Yes', noLabel: 'No', submitLabel: 'Submit →',
    upToQuestions: (n) => `Up to ${n} questions`,
    ofQuestions: (n, m) => `${n} of ${m}`,
    answeredLabel: (n) => `${n} answered`,
    pleaseEnterSymptoms: 'Please describe your symptoms or select from the list first.',
    pleaseEnterKey: 'Please enter your AI API key first.',
    pleaseDescribe: 'Please describe your symptoms or select from the list.',
    painScale: 'On a scale of 1–10, how severe is your discomfort?',
    commonSymptoms: ['Fever','Headache','Cough','Sore Throat','Nausea','Vomiting','Diarrhea','Stomach Pain','Fatigue','Body Ache','Chest Pain','Shortness of Breath','Dizziness','Back Pain','Joint Pain','Skin Rash','Loss of Appetite','Runny Nose','Swelling','Insomnia','Constipation','Blurred Vision','Frequent Urination','Weight Loss','Anxiety','Palpitations','Muscle Weakness','Itching','Fainting','High Fever','Night Sweats','Chills','Bloating','Acid Reflux','Mouth Ulcers','Ear Pain','Eye Redness','Neck Pain','Shoulder Pain','Knee Pain','Numbness','Tingling','Hair Loss','Dry Skin','Yellowing of Skin','Blood in Urine','Mood Swings','Depression','Memory Loss','Tremors','Difficulty Swallowing','Nosebleed','Excessive Sweating','Loss of Smell','Loss of Taste','Eye Pain','Migraine','Chest Tightness','Wheezing','Irregular Heartbeat'],
    fqSystemPrompt: `You are Dr. MediSmart, a compassionate and experienced general physician conducting a patient consultation. Ask natural, conversational follow-up questions to better understand the patient's condition. Return ONLY valid JSON. No markdown. Respond in English.`,
    fqUserPrompt: (symptoms, history, asked, max, typeHint) => `Patient symptoms: ${symptoms}

Previous Q&A:
${history}

Questions asked: ${asked}/${max}
${typeHint ? `\nIMPORTANT: ${typeHint}` : ''}

Generate the next most clinically useful follow-up question, like a real doctor would ask.
Vary the question TYPE strategically — target: 3-4 text questions, 5-6 yes/no questions across 10 total.
- type "yesno" — yes/no only (e.g. "Have you had this before?", "Does the pain spread anywhere?")
- type "text" — open answer; ALWAYS include "options": 4-6 relevant quick-select suggestions that directly match this specific question (e.g. "Where exactly does it hurt?" with options ["Head","Chest","Stomach","Back","Limbs","Whole body"])
- type "multichoice" — multiple choice; add "options": ["A","B","C"] array (e.g. "When does it feel worst?" with options ["Morning","Afternoon","Evening","Night"])

Ask naturally and empathetically. No medical jargon. Vary between body-related, timing, severity, and lifestyle questions.
Never repeat a question already asked.

If ${asked} >= ${max} or enough information is gathered: {"done": true}
Otherwise: {"question": "Your question here?", "type": "yesno|text|multichoice", "options": [...] }
Note: "options" is required for both "text" and "multichoice" types — always include relevant suggestions. Omit only for "yesno".`,
    analyzePromptLang: 'English',
    usernamePlaceholder: 'Enter your username',
    passwordPlaceholder: 'Enter your password',
    reminders: 'Reminders',
    medicineReminders: 'Medicine Reminders',
    remindersSubtitle: 'Gmail reminders — real emails delivered to patients on time',
    enableNotifications: '🔔 Enable Notifications',
    enableNotifTitle: 'Enable Browser Notifications',
    enableNotifDesc: 'Allow notifications so your browser alerts you when it\'s time to take medicine — even without internet.',
    addReminderTitle: 'Add Medicine Reminder',
    activeRemindersTitle: 'Active Reminders',
    patientName: 'Patient Name', phoneNumber: 'Phone Number (with country code)',
    medicineName: 'Medicine Name', dosageFreq: 'Dosage & Frequency',
    reminderTime: 'Reminder Time', startDate: 'Start Date', endDate: 'End Date',
    customMessage: 'Custom Message (optional)',
    scheduleReminder: '🔔 Schedule Reminder', testNotification: '🔔 Test Notification Now',
    noRemindersYet: 'No reminders yet', noRemindersDesc: 'Add a medicine reminder above to get started.',
    active: '🟢 Active', paused: '⭕ Paused', pause: 'Pause', resume: 'Resume', delete: 'Delete',
    fillRequired: '⚠️ Please fill Phone, Medicine, and Reminder Time.',
    reminderScheduled: '✅ Reminder scheduled for',
    daily: 'daily',
    autoFillTitle: 'Auto-fill from Last Diagnosis',
    autoFillDesc: 'Your last diagnosis has medicines. Click a medicine below to auto-fill the reminder form:',
    remindersWorksOffline: 'Medicine Reminders — Works Without Internet!',
    remindersDesc: 'Gmail reminders are sent automatically at the scheduled time each day via EmailJS — the patient receives a real email in their inbox.',
    downloadPDF: '📄 Download PDF Report',
    emergencyHeroTitle: '🚨 Medical Emergency?',
    emergencyHeroDesc: 'Call emergency services immediately. Do not delay — every second counts.',
    criticalWarnings: 'Critical Warning Signs — Call 112 Immediately',
    firstAidTitle: 'General First Aid Steps',
    emergencyRefInfo: 'This guide is for reference only. For a life-threatening emergency, always call 112 first.',
    tapToAnswer: 'Tap to answer',
    selectOption: 'Select the best option',
    orTypeBelow: 'OR TYPE BELOW',
    typeYourAnswer: 'Type your own answer here…',
    submitAnswer: 'Submit Answer',
    cbDay: ['1 day', '2–3 days', '4–7 days', '1–2 weeks', 'More than 2 weeks'],
    cbLocation: ['Head / Face', 'Chest / Throat', 'Stomach / Abdomen', 'Back', 'Legs / Arms', 'Whole body'],
    cbPain: ['Dull ache', 'Sharp pain', 'Burning sensation', 'Pressure / heaviness', 'Throbbing', 'Tingling / numbness'],
    cbTrigger: ['Rest makes it better', 'Food makes it worse', 'Stress makes it worse', 'Cold/heat makes it worse', 'Morning is worst', 'Night is worst'],
    cbFrequency: ['Constant / always', 'Every few hours', 'Once or twice a day', 'Only sometimes'],
    cbMed: ['Paracetamol', 'Antacid', 'Antibiotics', 'Home remedies', 'No medicine taken'],
    cbGeneral: ['Mild / minor', 'Moderate', 'Severe / very bad', 'Getting better', 'Getting worse', 'No change'],
    cbRash: ['Red / inflamed', 'Bumpy / raised', 'Flat / discolored patches', 'Blisters / fluid-filled', 'Scaly / flaky', 'Itchy / burning', 'Spreading', 'Confined to one area'],
    scaleHint: '1 = Very mild  ·  10 = Unbearable',
    profileBtn: 'Profile', logoutBtn: 'Logout',
    emergencyWarningTitle: 'Critical Warning Signs',
    emergencyWarnings: [
      { icon: '💔', title: 'Heart Attack', desc: 'Chest pain or pressure, pain spreading to arm/jaw, sweating, nausea, shortness of breath' },
      { icon: '🧠', title: 'Stroke (FAST)', desc: 'Face drooping, Arm weakness, Speech difficulty, Time to call — act within minutes' },
      { icon: '😮‍💨', title: 'Severe Breathing Difficulty', desc: 'Cannot complete sentences, lips turning blue, choking, severe asthma attack' },
      { icon: '🤕', title: 'Head Injury', desc: 'Loss of consciousness, confusion, vomiting after head trauma, unequal pupils' },
      { icon: '🩸', title: 'Severe Bleeding', desc: 'Bleeding that does not stop after 10 minutes of pressure, deep or large wounds' },
      { icon: '🤧', title: 'Severe Allergic Reaction', desc: 'Throat swelling, difficulty breathing, rash + dizziness after food/medicine/sting' },
      { icon: '🔥', title: 'High Fever + Stiff Neck', desc: 'Temperature above 104°F with stiff neck, sensitivity to light — may be meningitis' },
      { icon: '⚡', title: 'Seizures', desc: 'First-time seizure, seizure lasting more than 5 minutes, or not regaining consciousness' },
    ],
    emergencyFirstAidTitle: 'General First Aid Steps',
    emergencyFirstAid: [
      { num: '1', strong: 'Stay Calm & Assess', text: 'Check the scene is safe. Assess the person — are they conscious and breathing?' },
      { num: '2', strong: 'Call for Help', text: 'Dial 112 or 108 immediately. Give location, number of people affected, and nature of emergency.' },
      { num: '3', strong: 'Do Not Move Unless Necessary', text: 'Avoid moving a person with suspected spine/neck injury. Keep them still and warm.' },
      { num: '4', strong: 'Control Bleeding', text: 'Apply firm, continuous pressure with a clean cloth. Do not remove the cloth — add more on top.' },
      { num: '5', strong: 'CPR if Not Breathing', text: '30 chest compressions then 2 rescue breaths. Repeat until help arrives or the person recovers.' },
      { num: '6', strong: 'Recovery Position', text: 'If breathing but unconscious — roll them onto their side to prevent choking on vomit.' },
    ],
    emergencyNumbers: [
      { num: '112', label: 'National Emergency (All)' }, { num: '108', label: 'Free Ambulance' },
      { num: '102', label: 'Women & Child Ambulance' }, { num: '100', label: 'Police' },
      { num: '101', label: 'Fire Brigade' }, { num: '104', label: 'Medical Helpline (State)' },
      { num: '1056', label: 'Health Helpline (Govt)' }, { num: '1800-111-565', label: 'Poison Control (AIIMS)' },
      { num: '181', label: 'Women Helpline' }, { num: '1098', label: 'Child Helpline' },
      { num: '14410', label: 'Mental Health (Vandrevala)' }, { num: '91529-87821', label: 'iCall Mental Health' },
      { num: '1800-11-2356', label: 'Blood Bank (Govt)' }, { num: '1097', label: 'HIV / AIDS Helpline' },
      { num: '1800-110-066', label: 'Senior Citizen Helpline' },
    ],
    saveChanges: 'Save Changes', profileSaved: '✓ Profile saved successfully.',
    knownAllergiesLabel: 'Known Allergies', currentMedicationsLabel: 'Current Medications', medicalHistoryLabel: 'Medical History',
    ageLabel: 'Age', weightLabel: 'Weight', bloodGroupLabel: 'Blood Group', genderLabel: 'Gender',
    healthOverview: 'Health Overview', medicalBackground: 'Medical Background', lastAnalysisTitle: 'Last Analysis',
    viewFullResults: 'View Full Results →',
    diagnosisLabel: 'Diagnosis', confidenceLabel: 'Confidence', severityLabel: 'Severity', dateLabel: 'Date',
    recommendedFoods: '✅ Recommended Foods', foodsToAvoid: '❌ Foods to Avoid',
    recommendedFoodsLabel: 'Recommended Foods', foodsToAvoidLabel: 'Foods to Avoid',
    precautionsTitle: 'Precautions', dietTitle: 'Diet Recommendations', medicinesTitle: 'Recommended Medicines',
    aiDisclaimer: 'Medicine recommendations are AI-generated. Always verify dosage and suitability with a licensed pharmacist or doctor before taking any medication.',
    topDiagnosis: 'Top Diagnosis', allDiseases: 'All Possible Conditions', clinicalReasoning: 'Clinical Reasoning',
    patientPortalEyebrow: 'Patient Portal',
    memberSince: 'Member since',
    recoveryTime: 'Recovery',
    moreAnswers: 'more',
    analyzingSymptoms: 'Analyzing Symptoms',
    analyzingDesc: 'AI is processing your health data…',
    remindersInfoAlert: 'Gmail reminders are sent automatically at the set time each day. Keep this tab open for the timer to run. Make sure EmailJS is connected (Step 1) for emails to reach the patient inbox.',
    regFirstNamePlaceholder: 'First name',
    regLastNamePlaceholder: 'Last name',
    regUsernamePlaceholder: 'Choose a username',
    regPasswordPlaceholder: 'Min 6 characters',
  },
  hi: {
    patientPortal: 'रोगी पोर्टल', welcomeBack: 'वापस स्वागत है',
    signIn: 'साइन इन', register: 'रजिस्टर', username: 'यूज़रनेम', password: 'पासवर्ड',
    signInBtn: 'साइन इन करें →', noAccount: 'खाता नहीं है?', createOne: 'बनाएं',
    firstName: 'पहला नाम', lastName: 'अंतिम नाम', age: 'उम्र', gender: 'लिंग',
    select: 'चुनें', male: 'पुरुष', female: 'महिला', other: 'अन्य',
    weightKg: 'वज़न (किलो)', bloodGroup: 'रक्त समूह',
    createAccount: 'खाता बनाएं →', haveAccount: 'पहले से खाता है?',
    navigation: 'नेविगेशन', analyzeSymptoms: 'लक्षण विश्लेषण',
    diagnosisResults: 'निदान परिणाम', medicineDiet: 'दवा और आहार',
    myProfile: 'मेरी प्रोफाइल', emergency: 'आपातकाल', language: 'भाषा',
    analyzeSubtitle: 'AI-आधारित निदान के लिए अपने लक्षण बताएं',
    apiKeyRequired: 'AI API Key आवश्यक है',
    apiKeyDesc: 'AI-आधारित निदान के लिए अपनी API Key दर्ज करें।',
    saveKey: 'Key सहेजें', aiKeyActive: 'AI Key सक्रिय', change: 'बदलें',
    patientVitals: 'रोगी के महत्वपूर्ण संकेत', weight: 'वज़न', years: 'वर्ष',
    bloodPressure: 'रक्तचाप', temperature: 'तापमान', heartRate: 'हृदय गति', type: 'प्रकार',
    symptoms: 'लक्षण', describeSymptoms: 'अपने शब्दों में बताएं (वैकल्पिक)',
    symptomPlaceholder: 'जैसे: 2 दिनों से सिरदर्द है, हल्का बुखार भी है...',
    quickSelect: 'सामान्य लक्षण चुनें', medicalBackground: 'चिकित्सा पृष्ठभूमि',
    knownAllergies: 'ज्ञात एलर्जी', allergyPlaceholder: 'जैसे: पेनिसिलिन, मूंगफली...',
    currentMedications: 'वर्तमान दवाएं', medicationPlaceholder: 'जैसे: मेटफॉर्मिन 500mg...',
    medicalHistory: 'चिकित्सा इतिहास', historyPlaceholder: 'जैसे: 2018 से मधुमेह...',
    quickFollowup: 'अतिरिक्त प्रश्न', skipAnalyze: 'छोड़ें और विश्लेषण करें →',
    thinkingNext: 'अगला प्रश्न सोच रहे हैं…',
    allDone: 'सब हो गया!', answersHelp: 'आपके उत्तर निदान की सटीकता में मदद करेंगे।',
    runAIAnalysis: '⚡ AI विश्लेषण करें',
    disclaimer: 'केवल शैक्षिक उद्देश्यों के लिए। पेशेवर चिकित्सा सलाह का विकल्प नहीं।',
    resultsSubtitle: 'आपके लक्षणों का AI-आधारित विश्लेषण',
    newAnalysis: '← नया विश्लेषण', noResultsYet: 'अभी कोई परिणाम नहीं',
    noResultsDesc: 'परिणाम देखने के लिए लक्षण विश्लेषण करें।',
    medicineSubtitle: 'व्यक्तिगत उपचार सिफारिशें',
    noRecommendations: 'अभी कोई सिफारिश नहीं',
    noRecDesc: 'दवा और आहार सुझाव के लिए लक्षण विश्लेषण पूरा करें।',
    profileSubtitle: 'आपकी स्वास्थ्य प्रोफाइल और सेटिंग',
    emergencyGuide: 'आपातकालीन गाइड',
    emergencySubtitle: 'महत्वपूर्ण नंबर, चेतावनी संकेत और प्राथमिक चिकित्सा',
    emergencyDetected: 'आपातकाल पहचाना गया',
    emergencyCallNow: 'कृपया तुरंत 112 पर कॉल करें या नजदीकी अस्पताल जाएं। देरी न करें।',
    upToQuestions: (n) => `${n} तक प्रश्न`,
    ofQuestions: (n, m) => `${n} / ${m}`,
    answeredLabel: (n) => `${n} उत्तर दिए`,
    pleaseEnterSymptoms: 'कृपया अपने लक्षण बताएं या सूची से चुनें।',
    pleaseEnterKey: 'कृपया पहले अपनी API Key दर्ज करें।',
    pleaseDescribe: 'कृपया अपने लक्षण बताएं या सूची से चुनें।',
    painScale: '1 से 10 के पैमाने पर आपकी तकलीफ कितनी है?',
    commonSymptoms: ['बुखार','सिरदर्द','खांसी','जुकाम','गले में दर्द','जी मिचलाना','उल्टी','दस्त','पेट दर्द','थकान','बदन दर्द','जोड़ों का दर्द','कमर दर्द','सीने में दर्द','सांस लेने में तकलीफ','चक्कर','त्वचा पर दाने','खुजली','भूख न लगना','वजन घटना','बार-बार पेशाब','अत्यधिक प्यास','धुंधली दृष्टि','नाक बहना','छींकना','मांसपेशियों में कमज़ोरी','सूजन','नींद न आना','चिंता','धड़कन','मांसपेशियों की कमजोरी','खुजली','बेहोशी','तेज बुखार','रात में पसीना','ठंड लगना','पेट फूलना','एसिड रिफ्लक्स','मुंह के छाले','कान दर्द','आंख लाल होना','गर्दन दर्द','कंधे का दर्द','घुटने का दर्द','सुन्नपन','झुनझुनी','बाल झड़ना','सूखी त्वचा','त्वचा का पीला पड़ना','पेशाब में खून','मूड में बदलाव','अवसाद','याददाश्त कम होना','कंपन','निगलने में कठिनाई','नाक से खून आना','ज्यादा पसीना','सूंघने की शक्ति खोना','स्वाद का जाना','आंखों में दर्द','माइग्रेन','छाती में जकड़न','घरघराहट','अनियमित दिल की धड़कन'],
    fqSystemPrompt: `आप Dr. MediSmart हैं, एक अनुभवी और सहानुभूतिपूर्ण चिकित्सक। मरीज से प्राकृतिक बातचीत के रूप में प्रश्न पूछें। केवल valid JSON में उत्तर दें। हिंदी में उत्तर दें।`,
    fqUserPrompt: (symptoms, history, asked, max, typeHint) => `रोगी के लक्षण: ${symptoms}

पिछले प्रश्न और उत्तर:
${history}

पूछे गए प्रश्न: ${asked}/${max}
${typeHint ? `\nज़रूरी: ${typeHint}` : ''}

असली डॉक्टर की तरह अगला सबसे उपयोगी follow-up प्रश्न बनाएं।
TYPE को रणनीतिक रूप से बदलें — लक्ष्य: 3-4 text + 5-6 yesno प्रश्न कुल 10 में:
- type "yesno": हाँ/नहीं (जैसे "क्या पहले भी ऐसा हुआ है?")
- type "text": खुला उत्तर; हमेशा "options": 4-6 relevant quick-select सुझाव शामिल करें जो इस प्रश्न से सीधे मेल खाते हों (जैसे "दर्द कहाँ है?" + ["सिर","छाती","पेट","पीठ","हाथ-पैर","पूरा शरीर"])
- type "multichoice": विकल्प दें, "options": ["A","B","C"] के साथ (जैसे "सबसे ज़्यादा कब होता है?" + ["सुबह","दोपहर","शाम","रात"])

सरल और दयालु भाषा में पूछें। दोहराव न हो।

अगर ${asked} >= ${max} या पर्याप्त जानकारी: {"done": true}
अन्यथा: {"question": "प्रश्न?", "type": "yesno|text|multichoice", "options": [...]}
नोट: "options" "text" और "multichoice" दोनों के लिए ज़रूरी है। केवल "yesno" के लिए छोड़ें।`,
    analyzePromptLang: 'Hindi',
    usernamePlaceholder: 'यूज़रनेम दर्ज करें',
    passwordPlaceholder: 'पासवर्ड दर्ज करें',
    reminders: 'रिमाइंडर',
    medicineReminders: 'दवा रिमाइंडर',
    remindersSubtitle: 'Gmail रिमाइंडर — मरीज़ को समय पर असली ईमेल',
    enableNotifications: '🔔 नोटिफिकेशन चालू करें',
    enableNotifTitle: 'ब्राउज़र नोटिफिकेशन चालू करें',
    enableNotifDesc: 'नोटिफिकेशन की अनुमति दें ताकि दवा के समय ब्राउज़र अलर्ट करे — इंटरनेट के बिना भी।',
    addReminderTitle: 'दवा रिमाइंडर जोड़ें',
    activeRemindersTitle: 'सक्रिय रिमाइंडर',
    patientName: 'मरीज़ का नाम', phoneNumber: 'फ़ोन नंबर (देश कोड सहित)',
    medicineName: 'दवा का नाम', dosageFreq: 'खुराक और आवृत्ति',
    reminderTime: 'रिमाइंडर समय', startDate: 'शुरू दिनांक', endDate: 'अंत दिनांक',
    customMessage: 'कस्टम संदेश (वैकल्पिक)',
    scheduleReminder: '🔔 रिमाइंडर सेट करें', testNotification: '🔔 अभी टेस्ट करें',
    noRemindersYet: 'अभी कोई रिमाइंडर नहीं', noRemindersDesc: 'ऊपर दवा रिमाइंडर जोड़ें।',
    active: '🟢 सक्रिय', paused: '⭕ रोका गया', pause: 'रोकें', resume: 'फिर शुरू करें', delete: 'हटाएं',
    fillRequired: '⚠️ फ़ोन, दवा और समय भरें।',
    reminderScheduled: '✅ रिमाइंडर सेट हो गया',
    daily: 'प्रतिदिन',
    autoFillTitle: 'पिछले निदान से भरें',
    autoFillDesc: 'आपके पिछले निदान में दवाएं हैं। नीचे क्लिक करें:',
    remindersWorksOffline: 'दवा रिमाइंडर — इंटरनेट के बिना काम करता है!',
    remindersDesc: 'रिमाइंडर निर्धारित समय पर ब्राउज़र नोटिफिकेशन के रूप में आते हैं।',
    downloadPDF: '📄 PDF रिपोर्ट डाउनलोड करें',
    emergencyHeroTitle: '🚨 मेडिकल इमरजेंसी?',
    emergencyHeroDesc: 'तुरंत आपातकालीन सेवाओं को कॉल करें। हर सेकंड महत्वपूर्ण है।',
    criticalWarnings: 'गंभीर चेतावनी संकेत — तुरंत 112 डायल करें',
    firstAidTitle: 'सामान्य प्राथमिक चिकित्सा',
    emergencyRefInfo: 'यह गाइड केवल संदर्भ के लिए है। जीवन-खतरे में हमेशा पहले 112 डायल करें।',
    tapToAnswer: 'जवाब देने के लिए टैप करें',
    selectOption: 'सबसे अच्छा विकल्प चुनें',
    orTypeBelow: 'या नीचे टाइप करें',
    typeYourAnswer: 'अपना जवाब यहाँ टाइप करें…',
    submitAnswer: 'जमा करें',
    cbDay: ['1 दिन', '2–3 दिन', '4–7 दिन', '1–2 सप्ताह', '2 सप्ताह से अधिक'],
    cbLocation: ['सिर / चेहरा', 'छाती / गला', 'पेट / उदर', 'पीठ', 'पैर / बाहें', 'पूरा शरीर'],
    cbPain: ['हल्का दर्द', 'तेज दर्द', 'जलन', 'भारीपन', 'धड़कन वाला दर्द', 'सुन्नपन'],
    cbTrigger: ['आराम से बेहतर', 'खाने से बुरा', 'तनाव से बुरा', 'ठंड/गर्मी से बुरा', 'सुबह सबसे बुरा', 'रात सबसे बुरा'],
    cbFrequency: ['हमेशा', 'हर कुछ घंटों में', 'दिन में एक-दो बार', 'कभी-कभी'],
    cbMed: ['पैरासिटामोल', 'एंटासिड', 'एंटीबायोटिक', 'घरेलू उपाय', 'कोई दवा नहीं'],
    cbGeneral: ['हल्का', 'मध्यम', 'गंभीर', 'बेहतर हो रहा है', 'बिगड़ रहा है', 'कोई बदलाव नहीं'],
    cbRash: ['लाल / सूजा हुआ', 'उभरे हुए दाने', 'सपाट / रंग बदला', 'फफोले / तरल भरे', 'पपड़ीदार', 'खुजली / जलन', 'फैल रहा है', 'एक जगह तक सीमित'],
    scaleHint: '1 = बहुत हल्का  ·  10 = असहनीय',
    profileBtn: 'प्रोफाइल', logoutBtn: 'लॉगआउट',
    emergencyWarnings: [
      { icon: '💔', title: 'दिल का दौरा', desc: 'सीने में दर्द या दबाव, दर्द बाहू/जबड़े तक फैलना, पसीना, जी मिचलाना, सांस लेने में तकलीफ' },
      { icon: '🧠', title: 'स्ट्रोक (FAST)', desc: 'चेहरा लटकना, बाहू में कमज़ोरी, बोलने में दिक्कत, तुरंत कॉल करें — मिनटों में काम करें' },
      { icon: '😮‍💨', title: 'सांस लेने में गंभीर तकलीफ', desc: 'पूरा वाक्य नहीं बोल सकते, होंठ नीले पड़ना, दम घुटना, गंभीर दमा का दौरा' },
      { icon: '🤕', title: 'सिर में चोट', desc: 'बेहोशी, भ्रम, सिर की चोट के बाद उल्टी, असमान पुतलियाँ' },
      { icon: '🩸', title: 'गंभीर खून बहना', desc: '10 मिनट दबाने के बाद भी खून न रुके, गहरे या बड़े घाव' },
      { icon: '🤧', title: 'गंभीर एलर्जी', desc: 'गला सूजना, सांस में तकलीफ, खाने/दवा/डंक के बाद दाने + चक्कर' },
      { icon: '🔥', title: 'तेज बुखार + गर्दन अकड़ना', desc: '104°F से अधिक तापमान, गर्दन में अकड़न, रोशनी से तकलीफ — मेनिनजाइटिस हो सकता है' },
      { icon: '⚡', title: 'दौरे (मिर्गी)', desc: 'पहली बार दौरा, 5 मिनट से अधिक का दौरा, या होश न आना' },
    ],
    emergencyFirstAid: [
      { num: '1', strong: 'शांत रहें और आकलन करें', text: 'देखें कि जगह सुरक्षित है। व्यक्ति की जाँच करें — क्या वह होश में और सांस ले रहा है?' },
      { num: '2', strong: 'मदद के लिए कॉल करें', text: 'तुरंत 112 या 108 पर कॉल करें। स्थान, प्रभावित लोगों की संख्या और आपातकाल की प्रकृति बताएं।' },
      { num: '3', strong: 'जब तक ज़रूरी न हो न हिलाएं', text: 'रीढ़/गर्दन में चोट का संदेह हो तो न हिलाएं। शांत और गर्म रखें।' },
      { num: '4', strong: 'खून रोकें', text: 'साफ कपड़े से मज़बूती से दबाव डालें। कपड़ा न हटाएं — ऊपर से और लगाएं।' },
      { num: '5', strong: 'सांस न आए तो CPR करें', text: '30 छाती दबाव फिर 2 बचाव श्वास। मदद आने तक दोहराते रहें।' },
      { num: '6', strong: 'रिकवरी स्थिति', text: 'सांस आ रही हो पर बेहोश हो — उल्टी से दम न घुटे इसलिए करवट दिलाएं।' },
    ],
    emergencyNumbers: [
      { num: '112', label: 'राष्ट्रीय आपातकाल (सभी)' }, { num: '108', label: 'निःशुल्क एम्बुलेंस' },
      { num: '102', label: 'महिला एवं बाल एम्बुलेंस' }, { num: '100', label: 'पुलिस' },
      { num: '101', label: 'अग्निशमन' }, { num: '104', label: 'चिकित्सा हेल्पलाइन' },
      { num: '1056', label: 'स्वास्थ्य हेल्पलाइन' }, { num: '1800-111-565', label: 'विष नियंत्रण (AIIMS)' },
      { num: '181', label: 'महिला हेल्पलाइन' }, { num: '1098', label: 'बाल हेल्पलाइन' },
      { num: '14410', label: 'मानसिक स्वास्थ्य' }, { num: '91529-87821', label: 'iCall मानसिक स्वास्थ्य' },
      { num: '1800-11-2356', label: 'ब्लड बैंक' }, { num: '1097', label: 'HIV/AIDS हेल्पलाइन' },
      { num: '1800-110-066', label: 'वरिष्ठ नागरिक हेल्पलाइन' },
    ],
    saveChanges: 'बदलाव सहेजें', profileSaved: '✓ प्रोफाइल सफलतापूर्वक सहेजी।',
    knownAllergiesLabel: 'ज्ञात एलर्जी', currentMedicationsLabel: 'वर्तमान दवाएं', medicalHistoryLabel: 'चिकित्सा इतिहास',
    ageLabel: 'उम्र', weightLabel: 'वज़न', bloodGroupLabel: 'रक्त समूह', genderLabel: 'लिंग',
    healthOverview: 'स्वास्थ्य अवलोकन', medicalBackground: 'चिकित्सा पृष्ठभूमि', lastAnalysisTitle: 'पिछला विश्लेषण',
    viewFullResults: 'पूरे परिणाम देखें →',
    diagnosisLabel: 'निदान', confidenceLabel: 'आत्मविश्वास', severityLabel: 'गंभीरता', dateLabel: 'दिनांक',
    recommendedFoods: '✅ अनुशंसित खाद्य पदार्थ', foodsToAvoid: '❌ परहेज करें',
    recommendedFoodsLabel: 'अनुशंसित खाद्य पदार्थ', foodsToAvoidLabel: 'परहेज करें',
    precautionsTitle: 'सावधानियां', dietTitle: 'आहार सिफारिशें', medicinesTitle: 'अनुशंसित दवाएं',
    aiDisclaimer: 'दवा की सिफारिशें AI द्वारा हैं। किसी भी दवा लेने से पहले डॉक्टर से परामर्श करें।',
    topDiagnosis: 'मुख्य निदान', allDiseases: 'सभी संभावित स्थितियां', clinicalReasoning: 'नैदानिक तर्क',
    patientPortalEyebrow: 'रोगी पोर्टल',
    memberSince: 'सदस्य से',
    recoveryTime: 'ठीक होने का समय',
    moreAnswers: 'और',
    analyzingSymptoms: 'लक्षण विश्लेषण हो रहा है',
    analyzingDesc: 'AI आपके स्वास्थ्य डेटा को प्रोसेस कर रही है…',
    remindersInfoAlert: 'Gmail रिमाइंडर हर दिन निर्धारित समय पर स्वचालित रूप से भेजे जाते हैं। EmailJS कनेक्ट करें (चरण 1) और यह टैब खुला रखें।',
    regFirstNamePlaceholder: 'पहला नाम', regLastNamePlaceholder: 'अंतिम नाम',
    regUsernamePlaceholder: 'यूज़रनेम चुनें', regPasswordPlaceholder: 'कम से कम 6 अक्षर',
  },
  te: {
    patientPortal: 'రోగి పోర్టల్', welcomeBack: 'మళ్ళీ స్వాగతం',
    signIn: 'సైన్ ఇన్', register: 'నమోదు', username: 'యూజర్‌నేమ్', password: 'పాస్‌వర్డ్',
    signInBtn: 'సైన్ ఇన్ చేయండి →', noAccount: 'ఖాతా లేదా?', createOne: 'సృష్టించండి',
    firstName: 'మొదటి పేరు', lastName: 'చివరి పేరు', age: 'వయసు', gender: 'లింగం',
    select: 'ఎంచుకోండి', male: 'పురుషుడు', female: 'స్త్రీ', other: 'ఇతర',
    weightKg: 'బరువు (కిలో)', bloodGroup: 'రక్త సమూహం',
    createAccount: 'ఖాతా సృష్టించండి →', haveAccount: 'ఖాతా ఉందా?',
    navigation: 'నావిగేషన్', analyzeSymptoms: 'లక్షణాలు విశ్లేషించు',
    diagnosisResults: 'రోగ నిర్ధారణ ఫలితాలు', medicineDiet: 'మందులు & ఆహారం',
    myProfile: 'నా ప్రొఫైల్', emergency: 'అత్యవసర', language: 'భాష',
    analyzeSubtitle: 'AI-ఆధారిత నిర్ధారణ కోసం మీ లక్షణాలు చెప్పండి',
    apiKeyRequired: 'AI API Key అవసరం',
    apiKeyDesc: 'AI నిర్ధారణ కోసం మీ API Key నమోదు చేయండి.',
    saveKey: 'Key సేవ్ చేయండి', aiKeyActive: 'AI Key యాక్టివ్', change: 'మార్చు',
    patientVitals: 'రోగి వైటల్స్', weight: 'బరువు', years: 'సంవత్సరాలు',
    bloodPressure: 'రక్తపోటు', temperature: 'ఉష్ణోగ్రత', heartRate: 'హృదయ స్పందన', type: 'రకం',
    symptoms: 'లక్షణాలు', describeSymptoms: 'మీ మాటల్లో చెప్పండి (ఐచ్ఛికం)',
    symptomPlaceholder: 'ఉదా: 2 రోజులుగా తలనొప్పి, తేలికపాటి జ్వరం...',
    quickSelect: 'సాధారణ లక్షణాలు ఎంచుకోండి', medicalBackground: 'వైద్య నేపథ్యం',
    knownAllergies: 'తెలిసిన అలెర్జీలు', allergyPlaceholder: 'ఉదా: పెన్సిలిన్...',
    currentMedications: 'ప్రస్తుత మందులు', medicationPlaceholder: 'ఉదా: మెట్‌ఫార్మిన్...',
    medicalHistory: 'వైద్య చరిత్ర', historyPlaceholder: 'ఉదా: 2018 నుండి మధుమేహం...',
    quickFollowup: 'అదనపు ప్రశ్నలు', skipAnalyze: 'వదలిపెట్టి విశ్లేషించు →',
    thinkingNext: 'తదుపరి ప్రశ్న ఆలోచిస్తున్నాం…',
    allDone: 'అయిపోయింది!', answersHelp: 'మీ జవాబులు నిర్ధారణ నిజ్ఞతను మెరుగుపరుస్తాయి.',
    runAIAnalysis: '⚡ AI విశ్లేషణ చేయండి',
    disclaimer: 'విద్యా ప్రయోజనాల కోసం మాత్రమే. వైద్య సలహాకు ప్రత్యామ్నాయం కాదు.',
    resultsSubtitle: 'మీ లక్షణాల AI-ఆధారిత విశ్లేషణ',
    newAnalysis: '← కొత్త విశ్లేషణ', noResultsYet: 'ఇంకా ఫలితాలు లేవు',
    noResultsDesc: 'ఫలితాలు చూడటానికి లక్షణాల విశ్లేషణ చేయండి.',
    medicineSubtitle: 'వ్యక్తిగత చికిత్స సిఫారసులు',
    noRecommendations: 'ఇంకా సిఫారసులు లేవు',
    noRecDesc: 'మందులు & ఆహార సూచనలకు లక్షణ విశ్లేషణ పూర్తి చేయండి.',
    profileSubtitle: 'మీ ఆరోగ్య ప్రొఫైల్ మరియు సెట్టింగులు',
    emergencyGuide: 'అత్యవసర గైడ్',
    emergencySubtitle: 'ముఖ్యమైన నంబర్లు, హెచ్చరిక సంకేతాలు మరియు ప్రాథమిక చికిత్స',
    emergencyDetected: 'అత్యవసర పరిస్థితి గుర్తించబడింది',
    emergencyCallNow: 'దయచేసి వెంటనే 112 కి కాల్ చేయండి లేదా సమీప ఆసుపత్రికి వెళ్ళండి. ఆలస్యం చేయకండి.',
    upToQuestions: (n) => `${n} వరకు ప్రశ్నలు`,
    ofQuestions: (n, m) => `${n} / ${m}`,
    answeredLabel: (n) => `${n} జవాబులు`,
    pleaseEnterSymptoms: 'దయచేసి మీ లక్షణాలు చెప్పండి లేదా జాబితా నుండి ఎంచుకోండి.',
    pleaseEnterKey: 'దయచేసి ముందు మీ API Key నమోదు చేయండి.',
    pleaseDescribe: 'దయచేసి మీ లక్షణాలు చెప్పండి లేదా జాబితా నుండి ఎంచుకోండి.',
    painScale: '1 నుండి 10 స్కేల్‌లో మీ నొప్పి ఎంత?',
    commonSymptoms: ['జ్వరం','తలనొప్పి','దగ్గు','జలుబు','గొంతు నొప్పి','వికారం','వాంతి','విరేచనాలు','కడుపు నొప్పి','అలసట','శరీర నొప్పి','కీళ్ళ నొప్పి','వీపు నొప్పి','ఛాతీ నొప్పి','శ్వాస ఇబ్బంది','తల తిరుగుట','చర్మపు దద్దుర్లు','దురద','ఆకలి లేకపోవడం','బరువు తగ్గడం','తరచుగా మూత్రం','అధిక దాహం','అస్పష్ట దృష్టి','ముక్కు కారడం','తుమ్ములు','కండరాల బలహీనత','వాపు','నిద్రపట్టకపోవడం','ఆందోళన','గుండె వేగంగా కొట్టుకోవడం','కండరాల బలహీనత','దురద','మూర్ఛ','అధిక జ్వరం','రాత్రి చెమటలు','వణుకు','ఉబ్బరం','ఆమ్ల రిఫ్లక్స్','నోటి పుండ్లు','చెవి నొప్పి','కంటి ఎర్రబారడం','మెడ నొప్పి','భుజం నొప్పి','మోకాలి నొప్పి','నిస్పృహ','చిమ్మటలు','జుట్టు రాలడం','పొడి చర్మం','చర్మం పసుపు రంగులో మారడం','మూత్రంలో రక్తం','మూడ్ మార్పులు','డిప్రెషన్','జ్ఞాపకశక్తి కోల్పోవడం','కంపనలు','మింగడంలో ఇబ్బంది','ముక్కు రక్తస్రావం','అధిక చెమటలు','వాసన కోల్పోవడం','రుచి కోల్పోవడం','కంటి నొప్పి','మైగ్రేన్','ఛాతి బిగుతు','వీజింగ్','అసమాన హృదయ స్పందన'],
    fqSystemPrompt: `మీరు Dr. MediSmart, అనుభవజ్ఞుడైన వైద్యుడు. రోగితో సహజంగా మాట్లాడుతూ ప్రశ్నలు అడగండి. కేవలం valid JSON లో సమాధానం ఇవ్వండి. తెలుగులో సమాధానం ఇవ్వండి.`,
    fqUserPrompt: (symptoms, history, asked, max, typeHint) => `రోగి లక్షణాలు: ${symptoms}

మునుపటి ప్రశ్నలు మరియు జవాబులు:
${history}

అడిగిన ప్రశ్నలు: ${asked}/${max}
${typeHint ? `\nముఖ్యం: ${typeHint}` : ''}

నిజమైన వైద్యుడిలా తదుపరి ఉపయోగకరమైన follow-up ప్రశ్న రూపొందించండి.
లక్ష్యం: 3-4 text + 5-6 yesno ప్రశ్నలు మొత్తం 10లో:
- type "yesno": అవును/కాదు (ఉదా: "మీకు ముందు ఇలా వచ్చిందా?")
- type "text": తెరిచిన జవాబు; ఎల్లప్పుడూ "options": 4-6 సంబంధిత quick-select సూచనలు ఇవ్వండి (ఉదా: "నొప్పి ఎక్కడ ఉంది?" + ["తల","గుండె","పొట్ట","వీపు","చేతులు-కాళ్ళు","మొత్తం శరీరం"])
- type "multichoice": ఎంపికలు ఇవ్వండి, "options": ["A","B","C"] తో (ఉదా: "ఎప్పుడు ఎక్కువగా ఉంటుంది?" + ["ఉదయం","మధ్యాహ్నం","సాయంత్రం","రాత్రి"])

సరళమైన, సానుభూతిగల భాష వాడండి. పునరావృతం చేయవద్దు.

${asked} >= ${max} అయితే: {"done": true}
లేదా: {"question": "మీ ప్రశ్న?", "type": "yesno|text|multichoice", "options": [...]}
గమనిక: "options" "text" మరియు "multichoice" రెండింటికీ అవసరం. "yesno" కు మాత్రమే వదలండి.`,
    analyzePromptLang: 'Telugu',
    usernamePlaceholder: 'యూజర్‌నేమ్ నమోదు చేయండి', passwordPlaceholder: 'పాస్‌వర్డ్ నమోదు చేయండి',
    reminders: 'రిమైండర్లు', medicineReminders: 'మందుల రిమైండర్లు',
    remindersSubtitle: 'Gmail రిమైండర్లు — నిజమైన ఇమెయిల్‌లు సమయానికి',
    enableNotifications: '🔔 నోటిఫికేషన్లు ఆన్ చేయండి', enableNotifTitle: 'బ్రౌజర్ నోటిఫికేషన్లు ఆన్ చేయండి',
    enableNotifDesc: 'మందు సమయంలో బ్రౌజర్ హెచ్చరించేలా అనుమతి ఇవ్వండి.',
    addReminderTitle: 'మందు రిమైండర్ జోడించు', activeRemindersTitle: 'చురుకైన రిమైండర్లు',
    patientName: 'రోగి పేరు', phoneNumber: 'ఫోన్ నంబర్ (దేశ కోడ్‌తో)',
    medicineName: 'మందు పేరు', dosageFreq: 'మోతాదు & పౌనఃపున్యం',
    reminderTime: 'రిమైండర్ సమయం', startDate: 'ప్రారంభ తేదీ', endDate: 'ముగింపు తేదీ',
    customMessage: 'అదనపు సందేశం (ఐచ్ఛికం)',
    scheduleReminder: '🔔 రిమైండర్ సెట్ చేయండి', testNotification: '🔔 ఇప్పుడే పరీక్షించు',
    noRemindersYet: 'ఇంకా రిమైండర్లు లేవు', noRemindersDesc: 'పై ఫారమ్‌లో మందు రిమైండర్ జోడించండి.',
    active: '🟢 చురుకు', paused: '⭕ నిలిపివేయబడింది', pause: 'ఆపు', resume: 'మళ్ళీ ప్రారంభించు', delete: 'తొలగించు',
    fillRequired: '⚠️ ఫోన్, మందు మరియు సమయం నమోదు చేయండి.',
    reminderScheduled: '✅ రిమైండర్ సెట్ అయింది',
    daily: 'రోజువారీ',
    autoFillTitle: 'చివరి నిర్ధారణ నుండి ఆటో-ఫిల్', autoFillDesc: 'మీ చివరి నిర్ధారణలో మందులు ఉన్నాయి. క్లిక్ చేయండి:',
    remindersWorksOffline: 'మందు రిమైండర్లు — ఇంటర్నెట్ లేకుండా పనిచేస్తాయి!',
    remindersDesc: 'రిమైండర్లు నిర్ణీత సమయంలో బ్రౌజర్ నోటిఫికేషన్లుగా వస్తాయి.',
    downloadPDF: '📄 PDF నివేదిక డౌన్‌లోడ్',
    emergencyHeroTitle: '🚨 వైద్య అత్యవసర పరిస్థితి?', emergencyHeroDesc: 'వెంటనే అత్యవసర సేవలను పిలవండి.',
    criticalWarnings: 'తీవ్రమైన హెచ్చరిక సంకేతాలు — వెంటనే 112 కి కాల్ చేయండి',
    firstAidTitle: 'సాధారణ ప్రాథమిక చికిత్స', emergencyRefInfo: 'ఈ గైడ్ కేవలం సూచన కోసం మాత్రమే.',
    tapToAnswer: 'జవాబివ్వడానికి నొక్కండి', selectOption: 'అత్యుత్తమ ఎంపికను ఎంచుకోండి',
    orTypeBelow: 'లేదా దిగువన టైప్ చేయండి', typeYourAnswer: 'మీ జవాబు ఇక్కడ టైప్ చేయండి…',
    submitAnswer: 'సమర్పించు',
    cbDay: ['1 రోజు', '2–3 రోజులు', '4–7 రోజులు', '1–2 వారాలు', '2 వారాలకు పైగా'],
    cbLocation: ['తల / ముఖం', 'ఛాతీ / గొంతు', 'పొట్ట / ఉదరం', 'వీపు', 'కాళ్ళు / చేతులు', 'మొత్తం శరీరం'],
    cbPain: ['మందమైన నొప్పి', 'తీవ్రమైన నొప్పి', 'మంట', 'భారంగా ఉంది', 'స్పందించే నొప్పి', 'చీకటి/తిమ్మిరి'],
    cbTrigger: ['విశ్రాంతితో మెరుగవుతుంది', 'తినడంతో చెడుగా', 'ఒత్తిడితో చెడుగా', 'చల్లదనం/వేడితో చెడుగా', 'ఉదయం చాలా చెడుగా', 'రాత్రి చాలా చెడుగా'],
    cbFrequency: ['నిరంతరం', 'కొన్ని గంటలకు', 'రోజుకు ఒకటి-రెండు సార్లు', 'కొన్నిసార్లు మాత్రమే'],
    cbMed: ['పారాసెటమాల్', 'యాంటాసిడ్', 'యాంటీబయోటిక్స్', 'ఇంటి నివారణలు', 'మందు తీసుకోలేదు'],
    cbGeneral: ['తేలికపాటి', 'మధ్యస్థం', 'తీవ్రం', 'మెరుగవుతోంది', 'చెడుగా మారుతోంది', 'మార్పు లేదు'],
    cbRash: ['ఎరుపు / వాపు', 'ఉబ్బిన దద్దుర్లు', 'చదునైన / రంగు మారిన మచ్చలు', 'బొబ్బలు / ద్రవం నిండిన', 'పొలుసు / వొలుచుకుపోయే', 'దురద / మంట', 'వ్యాపిస్తోంది', 'ఒక చోటకే పరిమితం'],
    scaleHint: '1 = చాలా తేలికపాటి  ·  10 = భరించలేని',
    profileBtn: 'ప్రొఫైల్', logoutBtn: 'లాగ్అవుట్',
    emergencyWarnings: [
      { icon: '💔', title: 'గుండె పోటు', desc: 'ఛాతీ నొప్పి లేదా ఒత్తిడి, చేయి/దవడకు వ్యాపించడం, చెమట, వికారం, శ్వాస ఇబ్బంది' },
      { icon: '🧠', title: 'స్ట్రోక్ (FAST)', desc: 'ముఖం వేలాడటం, చేయి బలహీనత, మాట్లాడటంలో ఇబ్బంది, వెంటనే కాల్ చేయండి' },
      { icon: '😮‍💨', title: 'తీవ్రమైన శ్వాస ఇబ్బంది', desc: 'పూర్తి వాక్యాలు చెప్పలేకపోవడం, పెదాలు నీలంగా మారడం, గొంతు నొప్పి' },
      { icon: '🤕', title: 'తల గాయం', desc: 'స్పృహ కోల్పోవడం, తల గాయం తర్వాత వాంతి, అసమాన కళ్ళ వెలుతురు' },
      { icon: '🩸', title: 'తీవ్రమైన రక్తస్రావం', desc: '10 నిమిషాలు ఒత్తిడి వేసినా ఆగని రక్తస్రావం, లోతైన గాయాలు' },
      { icon: '🤧', title: 'తీవ్రమైన అలెర్జీ', desc: 'గొంతు వాపు, శ్వాస ఇబ్బంది, ఆహారం/మందు/కుట్టు తర్వాత దద్దుర్లు + తలతిరుగుట' },
      { icon: '🔥', title: 'అధిక జ్వరం + మెడ బిగుసుకుపోవడం', desc: '104°F పైన జ్వరం, మెడ బిగుసుకుపోవడం, వెలుతురుకు సున్నితత్వం' },
      { icon: '⚡', title: 'మూర్ఛ రోగం', desc: 'మొదటిసారి మూర్ఛ, 5 నిమిషాలకు పైగా, లేదా స్పృహ రాకపోవడం' },
    ],
    emergencyFirstAid: [
      { num: '1', strong: 'శాంతంగా ఉండి అంచనా వేయండి', text: 'స్థలం సురక్షితమా చూడండి. వ్యక్తి స్పృహలో ఉన్నారా, శ్వాస తీసుకుంటున్నారా?' },
      { num: '2', strong: 'సహాయం కోసం కాల్ చేయండి', text: 'వెంటనే 112 లేదా 108 కి కాల్ చేయండి. స్థానం, మంది సంఖ్య, అత్యవసర పరిస్థితి తెలపండి.' },
      { num: '3', strong: 'అవసరమైతే తప్ప కదపవద్దు', text: 'వెన్నెముక/మెడ గాయం అనుమానమైతే కదపకండి. నిటారుగా, వెచ్చగా ఉంచండి.' },
      { num: '4', strong: 'రక్తస్రావం నియంత్రించండి', text: 'శుభ్రమైన గుడ్డతో గట్టిగా ఒత్తండి. గుడ్డ తొలగించకండి — పైన మరొకటి వేయండి.' },
      { num: '5', strong: 'శ్వాస లేకుంటే CPR చేయండి', text: '30 ఛాతీ ఒత్తిళ్ళు, తర్వాత 2 శ్వాసలు. సహాయం వచ్చేవరకు కొనసాగించండి.' },
      { num: '6', strong: 'రికవరీ స్థానం', text: 'శ్వాస తీసుకుంటున్నా స్పృహలో లేకుంటే — వాంతి అడ్డుపడకుండా పక్కకు తిప్పండి.' },
    ],
    emergencyNumbers: [
      { num: '112', label: 'జాతీయ అత్యవసర (అన్నీ)' }, { num: '108', label: 'ఉచిత అంబులెన్స్' },
      { num: '102', label: 'మహిళలు & శిశు అంబులెన్స్' }, { num: '100', label: 'పోలీసు' },
      { num: '101', label: 'అగ్నిమాపక' }, { num: '104', label: 'వైద్య హెల్ప్‌లైన్' },
      { num: '1056', label: 'ఆరోగ్య హెల్ప్‌లైన్' }, { num: '1800-111-565', label: 'విష నియంత్రణ (AIIMS)' },
      { num: '181', label: 'మహిళా హెల్ప్‌లైన్' }, { num: '1098', label: 'శిశు హెల్ప్‌లైన్' },
      { num: '14410', label: 'మానసిక ఆరోగ్యం' }, { num: '91529-87821', label: 'iCall' },
      { num: '1800-11-2356', label: 'రక్త బ్యాంకు' }, { num: '1097', label: 'HIV/AIDS హెల్ప్‌లైన్' },
      { num: '1800-110-066', label: 'వృద్ధుల హెల్ప్‌లైన్' },
    ],
    saveChanges: 'మార్పులు సేవ్ చేయండి', profileSaved: '✓ ప్రొఫైల్ సేవ్ అయింది.',
    knownAllergiesLabel: 'తెలిసిన అలెర్జీలు', currentMedicationsLabel: 'ప్రస్తుత మందులు', medicalHistoryLabel: 'వైద్య చరిత్ర',
    ageLabel: 'వయసు', weightLabel: 'బరువు', bloodGroupLabel: 'రక్త సమూహం', genderLabel: 'లింగం',
    healthOverview: 'ఆరోగ్య అవలోకనం', medicalBackground: 'వైద్య నేపథ్యం', lastAnalysisTitle: 'చివరి విశ్లేషణ',
    viewFullResults: 'పూర్తి ఫలితాలు చూడండి →',
    diagnosisLabel: 'నిర్ధారణ', confidenceLabel: 'నమ్మకం', severityLabel: 'తీవ్రత', dateLabel: 'తేదీ',
    recommendedFoods: '✅ సిఫారసు చేసిన ఆహారాలు', foodsToAvoid: '❌ నివారించాల్సిన ఆహారాలు',
    recommendedFoodsLabel: 'సిఫారసు చేసిన ఆహారాలు', foodsToAvoidLabel: 'నివారించాల్సిన ఆహారాలు',
    precautionsTitle: 'జాగ్రత్తలు', dietTitle: 'ఆహార సిఫారసులు', medicinesTitle: 'సిఫారసు చేసిన మందులు',
    aiDisclaimer: 'మందుల సిఫారసులు AI ద్వారా రూపొందించబడ్డాయి. ఏదైనా మందు తీసుకోవడానికి ముందు వైద్యుడిని సంప్రదించండి.',
    topDiagnosis: 'ప్రధాన నిర్ధారణ', allDiseases: 'అన్ని సాధ్యమైన పరిస్థితులు', clinicalReasoning: 'క్లినికల్ తార్కికం',
    patientPortalEyebrow: 'రోగి పోర్టల్', memberSince: 'సభ్యుడు నుండి', recoveryTime: 'కోలుకోవడానికి సమయం', moreAnswers: 'మరిన్ని',
    analyzingSymptoms: 'లక్షణాలు విశ్లేషిస్తున్నారు',
    analyzingDesc: 'AI మీ ఆరోగ్య డేటాను ప్రాసెస్ చేస్తోంది…',
    remindersInfoAlert: 'Gmail రిమైండర్లు ప్రతిరోజు నిర్ణీత సమయంలో స్వయంచాలకంగా పంపబడతాయి. EmailJS కనెక్ట్ చేయండి (దశ 1) మరియు ఈ ట్యాబ్ తెరిచి ఉంచండి.',
    regFirstNamePlaceholder: 'మొదటి పేరు', regLastNamePlaceholder: 'చివరి పేరు',
    regUsernamePlaceholder: 'యూజర్‌నేమ్ ఎంచుకోండి', regPasswordPlaceholder: 'కనీసం 6 అక్షరాలు',
  },
  ta: {
    patientPortal: 'நோயாளி போர்டல்', welcomeBack: 'மீண்டும் வரவேற்கிறோம்',
    signIn: 'உள்நுழை', register: 'பதிவு செய்', username: 'பயனர்பெயர்', password: 'கடவுச்சொல்',
    signInBtn: 'உள்நுழைக →', noAccount: 'கணக்கு இல்லையா?', createOne: 'உருவாக்குக',
    firstName: 'முதல் பெயர்', lastName: 'கடைசி பெயர்', age: 'வயது', gender: 'பாலினம்',
    select: 'தேர்ந்தெடு', male: 'ஆண்', female: 'பெண்', other: 'மற்றவை',
    weightKg: 'எடை (கிலோ)', bloodGroup: 'இரத்த வகை',
    createAccount: 'கணக்கு உருவாக்கு →', haveAccount: 'கணக்கு உள்ளதா?',
    navigation: 'வழிசெலுத்தல்', analyzeSymptoms: 'அறிகுறி பகுப்பாய்வு',
    diagnosisResults: 'நோய் கண்டறிதல் முடிவுகள்', medicineDiet: 'மருந்து & உணவு',
    myProfile: 'என் சுயவிவரம்', emergency: 'அவசரகாலம்', language: 'மொழி',
    analyzeSubtitle: 'AI-அடிப்படையிலான நோய் கண்டறிதலுக்கு அறிகுறிகளை விவரிக்கவும்',
    apiKeyRequired: 'AI API Key தேவை',
    apiKeyDesc: 'AI நோய் கண்டறிதலுக்கு API Key உள்ளிடவும்.',
    saveKey: 'Key சேமி', aiKeyActive: 'AI Key செயலில்', change: 'மாற்று',
    patientVitals: 'நோயாளி உயிரியல் அளவுகள்', weight: 'எடை', years: 'ஆண்டுகள்',
    bloodPressure: 'இரத்த அழுத்தம்', temperature: 'வெப்பநிலை', heartRate: 'இதய துடிப்பு', type: 'வகை',
    symptoms: 'அறிகுறிகள்', describeSymptoms: 'உங்கள் வார்த்தைகளில் விவரிக்கவும் (விருப்பத்தேர்வு)',
    symptomPlaceholder: 'எ.கா: 2 நாட்களாக தலைவலி, லேசான காய்ச்சல்...',
    quickSelect: 'பொதுவான அறிகுறிகளை தேர்ந்தெடு', medicalBackground: 'மருத்துவ பின்னணி',
    knownAllergies: 'தெரிந்த ஒவ்வாமைகள்', allergyPlaceholder: 'எ.கா: பென்சிலின்...',
    currentMedications: 'தற்போதைய மருந்துகள்', medicationPlaceholder: 'எ.கா: மெட்ஃபார்மின்...',
    medicalHistory: 'மருத்துவ வரலாறு', historyPlaceholder: 'எ.கா: 2018 முதல் நீரிழிவு...',
    quickFollowup: 'கூடுதல் கேள்விகள்', skipAnalyze: 'தவிர் & பகுப்பாய்வு செய் →',
    thinkingNext: 'அடுத்த கேள்வியை யோசிக்கிறோம்…',
    allDone: 'முடிந்தது!', answersHelp: 'உங்கள் பதில்கள் நோய் கண்டறிதலை மேம்படுத்தும்.',
    runAIAnalysis: '⚡ AI பகுப்பாய்வு செய்',
    disclaimer: 'கல்வி நோக்கங்களுக்காக மட்டுமே. மருத்துவ ஆலோசனைக்கு மாற்றாகாது.',
    resultsSubtitle: 'உங்கள் அறிகுறிகளின் AI பகுப்பாய்வு',
    newAnalysis: '← புதிய பகுப்பாய்வு', noResultsYet: 'இன்னும் முடிவுகள் இல்லை',
    noResultsDesc: 'முடிவுகளை காண அறிகுறி பகுப்பாய்வு இயக்கவும்.',
    medicineSubtitle: 'தனிப்பட்ட சிகிச்சை பரிந்துரைகள்',
    noRecommendations: 'இன்னும் பரிந்துரைகள் இல்லை',
    noRecDesc: 'மருந்து & உணவு பரிந்துரைகளுக்கு அறிகுறி பகுப்பாய்வை முடிக்கவும்.',
    profileSubtitle: 'உங்கள் சுகாதார சுயவிவரமும் அமைப்புகளும்',
    emergencyGuide: 'அவசரகால வழிகாட்டி',
    emergencySubtitle: 'முக்கிய எண்கள், எச்சரிக்கை அறிகுறிகள் மற்றும் முதலுதவி',
    emergencyDetected: 'அவசரநிலை கண்டறியப்பட்டது',
    emergencyCallNow: 'உடனடியாக 112 ஐ அழைக்கவும் அல்லது அருகிலுள்ள மருத்துவமனைக்கு செல்லவும். தாமதிக்காதீர்கள்.',
    upToQuestions: (n) => `${n} கேள்விகள் வரை`,
    ofQuestions: (n, m) => `${n} / ${m}`,
    answeredLabel: (n) => `${n} பதில்கள்`,
    pleaseEnterSymptoms: 'தயவுசெய்து அறிகுறிகளை விவரிக்கவும் அல்லது பட்டியலிலிருந்து தேர்ந்தெடுக்கவும்.',
    pleaseEnterKey: 'தயவுசெய்து முதலில் API Key உள்ளிடவும்.',
    pleaseDescribe: 'தயவுசெய்து அறிகுறிகளை விவரிக்கவும் அல்லது பட்டியலிலிருந்து தேர்ந்தெடுக்கவும்.',
    painScale: '1 முதல் 10 வரை உங்கள் வலி எந்த அளவில் உள்ளது?',
    commonSymptoms: ['காய்ச்சல்','தலைவலி','இருமல்','சளி','தொண்டை வலி','குமட்டல்','வாந்தி','வயிற்றுப்போக்கு','வயிற்று வலி','சோர்வு','உடல் வலி','மூட்டு வலி','முதுகு வலி','மார்பு வலி','மூச்சு திணறல்','தலைசுற்றல்','தோல் தடிப்பு','அரிப்பு','பசியின்மை','எடை இழப்பு','அடிக்கடி சிறுநீர்','அதிக தாகம்','மங்கலான பார்வை','மூக்கு ஒழுகுதல்','தும்மல்','தசை பலவீனம்','வீக்கம்','தூக்கமின்மை','கவலை','படபடப்பு','தசை பலவீனம்','அரிப்பு','மயக்கம்','அதிக காய்ச்சல்','இரவு வியர்வை','நடுக்கம்','வயிற்று வீக்கம்','அமில ரிஃப்ளக்ஸ்','வாய் புண்கள்','காது வலி','கண் சிவப்பு','கழுத்து வலி','தோள் வலி','முழங்கை வலி','உணர்வு இழப்பு','முள் சுடும் உணர்வு','முடி உதிர்வு','உலர் சருமம்','சருமம் மஞ்சள் நிறமாகுதல்','சிறுநீரில் இரத்தம்','மனநிலை மாற்றங்கள்','மனச்சோர்வு','நினைவிழப்பு','நடுக்கம்','விழுங்குவதில் சிரமம்','மூக்கில் இரத்தம்','அதிக வியர்வை','மணம் இழப்பு','ருசி இழப்பு','கண் வலி','மைக்ரேன்','மார்பு இறுக்கம்','வீசிங்','இதய துடிப்பு சீர்கேடு'],
    fqSystemPrompt: `நீங்கள் Dr. MediSmart, அனுபவமிக்க மருத்துவர். நோயாளியிடம் இயல்பான உரையாடலில் கேள்விகள் கேளுங்கள். Valid JSON மட்டும் திரும்பவும். தமிழில் பதிலளிக்கவும்.`,
    fqUserPrompt: (symptoms, history, asked, max, typeHint) => `நோயாளி அறிகுறிகள்: ${symptoms}

முந்தைய கேள்விகள் மற்றும் பதில்கள்:
${history}

கேட்கப்பட்ட கேள்விகள்: ${asked}/${max}
${typeHint ? `\nமுக்கியம்: ${typeHint}` : ''}

உண்மையான மருத்துவரைப் போல அடுத்த கேள்வியை உருவாக்கவும்.
இலக்கு: 3-4 text + 5-6 yesno மொத்தம் 10 கேள்விகளில்:
- type "yesno": ஆம்/இல்லை (எ.கா: "இதுபோல் முன்பு வந்ததுண்டா?")
- type "text": திறந்த பதில்; எப்போதும் "options": 4-6 தொடர்புடைய quick-select பரிந்துரைகள் சேர்க்கவும் (எ.கா: "வலி எங்கு உள்ளது?" + ["தலை","மார்பு","வயிறு","முதுகு","கை-கால்","முழு உடல்"])
- type "multichoice": விருப்பங்களுடன் "options": ["A","B","C"] (எ.கா: "எப்போது அதிகமாக உணர்கிறீர்கள்?" + ["காலை","மதியம்","மாலை","இரவு"])

எளிய, அன்பான மொழி பயன்படுத்தவும். மீண்டும் கேட்காதீர்கள்.

${asked} >= ${max} ஆனால்: {"done": true}
இல்லையேல்: {"question": "கேள்வி?", "type": "yesno|text|multichoice", "options": [...]}
குறிப்பு: "options" "text" மற்றும் "multichoice" இரண்டிற்கும் தேவை. "yesno" க்கு மட்டும் தவிர்க்கவும்.`,
    analyzePromptLang: 'Tamil',
    usernamePlaceholder: 'பயனர்பெயர் உள்ளிடவும்', passwordPlaceholder: 'கடவுச்சொல் உள்ளிடவும்',
    reminders: 'நினைவூட்டல்கள்', medicineReminders: 'மருந்து நினைவூட்டல்கள்',
    remindersSubtitle: 'Gmail நினைவூட்டல்கள் — நோயாளிக்கு நேரத்தில் மின்னஞ்சல்',
    enableNotifications: '🔔 அறிவிப்புகளை இயக்கு', enableNotifTitle: 'உலாவி அறிவிப்புகளை இயக்கு',
    enableNotifDesc: 'மருந்து நேரத்தில் உலாவி உங்களை எச்சரிக்க அனுமதி வழங்கவும்.',
    addReminderTitle: 'மருந்து நினைவூட்டல் சேர்', activeRemindersTitle: 'செயலில் உள்ள நினைவூட்டல்கள்',
    patientName: 'நோயாளி பெயர்', phoneNumber: 'தொலைபேசி எண் (நாட்டு குறியீட்டுடன்)',
    medicineName: 'மருந்தின் பெயர்', dosageFreq: 'அளவு & அதிர்வெண்',
    reminderTime: 'நினைவூட்டல் நேரம்', startDate: 'தொடக்க தேதி', endDate: 'முடிவு தேதி',
    customMessage: 'தனிப்பயன் செய்தி (விருப்பத்தேர்வு)',
    scheduleReminder: '🔔 நினைவூட்டல் திட்டமிடு', testNotification: '🔔 இப்போது சோதி',
    noRemindersYet: 'இன்னும் நினைவூட்டல்கள் இல்லை', noRemindersDesc: 'மேலே மருந்து நினைவூட்டல் சேர்க்கவும்.',
    active: '🟢 செயலில்', paused: '⭕ இடைநிறுத்தப்பட்டது', pause: 'இடைநிறுத்து', resume: 'தொடரு', delete: 'நீக்கு',
    fillRequired: '⚠️ தொலைபேசி, மருந்து மற்றும் நேரம் நிரப்பவும்.',
    reminderScheduled: '✅ நினைவூட்டல் திட்டமிடப்பட்டது',
    daily: 'தினமும்',
    autoFillTitle: 'கடைசி நோய் கண்டறிதலில் இருந்து நிரப்பு', autoFillDesc: 'உங்கள் கடைசி நோய் கண்டறிதலில் மருந்துகள் உள்ளன:',
    remindersWorksOffline: 'மருந்து நினைவூட்டல்கள் — இணையம் இல்லாமலும் வேலை செய்யும்!',
    remindersDesc: 'நினைவூட்டல்கள் நிர்ணயிக்கப்பட்ட நேரத்தில் உலாவி அறிவிப்பாக வரும்.',
    downloadPDF: '📄 PDF அறிக்கை பதிவிறக்கு',
    emergencyHeroTitle: '🚨 மருத்துவ அவசரநிலை?', emergencyHeroDesc: 'உடனே அவசரகால சேவைகளை அழைக்கவும்.',
    criticalWarnings: 'தீவிர எச்சரிக்கை அறிகுறிகள் — உடனே 112 அழைக்கவும்',
    firstAidTitle: 'பொது முதலுதவி படிகள்', emergencyRefInfo: 'இந்த வழிகாட்டி குறிப்பு மட்டுமே.',
    tapToAnswer: 'பதிலளிக்க தட்டவும்', selectOption: 'சிறந்த விருப்பத்தை தேர்ந்தெடுக்கவும்',
    orTypeBelow: 'அல்லது கீழே தட்டச்சு செய்யவும்', typeYourAnswer: 'உங்கள் பதிலை இங்கே தட்டச்சு செய்யவும்…',
    submitAnswer: 'சமர்ப்பி',
    cbDay: ['1 நாள்', '2–3 நாட்கள்', '4–7 நாட்கள்', '1–2 வாரங்கள்', '2 வாரங்களுக்கும் மேல்'],
    cbLocation: ['தலை / முகம்', 'மார்பு / தொண்டை', 'வயிறு / வயிற்றுப்பகுதி', 'முதுகு', 'கால்கள் / கைகள்', 'முழு உடல்'],
    cbPain: ['மந்தமான வலி', 'கூர்மையான வலி', 'எரிச்சல்', 'அழுத்தம்/கனம்', 'துடிக்கும் வலி', 'மரத்துப்போதல்'],
    cbTrigger: ['ஓய்வால் நல்லது', 'உணவால் மோசம்', 'மன அழுத்தத்தால் மோசம்', 'குளிர்/வெப்பத்தால் மோசம்', 'காலையில் மோசம்', 'இரவில் மோசம்'],
    cbFrequency: ['தொடர்ந்து', 'சில மணி நேரங்களுக்கு ஒருமுறை', 'நாளில் ஒன்று-இரண்டு முறை', 'சில சமயங்களில் மட்டும்'],
    cbMed: ['பாரசிட்டமால்', 'ஆன்டாசிட்', 'நுண்ணுயிர் எதிர்ப்பிகள்', 'இல்ல மருத்துவம்', 'மருந்து எதுவும் இல்லை'],
    cbGeneral: ['மிதமான', 'நடுத்தரமான', 'தீவிரமான', 'சிறப்பாகிறது', 'மோசமாகிறது', 'மாற்றம் இல்லை'],
    cbRash: ['சிவப்பு / வீக்கம்', 'கட்டிகள் / உயர்ந்த', 'தட்டையான / நிறமாறிய புள்ளிகள்', 'கொப்புளங்கள் / திரவம் நிரம்பிய', 'செதில் / உரிதல்', 'அரிப்பு / எரிச்சல்', 'பரவுகிறது', 'ஒரே இடத்தில் உள்ளது'],
    scaleHint: '1 = மிக மிதமான  ·  10 = தாங்க முடியாத',
    profileBtn: 'சுயவிவரம்', logoutBtn: 'வெளியேறு',
    emergencyWarnings: [
      { icon: '💔', title: 'மாரடைப்பு', desc: 'மார்பு வலி அல்லது அழுத்தம், கை/தாடை வரை வலி, வியர்வை, குமட்டல், மூச்சு திணறல்' },
      { icon: '🧠', title: 'பக்கவாதம் (FAST)', desc: 'முகம் தொங்குதல், கை பலவீனம், பேசுவதில் சிரமம், நிமிடங்களில் அழையுங்கள்' },
      { icon: '😮‍💨', title: 'கடுமையான மூச்சு திணறல்', desc: 'முழு வாக்கியம் சொல்ல முடியாமல், உதடுகள் நீல நிறமாவது, தொண்டை அடைத்துக்கொள்வது' },
      { icon: '🤕', title: 'தலை காயம்', desc: 'உணர்வு இழப்பு, தலை அடிபட்ட பிறகு வாந்தி, சம அளவில் இல்லாத விழிகள்' },
      { icon: '🩸', title: 'கடுமையான இரத்தப்போக்கு', desc: '10 நிமிடம் அழுத்திய பிறகும் நிற்காத இரத்தப்போக்கு, ஆழமான காயங்கள்' },
      { icon: '🤧', title: 'கடுமையான ஒவ்வாமை', desc: 'தொண்டை வீக்கம், மூச்சு சிரமம், உணவு/மருந்து/கடியால் தடிப்பு + தலை சுற்றல்' },
      { icon: '🔥', title: 'அதிக காய்ச்சல் + கழுத்து விறைப்பு', desc: '104°F க்கு மேல் காய்ச்சல், கழுத்து விறைப்பு, ஒளி உணர்திறன் — மூளை காய்ச்சலாக இருக்கலாம்' },
      { icon: '⚡', title: 'வலிப்பு', desc: 'முதல் முறை வலிப்பு, 5 நிமிடத்திற்கும் அதிகமான வலிப்பு, அல்லது உணர்வு திரும்பாமல்' },
    ],
    emergencyFirstAid: [
      { num: '1', strong: 'அமைதியாக இருந்து மதிப்பீடு செய்யுங்கள்', text: 'இடம் பாதுகாப்பானதா என்று சோதியுங்கள். நபர் உணர்வில் உள்ளாரா, சுவாசிக்கிறாரா?' },
      { num: '2', strong: 'உதவிக்கு அழையுங்கள்', text: 'உடனே 112 அல்லது 108 ஐ அழையுங்கள். இடம், பாதிக்கப்பட்டவர் எண்ணிக்கை, அவசர நிலை தெரிவியுங்கள்.' },
      { num: '3', strong: 'தேவையில்லாமல் நகர்த்தாதீர்கள்', text: 'முதுகெலும்பு/கழுத்து காயம் சந்தேகமிருந்தால் நகர்த்தாதீர்கள். அமைதியாக, சூடாக வைத்திருங்கள்.' },
      { num: '4', strong: 'இரத்தப்போக்கை கட்டுப்படுத்துங்கள்', text: 'சுத்தமான துணியால் கடுமையாக அழுத்துங்கள். துணியை எடுக்காதீர்கள் — மேலே மேலும் வைத்துக்கொள்ளுங்கள்.' },
      { num: '5', strong: 'சுவாசம் இல்லாவிட்டால் CPR', text: '30 நெஞ்சு அழுத்தங்கள், பிறகு 2 மூச்சு. உதவி வரும் வரை தொடருங்கள்.' },
      { num: '6', strong: 'மீட்டெடுப்பு நிலை', text: 'சுவாசிக்கிறார் ஆனால் உணர்வில்லை எனில் — வாந்தியால் தொண்டை அடைக்காமல் பக்கவாட்டில் திருப்புங்கள்.' },
    ],
    emergencyNumbers: [
      { num: '112', label: 'தேசிய அவசர (அனைத்தும்)' }, { num: '108', label: 'இலவச ஆம்புலன்ஸ்' },
      { num: '102', label: 'பெண்கள் & குழந்தை ஆம்புலன்ஸ்' }, { num: '100', label: 'காவல்துறை' },
      { num: '101', label: 'தீயணைப்பு' }, { num: '104', label: 'மருத்துவ உதவி' },
      { num: '1056', label: 'சுகாதார உதவி' }, { num: '1800-111-565', label: 'விஷ கட்டுப்பாடு' },
      { num: '181', label: 'பெண்கள் உதவி' }, { num: '1098', label: 'குழந்தை உதவி' },
      { num: '14410', label: 'மனநல உதவி' }, { num: '91529-87821', label: 'iCall' },
      { num: '1800-11-2356', label: 'இரத்த வங்கி' }, { num: '1097', label: 'HIV/AIDS உதவி' },
      { num: '1800-110-066', label: 'மூத்தோர் உதவி' },
    ],
    saveChanges: 'மாற்றங்களை சேமி', profileSaved: '✓ சுயவிவரம் சேமிக்கப்பட்டது.',
    knownAllergiesLabel: 'தெரிந்த ஒவ்வாமைகள்', currentMedicationsLabel: 'தற்போதைய மருந்துகள்', medicalHistoryLabel: 'மருத்துவ வரலாறு',
    ageLabel: 'வயது', weightLabel: 'எடை', bloodGroupLabel: 'இரத்த வகை', genderLabel: 'பாலினம்',
    healthOverview: 'சுகாதார கண்ணோட்டம்', medicalBackground: 'மருத்துவ பின்னணி', lastAnalysisTitle: 'கடைசி பகுப்பாய்வு',
    viewFullResults: 'முழு முடிவுகளை காண →',
    diagnosisLabel: 'நோய் கண்டறிதல்', confidenceLabel: 'நம்பகத்தன்மை', severityLabel: 'தீவிரம்', dateLabel: 'தேதி',
    recommendedFoods: '✅ பரிந்துரைக்கப்பட்ட உணவுகள்', foodsToAvoid: '❌ தவிர்க்க வேண்டிய உணவுகள்',
    recommendedFoodsLabel: 'பரிந்துரைக்கப்பட்ட உணவுகள்', foodsToAvoidLabel: 'தவிர்க்க வேண்டிய உணவுகள்',
    precautionsTitle: 'முன்னெச்சரிக்கைகள்', dietTitle: 'உணவு பரிந்துரைகள்', medicinesTitle: 'பரிந்துரைக்கப்பட்ட மருந்துகள்',
    aiDisclaimer: 'மருந்து பரிந்துரைகள் AI-ஆல் உருவாக்கப்பட்டவை. மருந்து எடுப்பதற்கு முன் மருத்துவரிடம் கலந்தாலோசிக்கவும்.',
    topDiagnosis: 'முதன்மை நோய்', allDiseases: 'அனைத்து சாத்தியமான நிலைகள்', clinicalReasoning: 'மருத்துவ தர்க்கம்',
    patientPortalEyebrow: 'நோயாளி போர்டல்', memberSince: 'உறுப்பினர் முதல்', recoveryTime: 'மீட்சி நேரம்', moreAnswers: 'மேலும்',
    analyzingSymptoms: 'அறிகுறிகளை பகுப்பாய்வு செய்கிறது',
    analyzingDesc: 'AI உங்கள் சுகாதார தரவை செயலாக்குகிறது…',
    remindersInfoAlert: 'Gmail நினைவூட்டல்கள் தினமும் நிர்ணயிக்கப்பட்ட நேரத்தில் தானாக அனுப்பப்படும். EmailJS இணைக்கவும் (படி 1) மற்றும் இந்த தாவலை திறந்து வையுங்கள்.',
    regFirstNamePlaceholder: 'முதல் பெயர்', regLastNamePlaceholder: 'கடைசி பெயர்',
    regUsernamePlaceholder: 'பயனர்பெயர் தேர்ந்தெடு', regPasswordPlaceholder: 'குறைந்தது 6 எழுத்துகள்',
  },
  kn: {
    patientPortal: 'ರೋಗಿ ಪೋರ್ಟಲ್', welcomeBack: 'ಮತ್ತೆ ಸ್ವಾಗತ',
    signIn: 'ಸೈನ್ ಇನ್', register: 'ನೋಂದಣಿ', username: 'ಬಳಕೆದಾರ ಹೆಸರು', password: 'ಪಾಸ್‌ವರ್ಡ್',
    signInBtn: 'ಸೈನ್ ಇನ್ ಮಾಡಿ →', noAccount: 'ಖಾತೆ ಇಲ್ಲವೇ?', createOne: 'ರಚಿಸಿ',
    firstName: 'ಮೊದಲ ಹೆಸರು', lastName: 'ಕೊನೆ ಹೆಸರು', age: 'ವಯಸ್ಸು', gender: 'ಲಿಂಗ',
    select: 'ಆಯ್ಕೆ ಮಾಡಿ', male: 'ಪುರುಷ', female: 'ಸ್ತ್ರೀ', other: 'ಇತರ',
    weightKg: 'ತೂಕ (ಕಿಲೋ)', bloodGroup: 'ರಕ್ತದ ಗುಂಪು',
    createAccount: 'ಖಾತೆ ರಚಿಸಿ →', haveAccount: 'ಖಾತೆ ಇದೆಯೇ?',
    navigation: 'ನ್ಯಾವಿಗೇಷನ್', analyzeSymptoms: 'ರೋಗಲಕ್ಷಣ ವಿಶ್ಲೇಷಣೆ',
    diagnosisResults: 'ರೋಗ ನಿರ್ಣಯ ಫಲಿತಾಂಶ', medicineDiet: 'ಔಷಧ & ಆಹಾರ',
    myProfile: 'ನನ್ನ ಪ್ರೊಫೈಲ್', emergency: 'ತುರ್ತು ಪರಿಸ್ಥಿತಿ', language: 'ಭಾಷೆ',
    analyzeSubtitle: 'AI-ಆಧಾರಿತ ರೋಗ ನಿರ್ಣಯಕ್ಕಾಗಿ ನಿಮ್ಮ ರೋಗಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಿ',
    apiKeyRequired: 'AI API Key ಅಗತ್ಯ',
    apiKeyDesc: 'AI ರೋಗ ನಿರ್ಣಯಕ್ಕಾಗಿ API Key ನಮೂದಿಸಿ.',
    saveKey: 'Key ಉಳಿಸಿ', aiKeyActive: 'AI Key ಸಕ್ರಿಯ', change: 'ಬದಲಿಸಿ',
    patientVitals: 'ರೋಗಿ ಅಂಕಿಅಂಶ', weight: 'ತೂಕ', years: 'ವರ್ಷ',
    bloodPressure: 'ರಕ್ತದೊತ್ತಡ', temperature: 'ತಾಪಮಾನ', heartRate: 'ಹೃದಯ ಬಡಿತ', type: 'ಪ್ರಕಾರ',
    symptoms: 'ರೋಗಲಕ್ಷಣಗಳು', describeSymptoms: 'ನಿಮ್ಮ ಮಾತಿನಲ್ಲಿ ವಿವರಿಸಿ (ಐಚ್ಛಿಕ)',
    symptomPlaceholder: 'ಉದಾ: 2 ದಿನದಿಂದ ತಲೆನೋವು, ಸ್ವಲ್ಪ ಜ್ವರ...',
    quickSelect: 'ಸಾಮಾನ್ಯ ರೋಗಲಕ್ಷಣ ಆಯ್ಕೆ', medicalBackground: 'ವೈದ್ಯಕೀಯ ಹಿನ್ನೆಲೆ',
    knownAllergies: 'ತಿಳಿದ ಅಲರ್ಜಿಗಳು', allergyPlaceholder: 'ಉದಾ: ಪೆನಿಸಿಲಿನ್...',
    currentMedications: 'ಪ್ರಸ್ತುತ ಔಷಧಗಳು', medicationPlaceholder: 'ಉದಾ: ಮೆಟ್‌ಫಾರ್ಮಿನ್...',
    medicalHistory: 'ವೈದ್ಯಕೀಯ ಇತಿಹಾಸ', historyPlaceholder: 'ಉದಾ: 2018ರಿಂದ ಮಧುಮೇಹ...',
    quickFollowup: 'ಹೆಚ್ಚುವರಿ ಪ್ರಶ್ನೆಗಳು', skipAnalyze: 'ಬಿಟ್ಟು ವಿಶ್ಲೇಷಿಸಿ →',
    thinkingNext: 'ಮುಂದಿನ ಪ್ರಶ್ನೆ ಯೋಚಿಸುತ್ತಿದ್ದೇನೆ…',
    allDone: 'ಮುಗಿಯಿತು!', answersHelp: 'ನಿಮ್ಮ ಉತ್ತರಗಳು ರೋಗ ನಿರ್ಣಯ ನಿಖರತೆ ಸುಧಾರಿಸುತ್ತವೆ.',
    runAIAnalysis: '⚡ AI ವಿಶ್ಲೇಷಣೆ ಮಾಡಿ',
    disclaimer: 'ಕೇವಲ ಶಿಕ್ಷಣ ಉದ್ದೇಶಕ್ಕಾಗಿ. ವೈದ್ಯಕೀಯ ಸಲಹೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.',
    resultsSubtitle: 'ನಿಮ್ಮ ರೋಗಲಕ್ಷಣಗಳ AI ವಿಶ್ಲೇಷಣೆ',
    newAnalysis: '← ಹೊಸ ವಿಶ್ಲೇಷಣೆ', noResultsYet: 'ಇನ್ನೂ ಫಲಿತಾಂಶ ಇಲ್ಲ',
    noResultsDesc: 'ಫಲಿತಾಂಶ ನೋಡಲು ರೋಗಲಕ್ಷಣ ವಿಶ್ಲೇಷಣೆ ಮಾಡಿ.',
    medicineSubtitle: 'ವ್ಯಕ್ತಿಗತ ಚಿಕಿತ್ಸಾ ಶಿಫಾರಸ್ಸುಗಳು',
    noRecommendations: 'ಇನ್ನೂ ಶಿಫಾರಸ್ಸುಗಳಿಲ್ಲ',
    noRecDesc: 'ಔಷಧ & ಆಹಾರ ಶಿಫಾರಸ್ಸಿಗೆ ರೋಗಲಕ್ಷಣ ವಿಶ್ಲೇಷಣೆ ಮುಗಿಸಿ.',
    profileSubtitle: 'ನಿಮ್ಮ ಆರೋಗ್ಯ ಪ್ರೊಫೈಲ್ ಮತ್ತು ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    emergencyGuide: 'ತುರ್ತು ಮಾರ್ಗದರ್ಶಿ',
    emergencySubtitle: 'ಮಹತ್ವದ ಸಂಖ್ಯೆಗಳು, ಎಚ್ಚರಿಕೆ ಸಂಕೇತಗಳು ಮತ್ತು ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ',
    emergencyDetected: 'ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಪತ್ತೆಯಾಗಿದೆ',
    emergencyCallNow: 'ದಯವಿಟ್ಟು ತಕ್ಷಣ 112 ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ. ತಡ ಮಾಡಬೇಡಿ.',
    upToQuestions: (n) => `${n} ವರೆಗೆ ಪ್ರಶ್ನೆ`,
    ofQuestions: (n, m) => `${n} / ${m}`,
    answeredLabel: (n) => `${n} ಉತ್ತರ`,
    pleaseEnterSymptoms: 'ದಯವಿಟ್ಟು ರೋಗಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಿ ಅಥವಾ ಪಟ್ಟಿಯಿಂದ ಆಯ್ಕೆ ಮಾಡಿ.',
    pleaseEnterKey: 'ದಯವಿಟ್ಟು ಮೊದಲು API Key ನಮೂದಿಸಿ.',
    pleaseDescribe: 'ದಯವಿಟ್ಟು ರೋಗಲಕ್ಷಣಗಳನ್ನು ವಿವರಿಸಿ ಅಥವಾ ಪಟ್ಟಿಯಿಂದ ಆಯ್ಕೆ ಮಾಡಿ.',
    painScale: '1 ರಿಂದ 10 ಅಳತೆಯಲ್ಲಿ ನಿಮ್ಮ ನೋವು ಎಷ್ಟು?',
    commonSymptoms: ['ಜ್ವರ','ತಲೆನೋವು','ಕೆಮ್ಮು','ಶೀತ','ಗಂಟಲು ನೋವು','ವಾಕರಿಕೆ','ವಾಂತಿ','ಭೇದಿ','ಹೊಟ್ಟೆ ನೋವು','ಆಯಾಸ','ಮೈ ನೋವು','ಕೀಲು ನೋವು','ಬೆನ್ನು ನೋವು','ಎದೆ ನೋವು','ಉಸಿರಾಟ ತೊಂದರೆ','ತಲೆ ತಿರುಗು','ಚರ್ಮ ದದ್ದು','ತುರಿಕೆ','ಹಸಿವಿಲ್ಲ','ತೂಕ ಇಳಿಕೆ','ಆಗಾಗ ಮೂತ್ರ','ಅತಿ ಬಾಯಾರಿಕೆ','ಮಸುಕು ದೃಷ್ಟಿ','ಮೂಗು ಸೋರುವಿಕೆ','ಸೀನು','ಸ್ನಾಯು ದೌರ್ಬಲ್ಯ','ಊತ','ನಿದ್ದೆ ಇಲ್ಲ','ಆತಂಕ','ಹೃದಯ ಬಡಿತ','ಸ್ನಾಯು ದುರ್ಬಲತೆ','ಖಜ್ಜಳಿ','ಮೂರ್ಚೆ','ಹೆಚ್ಚು ಜ್ವರ','ರಾತ್ರಿ ಬೆವರು','ನಡುಕು','ಹೊಟ್ಟೆ ಉಬ್ಬರ','ಆಸಿಡ್ ರಿಫ್ಲಕ್ಸ್','ಬಾಯಿಯ ಗಾಯಗಳು','ಕಿವಿ ನೋವು','ಕಣ್ಣಿನ ಕೆಂಪು','ಕುತ್ತಿಗೆ ನೋವು','ಭುಜ ನೋವು','ಮೊಣಕಾಲು ನೋವು','ಸುಣ್ಣಗಾಗುವುದು','ಚುಚ್ಚುವ ಅನುಭವ','ಕೂದಲು ಉದುರುವುದು','ಒಣ ಚರ್ಮ','ಚರ್ಮ ಹಳದಿ ಬಣ್ಣವಾಗುವುದು','ಮೂತ್ರದಲ್ಲಿ ರಕ್ತ','ಮನಸ್ಥಿತಿ ಬದಲಾವಣೆ','ಖಿನ್ನತೆ','ನೆನಪು ಕಳೆದುಕೊಳ್ಳುವುದು','ಕಂಪನಗಳು','ನುಂಗಲು ಕಷ್ಟ','ಮೂಗಿನಲ್ಲಿ ರಕ್ತಸ್ರಾವ','ಹೆಚ್ಚು ಬೆವರು','ವಾಸನೆ ಕಳೆದುಕೊಳ್ಳುವುದು','ರುಚಿ ಕಳೆದುಕೊಳ್ಳುವುದು','ಕಣ್ಣಿನ ನೋವು','ಮೈಗ್ರೇನ್','ಎದೆ ಬಿಗಿತ','ವೀಜಿಂಗ್','ಅಸಮ ಹೃದಯ ಬಡಿತ'],
    fqSystemPrompt: `ನೀವು Dr. MediSmart, ಅನುಭವಿ ವೈದ್ಯ. ರೋಗಿಯೊಂದಿಗೆ ಸಹಜ ಸಂಭಾಷಣೆಯಲ್ಲಿ ಪ್ರಶ್ನಿಸಿ. ಕೇವಲ valid JSON ನಲ್ಲಿ ಉತ್ತರಿಸಿ. ಕನ್ನಡದಲ್ಲಿ ಉತ್ತರಿಸಿ.`,
    fqUserPrompt: (symptoms, history, asked, max, typeHint) => `ರೋಗಿ ಲಕ್ಷಣಗಳು: ${symptoms}

ಹಿಂದಿನ ಪ್ರಶ್ನೆ ಮತ್ತು ಉತ್ತರ:
${history}

ಕೇಳಿದ ಪ್ರಶ್ನೆಗಳು: ${asked}/${max}
${typeHint ? `\nಮುಖ್ಯ: ${typeHint}` : ''}

ನಿಜವಾದ ವೈದ್ಯರಂತೆ ಮುಂದಿನ ಪ್ರಶ್ನೆ ರಚಿಸಿ.
ಗುರಿ: 3-4 text + 5-6 yesno ಒಟ್ಟು 10 ರಲ್ಲಿ:
- type "yesno": ಹೌದು/ಇಲ್ಲ (ಉದಾ: "ಮೊದಲು ಹೀಗಾಗಿತ್ತಾ?")
- type "text": ಮುಕ್ತ ಉತ್ತರ; ಯಾವಾಗಲೂ "options": 4-6 ಸಂಬಂಧಿತ quick-select ಸಲಹೆಗಳು ಸೇರಿಸಿ (ಉದಾ: "ನೋವು ಎಲ್ಲಿ?" + ["ತಲೆ","ಎದೆ","ಹೊಟ್ಟೆ","ಬೆನ್ನು","ಕೈಕಾಲು","ಇಡೀ ದೇಹ"])
- type "multichoice": ಆಯ್ಕೆಗಳೊಂದಿಗೆ "options": ["A","B","C"] (ಉದಾ: "ಯಾವಾಗ ಹೆಚ್ಚಾಗುತ್ತದೆ?" + ["ಬೆಳಿಗ್ಗೆ","ಮಧ್ಯಾಹ್ನ","ಸಂಜೆ","ರಾತ್ರಿ"])

ಸರಳ, ದಯಾ ಭಾಷೆ ಬಳಸಿ. ಪುನರಾವರ್ತನೆ ಮಾಡಬೇಡಿ.

${asked} >= ${max} ಆದರೆ: {"done": true}
ಇಲ್ಲವಾದರೆ: {"question": "ಪ್ರಶ್ನೆ?", "type": "yesno|text|multichoice", "options": [...]}
ಗಮನಿಸಿ: "options" "text" ಮತ್ತು "multichoice" ಎರಡಕ್ಕೂ ಅಗತ್ಯ. "yesno" ಗೆ ಮಾತ್ರ ಬಿಡಿ.`,
    analyzePromptLang: 'Kannada',
    usernamePlaceholder: 'ಬಳಕೆದಾರ ಹೆಸರು ನಮೂದಿಸಿ', passwordPlaceholder: 'ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ',
    reminders: 'ರಿಮೈಂಡರ್‌ಗಳು', medicineReminders: 'ಔಷಧ ರಿಮೈಂಡರ್‌ಗಳು',
    remindersSubtitle: 'Gmail ರಿಮೈಂಡರ್‌ಗಳು — ಸಮಯಕ್ಕೆ ನಿಜವಾದ ಇಮೇಲ್‌ಗಳು',
    enableNotifications: '🔔 ಅಧಿಸೂಚನೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ', enableNotifTitle: 'ಬ್ರೌಸರ್ ಅಧಿಸೂಚನೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ',
    enableNotifDesc: 'ಔಷಧ ಸಮಯದಲ್ಲಿ ಬ್ರೌಸರ್ ಎಚ್ಚರಿಕೆ ನೀಡಲು ಅನುಮತಿ ನೀಡಿ.',
    addReminderTitle: 'ಔಷಧ ರಿಮೈಂಡರ್ ಸೇರಿಸಿ', activeRemindersTitle: 'ಸಕ್ರಿಯ ರಿಮೈಂಡರ್‌ಗಳು',
    patientName: 'ರೋಗಿ ಹೆಸರು', phoneNumber: 'ಫೋನ್ ಸಂಖ್ಯೆ (ದೇಶ ಕೋಡ್‌ನೊಂದಿಗೆ)',
    medicineName: 'ಔಷಧದ ಹೆಸರು', dosageFreq: 'ಡೋಸ್ & ಆವೃತ್ತಿ',
    reminderTime: 'ರಿಮೈಂಡರ್ ಸಮಯ', startDate: 'ಪ್ರಾರಂಭ ದಿನಾಂಕ', endDate: 'ಅಂತ್ಯ ದಿನಾಂಕ',
    customMessage: 'ಕಸ್ಟಮ್ ಸಂದೇಶ (ಐಚ್ಛಿಕ)',
    scheduleReminder: '🔔 ರಿಮೈಂಡರ್ ಶೆಡ್ಯೂಲ್ ಮಾಡಿ', testNotification: '🔔 ಈಗ ಪರೀಕ್ಷಿಸಿ',
    noRemindersYet: 'ಇನ್ನೂ ರಿಮೈಂಡರ್‌ಗಳಿಲ್ಲ', noRemindersDesc: 'ಮೇಲೆ ಔಷಧ ರಿಮೈಂಡರ್ ಸೇರಿಸಿ.',
    active: '🟢 ಸಕ್ರಿಯ', paused: '⭕ ವಿರಾಮ', pause: 'ವಿರಾಮ', resume: 'ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ', delete: 'ಅಳಿಸಿ',
    fillRequired: '⚠️ ಫೋನ್, ಔಷಧ ಮತ್ತು ಸಮಯ ತುಂಬಿಸಿ.',
    reminderScheduled: '✅ ರಿಮೈಂಡರ್ ನಿಗದಿಪಡಿಸಲಾಗಿದೆ',
    daily: 'ಪ್ರತಿದಿನ',
    autoFillTitle: 'ಕೊನೆಯ ರೋಗ ನಿರ್ಧಾರದಿಂದ ತುಂಬಿಸಿ', autoFillDesc: 'ನಿಮ್ಮ ಕೊನೆಯ ನಿರ್ಧಾರದಲ್ಲಿ ಔಷಧಗಳಿವೆ:',
    remindersWorksOffline: 'ಔಷಧ ರಿಮೈಂಡರ್‌ಗಳು — ಇಂಟರ್ನೆಟ್ ಇಲ್ಲದೆ ಕೆಲಸ ಮಾಡುತ್ತವೆ!',
    remindersDesc: 'ರಿಮೈಂಡರ್‌ಗಳು ನಿಗದಿತ ಸಮಯದಲ್ಲಿ ಬ್ರೌಸರ್ ಅಧಿಸೂಚನೆಗಳಾಗಿ ಬರುತ್ತವೆ.',
    downloadPDF: '📄 PDF ವರದಿ ಡೌನ್‌ಲೋಡ್',
    emergencyHeroTitle: '🚨 ವೈದ್ಯಕೀಯ ತುರ್ತುಸ್ಥಿತಿ?', emergencyHeroDesc: 'ತಕ್ಷಣ ತುರ್ತು ಸೇವೆಗಳನ್ನು ಕರೆಯಿರಿ.',
    criticalWarnings: 'ನಿರ್ಣಾಯಕ ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆಗಳು — ತಕ್ಷಣ 112 ಕರೆ ಮಾಡಿ',
    firstAidTitle: 'ಸಾಮಾನ್ಯ ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ', emergencyRefInfo: 'ಈ ಮಾರ್ಗದರ್ಶಿ ಕೇವಲ ಉಲ್ಲೇಖಕ್ಕಾಗಿ.',
    tapToAnswer: 'ಉತ್ತರಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ', selectOption: 'ಅತ್ಯುತ್ತಮ ಆಯ್ಕೆ ಆರಿಸಿ',
    orTypeBelow: 'ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ', typeYourAnswer: 'ನಿಮ್ಮ ಉತ್ತರ ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ…',
    submitAnswer: 'ಸಲ್ಲಿಸಿ',
    cbDay: ['1 ದಿನ', '2–3 ದಿನಗಳು', '4–7 ದಿನಗಳು', '1–2 ವಾರಗಳು', '2 ವಾರಗಳಿಗಿಂತ ಹೆಚ್ಚು'],
    cbLocation: ['ತಲೆ / ಮುಖ', 'ಎದೆ / ಗಂಟಲು', 'ಹೊಟ್ಟೆ / ಉದರ', 'ಬೆನ್ನು', 'ಕಾಲುಗಳು / ಕೈಗಳು', 'ಇಡೀ ದೇಹ'],
    cbPain: ['ಮಂದ ನೋವು', 'ತೀಕ್ಷ್ಣ ನೋವು', 'ಉರಿ', 'ಭಾರ/ಒತ್ತಡ', 'ಮಿಡಿಯುವ ನೋವು', 'ಮರಗಟ್ಟುವಿಕೆ'],
    cbTrigger: ['ವಿಶ್ರಾಂತಿಯಿಂದ ಉತ್ತಮ', 'ಊಟದಿಂದ ಹೆಚ್ಚು', 'ಒತ್ತಡದಿಂದ ಹೆಚ್ಚು', 'ಶೀತ/ಶಾಖದಿಂದ ಹೆಚ್ಚು', 'ಬೆಳಿಗ್ಗೆ ಹೆಚ್ಚು', 'ರಾತ್ರಿ ಹೆಚ್ಚು'],
    cbFrequency: ['ನಿರಂತರ', 'ಕೆಲ ಗಂಟೆಗಳಿಗೊಮ್ಮೆ', 'ದಿನಕ್ಕೊಮ್ಮೆ-ಎರಡು', 'ಕೆಲವೊಮ್ಮೆ ಮಾತ್ರ'],
    cbMed: ['ಪ್ಯಾರಸಿಟಮಾಲ್', 'ಆಂಟಾಸಿಡ್', 'ಪ್ರತಿಜೀವಕಗಳು', 'ಮನೆ ಪರಿಹಾರಗಳು', 'ಔಷಧ ತೆಗೆದಿಲ್ಲ'],
    cbGeneral: ['ಸೌಮ್ಯ', 'ಮಧ್ಯಮ', 'ತೀವ್ರ', 'ಉತ್ತಮವಾಗುತ್ತಿದೆ', 'ಹದಗೆಡುತ್ತಿದೆ', 'ಬದಲಾವಣೆ ಇಲ್ಲ'],
    cbRash: ['ಕೆಂಪು / ಊತ', 'ಉಬ್ಬಿದ ದದ್ದು', 'ಚಪ್ಪಟೆ / ಬಣ್ಣ ಬದಲಾದ ಕಲೆ', 'ಗುಳ್ಳೆ / ದ್ರವ ತುಂಬಿದ', 'ಪೊರೆ / ಉದುರುವಿಕೆ', 'ತುರಿಕೆ / ಉರಿ', 'ಹರಡುತ್ತಿದೆ', 'ಒಂದು ಜಾಗದಲ್ಲೇ ಇದೆ'],
    scaleHint: '1 = ತುಂಬ ಸೌಮ್ಯ  ·  10 = ತಡೆದುಕೊಳ್ಳಲಾಗದ',
    profileBtn: 'ಪ್ರೊಫೈಲ್', logoutBtn: 'ಲಾಗ್‌ಔಟ್',
    emergencyWarnings: [
      { icon: '💔', title: 'ಹೃದಯಾಘಾತ', desc: 'ಎದೆ ನೋವು ಅಥವಾ ಒತ್ತಡ, ತೋಳು/ದವಡೆಗೆ ನೋವು ಹರಡುವಿಕೆ, ಬೆವರು, ವಾಕರಿಕೆ, ಉಸಿರಾಟ ತೊಂದರೆ' },
      { icon: '🧠', title: 'ಪಾರ್ಶ್ವವಾಯು (FAST)', desc: 'ಮುಖ ಸೊಟ್ಟಗಾಗುವಿಕೆ, ತೋಳು ದೌರ್ಬಲ್ಯ, ಮಾತಿನಲ್ಲಿ ತೊಂದರೆ, ಕೂಡಲೇ ಕರೆಯಿರಿ' },
      { icon: '😮‍💨', title: 'ತೀವ್ರ ಉಸಿರಾಟ ತೊಂದರೆ', desc: 'ಪೂರ್ಣ ವಾಕ್ಯ ಹೇಳಲಾಗದಿರುವಿಕೆ, ತುಟಿ ನೀಲಿಯಾಗುವಿಕೆ, ಉಸಿರು ಕಟ್ಟುವಿಕೆ' },
      { icon: '🤕', title: 'ತಲೆ ಗಾಯ', desc: 'ಪ್ರಜ್ಞೆ ಕಳೆದುಕೊಳ್ಳುವಿಕೆ, ತಲೆ ಗಾಯದ ನಂತರ ವಾಂತಿ, ಅಸಮ ಕಣ್ಣಿನ ಪ್ರತಿಕ್ರಿಯೆ' },
      { icon: '🩸', title: 'ತೀವ್ರ ರಕ್ತಸ್ರಾವ', desc: '10 ನಿಮಿಷ ಒತ್ತಿದರೂ ನಿಲ್ಲದ ರಕ್ತಸ್ರಾವ, ಆಳವಾದ ಗಾಯಗಳು' },
      { icon: '🤧', title: 'ತೀವ್ರ ಅಲರ್ಜಿ', desc: 'ಗಂಟಲು ಊತ, ಉಸಿರಾಟ ತೊಂದರೆ, ಆಹಾರ/ಔಷಧ/ಕಡಿತದ ನಂತರ ದದ್ದು + ತಲೆ ಸುತ್ತು' },
      { icon: '🔥', title: 'ಹೆಚ್ಚಿನ ಜ್ವರ + ಕತ್ತು ಗಡಸು', desc: '104°F ಮೇಲೆ ಜ್ವರ, ಕತ್ತು ಗಡಸು, ಬೆಳಕಿಗೆ ಸೂಕ್ಷ್ಮತೆ — ಮೆನಿಂಜೈಟಿಸ್ ಆಗಿರಬಹುದು' },
      { icon: '⚡', title: 'ಮೂರ್ಛೆ ರೋಗ', desc: 'ಮೊದಲ ಬಾರಿ ಮೂರ್ಛೆ, 5 ನಿಮಿಷಕ್ಕೂ ಹೆಚ್ಚು, ಅಥವಾ ಪ್ರಜ್ಞೆ ತಿರುಗದಿರುವಿಕೆ' },
    ],
    emergencyFirstAid: [
      { num: '1', strong: 'ಶಾಂತವಾಗಿರಿ ಮತ್ತು ಮೌಲ್ಯಮಾಪನ ಮಾಡಿ', text: 'ಸ್ಥಳ ಸುರಕ್ಷಿತವಾಗಿದೆಯೇ ಎಂದು ನೋಡಿ. ವ್ಯಕ್ತಿ ಎಚ್ಚರವಾಗಿ, ಉಸಿರಾಡುತ್ತಿದ್ದಾರೆಯೇ?' },
      { num: '2', strong: 'ಸಹಾಯಕ್ಕೆ ಕರೆಯಿರಿ', text: 'ತಕ್ಷಣ 112 ಅಥವಾ 108 ಕ್ಕೆ ಕರೆ ಮಾಡಿ. ಸ್ಥಳ, ಪೀಡಿತರ ಸಂಖ್ಯೆ, ತುರ್ತು ಸ್ವರೂಪ ತಿಳಿಸಿ.' },
      { num: '3', strong: 'ಅಗತ್ಯವಿಲ್ಲದಿದ್ದರೆ ಅಲ್ಲಾಡಿಸಬೇಡಿ', text: 'ಬೆನ್ನುಹುರಿ/ಕತ್ತು ಗಾಯ ಅನುಮಾನಿಸಿದರೆ ಅಲ್ಲಾಡಿಸಬೇಡಿ. ಶಾಂತವಾಗಿ, ಬೆಚ್ಚಗೆ ಇರಿಸಿ.' },
      { num: '4', strong: 'ರಕ್ತಸ್ರಾವ ನಿಯಂತ್ರಿಸಿ', text: 'ಶುಭ್ರ ಬಟ್ಟೆಯಿಂದ ಗಟ್ಟಿಯಾಗಿ ಒತ್ತಿ. ಬಟ್ಟೆ ತೆಗೆಯಬೇಡಿ — ಮೇಲೆ ಇನ್ನೊಂದು ಹಾಕಿ.' },
      { num: '5', strong: 'ಉಸಿರಾಡದಿದ್ದರೆ CPR ಮಾಡಿ', text: '30 ಎದೆ ಒತ್ತಡ, ನಂತರ 2 ಉಸಿರು. ಸಹಾಯ ಬರುವವರೆಗೆ ಮುಂದುವರಿಸಿ.' },
      { num: '6', strong: 'ಚೇತರಿಕೆ ಸ್ಥಾನ', text: 'ಉಸಿರಾಡುತ್ತಿದ್ದರೂ ಪ್ರಜ್ಞೆ ಇಲ್ಲದಿದ್ದರೆ — ವಾಂತಿ ಅಡ್ಡಿಯಾಗದಂತೆ ಪಕ್ಕಕ್ಕೆ ತಿರುಗಿಸಿ.' },
    ],
    emergencyNumbers: [
      { num: '112', label: 'ರಾಷ್ಟ್ರೀಯ ತುರ್ತು (ಎಲ್ಲಾ)' }, { num: '108', label: 'ಉಚಿತ ಆಂಬುಲೆನ್ಸ್' },
      { num: '102', label: 'ಮಹಿಳೆ & ಮಕ್ಕಳ ಆಂಬುಲೆನ್ಸ್' }, { num: '100', label: 'ಪೊಲೀಸ್' },
      { num: '101', label: 'ಅಗ್ನಿಶಾಮಕ' }, { num: '104', label: 'ವೈದ್ಯಕೀಯ ಸಹಾಯ' },
      { num: '1056', label: 'ಆರೋಗ್ಯ ಸಹಾಯ' }, { num: '1800-111-565', label: 'ವಿಷ ನಿಯಂತ್ರಣ (AIIMS)' },
      { num: '181', label: 'ಮಹಿಳಾ ಸಹಾಯ' }, { num: '1098', label: 'ಮಕ್ಕಳ ಸಹಾಯ' },
      { num: '14410', label: 'ಮಾನಸಿಕ ಆರೋಗ್ಯ' }, { num: '91529-87821', label: 'iCall' },
      { num: '1800-11-2356', label: 'ರಕ್ತ ಬ್ಯಾಂಕ್' }, { num: '1097', label: 'HIV/AIDS ಸಹಾಯ' },
      { num: '1800-110-066', label: 'ಹಿರಿಯ ನಾಗರಿಕ ಸಹಾಯ' },
    ],
    saveChanges: 'ಬದಲಾವಣೆಗಳನ್ನು ಉಳಿಸಿ', profileSaved: '✓ ಪ್ರೊಫೈಲ್ ಉಳಿಸಲಾಗಿದೆ.',
    knownAllergiesLabel: 'ತಿಳಿದ ಅಲರ್ಜಿಗಳು', currentMedicationsLabel: 'ಪ್ರಸ್ತುತ ಔಷಧಗಳು', medicalHistoryLabel: 'ವೈದ್ಯಕೀಯ ಇತಿಹಾಸ',
    ageLabel: 'ವಯಸ್ಸು', weightLabel: 'ತೂಕ', bloodGroupLabel: 'ರಕ್ತದ ಗುಂಪು', genderLabel: 'ಲಿಂಗ',
    healthOverview: 'ಆರೋಗ್ಯ ಅವಲೋಕನ', medicalBackground: 'ವೈದ್ಯಕೀಯ ಹಿನ್ನೆಲೆ', lastAnalysisTitle: 'ಕೊನೆಯ ವಿಶ್ಲೇಷಣೆ',
    viewFullResults: 'ಪೂರ್ಣ ಫಲಿತಾಂಶ ನೋಡಿ →',
    diagnosisLabel: 'ರೋಗ ನಿರ್ಧಾರ', confidenceLabel: 'ವಿಶ್ವಾಸ', severityLabel: 'ತೀವ್ರತೆ', dateLabel: 'ದಿನಾಂಕ',
    recommendedFoods: '✅ ಶಿಫಾರಸು ಮಾಡಿದ ಆಹಾರಗಳು', foodsToAvoid: '❌ ತಪ್ಪಿಸಬೇಕಾದ ಆಹಾರಗಳು',
    recommendedFoodsLabel: 'ಶಿಫಾರಸು ಮಾಡಿದ ಆಹಾರಗಳು', foodsToAvoidLabel: 'ತಪ್ಪಿಸಬೇಕಾದ ಆಹಾರಗಳು',
    precautionsTitle: 'ಎಚ್ಚರಿಕೆಗಳು', dietTitle: 'ಆಹಾರ ಶಿಫಾರಸುಗಳು', medicinesTitle: 'ಶಿಫಾರಸು ಮಾಡಿದ ಔಷಧಗಳು',
    aiDisclaimer: 'ಔಷಧ ಶಿಫಾರಸುಗಳು AI ಮೂಲಕ ರಚಿತವಾಗಿವೆ. ಯಾವುದೇ ಔಷಧ ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    topDiagnosis: 'ಮುಖ್ಯ ರೋಗ ನಿರ್ಧಾರ', allDiseases: 'ಎಲ್ಲಾ ಸಂಭಾವ್ಯ ಸ್ಥಿತಿಗಳು', clinicalReasoning: 'ವೈದ್ಯಕೀಯ ತಾರ್ಕಿಕತೆ',
    patientPortalEyebrow: 'ರೋಗಿ ಪೋರ್ಟಲ್', memberSince: 'ಸದಸ್ಯರಾದ ದಿನದಿಂದ', recoveryTime: 'ಚೇತರಿಕೆ ಸಮಯ', moreAnswers: 'ಇನ್ನಷ್ಟು',
    analyzingSymptoms: 'ರೋಗಲಕ್ಷಣಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ',
    analyzingDesc: 'AI ನಿಮ್ಮ ಆರೋಗ್ಯ ಡೇಟಾವನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುತ್ತಿದೆ…',
    remindersInfoAlert: 'Gmail ರಿಮೈಂಡರ್‌ಗಳು ಪ್ರತಿದಿನ ನಿಗದಿತ ಸಮಯದಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಕಳುಹಿಸಲ್ಪಡುತ್ತವೆ. EmailJS ಸಂಪರ್ಕಿಸಿ (ಹಂತ 1) ಮತ್ತು ಈ ಟ್ಯಾಬ್ ತೆರೆದಿಡಿ.',
    regFirstNamePlaceholder: 'ಮೊದಲ ಹೆಸರು', regLastNamePlaceholder: 'ಕೊನೆ ಹೆಸರು',
    regUsernamePlaceholder: 'ಬಳಕೆದಾರ ಹೆಸರು ಆಯ್ಕೆ', regPasswordPlaceholder: 'ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳು',
  },
  bn: {
    patientPortal: 'রোগী পোর্টাল', welcomeBack: 'ফিরে স্বাগত',
    signIn: 'সাইন ইন', register: 'নিবন্ধন', username: 'ব্যবহারকারীর নাম', password: 'পাসওয়ার্ড',
    signInBtn: 'সাইন ইন করুন →', noAccount: 'অ্যাকাউন্ট নেই?', createOne: 'তৈরি করুন',
    firstName: 'প্রথম নাম', lastName: 'শেষ নাম', age: 'বয়স', gender: 'লিঙ্গ',
    select: 'নির্বাচন করুন', male: 'পুরুষ', female: 'মহিলা', other: 'অন্যান্য',
    weightKg: 'ওজন (কিলো)', bloodGroup: 'রক্তের গ্রুপ',
    createAccount: 'অ্যাকাউন্ট তৈরি করুন →', haveAccount: 'ইতিমধ্যে অ্যাকাউন্ট আছে?',
    navigation: 'নেভিগেশন', analyzeSymptoms: 'লক্ষণ বিশ্লেষণ',
    diagnosisResults: 'রোগ নির্ণয়ের ফলাফল', medicineDiet: 'ওষুধ ও খাবার',
    myProfile: 'আমার প্রোফাইল', emergency: 'জরুরি অবস্থা', language: 'ভাষা',
    analyzeSubtitle: 'AI-ভিত্তিক রোগ নির্ণয়ের জন্য আপনার লক্ষণ বর্ণনা করুন',
    apiKeyRequired: 'AI API Key প্রয়োজন',
    apiKeyDesc: 'AI রোগ নির্ণয়ের জন্য API Key লিখুন।',
    saveKey: 'Key সংরক্ষণ করুন', aiKeyActive: 'AI Key সক্রিয়', change: 'পরিবর্তন করুন',
    patientVitals: 'রোগীর গুরুত্বপূর্ণ তথ্য', weight: 'ওজন', years: 'বছর',
    bloodPressure: 'রক্তচাপ', temperature: 'তাপমাত্রা', heartRate: 'হৃদস্পন্দন', type: 'ধরন',
    symptoms: 'লক্ষণ', describeSymptoms: 'আপনার ভাষায় বর্ণনা করুন (ঐচ্ছিক)',
    symptomPlaceholder: 'যেমন: ২ দিন ধরে মাথাব্যথা, হালকা জ্বর...',
    quickSelect: 'সাধারণ লক্ষণ নির্বাচন করুন', medicalBackground: 'চিকিৎসা পটভূমি',
    knownAllergies: 'পরিচিত অ্যালার্জি', allergyPlaceholder: 'যেমন: পেনিসিলিন...',
    currentMedications: 'বর্তমান ওষুধ', medicationPlaceholder: 'যেমন: মেটফর্মিন...',
    medicalHistory: 'চিকিৎসা ইতিহাস', historyPlaceholder: 'যেমন: ২০১৮ থেকে ডায়াবেটিস...',
    quickFollowup: 'অতিরিক্ত প্রশ্ন', skipAnalyze: 'এড়িয়ে বিশ্লেষণ করুন →',
    thinkingNext: 'পরবর্তী প্রশ্ন ভাবছি…',
    allDone: 'সব শেষ!', answersHelp: 'আপনার উত্তর রোগ নির্ণয়ের নির্ভুলতা বাড়াবে।',
    runAIAnalysis: '⚡ AI বিশ্লেষণ করুন',
    disclaimer: 'শুধুমাত্র শিক্ষামূলক উদ্দেশ্যে। পেশাদার চিকিৎসা পরামর্শের বিকল্প নয়।',
    resultsSubtitle: 'আপনার লক্ষণগুলির AI বিশ্লেষণ',
    newAnalysis: '← নতুন বিশ্লেষণ', noResultsYet: 'এখনো ফলাফল নেই',
    noResultsDesc: 'ফলাফল দেখতে লক্ষণ বিশ্লেষণ চালান।',
    medicineSubtitle: 'ব্যক্তিগত চিকিৎসা সুপারিশ',
    noRecommendations: 'এখনো সুপারিশ নেই',
    noRecDesc: 'ওষুধ ও খাবার সুপারিশের জন্য লক্ষণ বিশ্লেষণ সম্পন্ন করুন।',
    profileSubtitle: 'আপনার স্বাস্থ্য প্রোফাইল ও সেটিংস',
    emergencyGuide: 'জরুরি গাইড',
    emergencySubtitle: 'গুরুত্বপূর্ণ নম্বর, সতর্কতা চিহ্ন এবং প্রাথমিক চিকিৎসা',
    emergencyDetected: 'জরুরি পরিস্থিতি সনাক্ত হয়েছে',
    emergencyCallNow: 'অবিলম্বে ১১২ নম্বরে ফোন করুন বা নিকটস্থ হাসপাতালে যান। দেরি করবেন না।',
    upToQuestions: (n) => `${n}টি পর্যন্ত প্রশ্ন`,
    ofQuestions: (n, m) => `${n} / ${m}`,
    answeredLabel: (n) => `${n}টি উত্তর`,
    pleaseEnterSymptoms: 'দয়া করে লক্ষণ বর্ণনা করুন বা তালিকা থেকে নির্বাচন করুন।',
    pleaseEnterKey: 'দয়া করে আগে API Key লিখুন।',
    pleaseDescribe: 'দয়া করে লক্ষণ বর্ণনা করুন বা তালিকা থেকে নির্বাচন করুন।',
    painScale: '১ থেকে ১০ স্কেলে আপনার ব্যথা কতটা?',
    commonSymptoms: ['জ্বর','মাথাব্যথা','কাশি','সর্দি','গলাব্যথা','বমি বমি ভাব','বমি','ডায়রিয়া','পেট ব্যথা','ক্লান্তি','শরীর ব্যথা','গাঁটে ব্যথা','পিঠে ব্যথা','বুকে ব্যথা','শ্বাসকষ্ট','মাথা ঘোরা','ত্বকে র‍্যাশ','চুলকানি','খিদে নেই','ওজন কমা','ঘন ঘন প্রস্রাব','অতিরিক্ত তৃষ্ণা','ঝাপসা দৃষ্টি','নাক দিয়ে পানি','হাঁচি','পেশি দুর্বলতা','ফুলে যাওয়া','ঘুম না হওয়া','উদ্বেগ','বুক ধড়ফড়ানি','পেশী দুর্বলতা','চুলকানি','অজ্ঞান হওয়া','উচ্চ জ্বর','রাতের ঘাম','কাঁপুনি','পেট ফাঁপা','অ্যাসিড রিফ্লাক্স','মুখের ঘা','কানের ব্যথা','চোখ লাল হওয়া','ঘাড়ের ব্যথা','কাঁধের ব্যথা','হাঁটুর ব্যথা','অবশ ভাব','ঝিনঝিন অনুভূতি','চুল পড়া','শুষ্ক ত্বক','ত্বক হলুদ হয়ে যাওয়া','প্রস্রাবে রক্ত','মেজাজের পরিবর্তন','বিষণ্নতা','স্মৃতিশক্তি হ্রাস','কাঁপুনি','গিলতে অসুবিধা','নাক দিয়ে রক্ত পড়া','অতিরিক্ত ঘাম','গন্ধ হারানো','স্বাদ হারানো','চোখের ব্যথা','মাইগ্রেন','বুকে চাপ','শ্বাসকষ্টের শব্দ','অনিয়মিত হৃদস্পন্দন'],
    fqSystemPrompt: `আপনি Dr. MediSmart, একজন অভিজ্ঞ ও সহানুভূতিশীল চিকিৎসক। রোগীর সাথে স্বাভাবিক কথোপকথনে প্রশ্ন করুন। শুধুমাত্র valid JSON-এ উত্তর দিন। বাংলায় উত্তর দিন।`,
    fqUserPrompt: (symptoms, history, asked, max, typeHint) => `রোগীর লক্ষণ: ${symptoms}

আগের প্রশ্ন ও উত্তর:
${history}

জিজ্ঞেস করা প্রশ্ন: ${asked}/${max}
${typeHint ? `\nগুরুত্বপূর্ণ: ${typeHint}` : ''}

একজন সত্যিকার ডাক্তারের মতো পরবর্তী follow-up প্রশ্ন তৈরি করুন।
লক্ষ্য: ৩-৪ text + ৫-৬ yesno প্রশ্ন মোট ১০টিতে:
- type "yesno": হ্যাঁ/না (যেমন: "আগে কি এরকম হয়েছে?")
- type "text": মুক্ত উত্তর; সবসময় "options": ৪-৬টি প্রাসঙ্গিক quick-select পরামর্শ যোগ করুন (যেমন: "ব্যথা কোথায়?" + ["মাথা","বুক","পেট","পিঠ","হাত-পা","সারা শরীর"])
- type "multichoice": বিকল্পসহ "options": ["A","B","C"] (যেমন: "কখন বেশি হয়?" + ["সকাল","দুপুর","বিকেল","রাত"])

সহজ, সদয় ভাষা ব্যবহার করুন। একই প্রশ্ন পুনরায় করবেন না।

${asked} >= ${max} হলে: {"done": true}
অন্যথায়: {"question": "প্রশ্ন?", "type": "yesno|text|multichoice", "options": [...]}
নোট: "options" "text" এবং "multichoice" উভয়ের জন্য প্রয়োজন। শুধু "yesno" এর জন্য বাদ দিন।`,
    analyzePromptLang: 'Bengali',
    usernamePlaceholder: 'ব্যবহারকারীর নাম লিখুন', passwordPlaceholder: 'পাসওয়ার্ড লিখুন',
    reminders: 'রিমাইন্ডার', medicineReminders: 'ওষুধ রিমাইন্ডার',
    remindersSubtitle: 'Gmail রিমাইন্ডার — সময়মতো রোগীর ইনবক্সে ইমেইল',
    enableNotifications: '🔔 নোটিফিকেশন চালু করুন', enableNotifTitle: 'ব্রাউজার নোটিফিকেশন চালু করুন',
    enableNotifDesc: 'ওষুধের সময়ে ব্রাউজার সতর্ক করতে অনুমতি দিন।',
    addReminderTitle: 'ওষুধ রিমাইন্ডার যোগ করুন', activeRemindersTitle: 'সক্রিয় রিমাইন্ডার',
    patientName: 'রোগীর নাম', phoneNumber: 'ফোন নম্বর (দেশ কোড সহ)',
    medicineName: 'ওষুধের নাম', dosageFreq: 'ডোজ ও পরিমাণ',
    reminderTime: 'রিমাইন্ডারের সময়', startDate: 'শুরুর তারিখ', endDate: 'শেষের তারিখ',
    customMessage: 'কাস্টম বার্তা (ঐচ্ছিক)',
    scheduleReminder: '🔔 রিমাইন্ডার সেট করুন', testNotification: '🔔 এখনই পরীক্ষা করুন',
    noRemindersYet: 'এখনো কোনো রিমাইন্ডার নেই', noRemindersDesc: 'উপরে ওষুধ রিমাইন্ডার যোগ করুন।',
    active: '🟢 সক্রিয়', paused: '⭕ বিরতি', pause: 'বিরতি দিন', resume: 'আবার শুরু করুন', delete: 'মুছুন',
    fillRequired: '⚠️ ফোন, ওষুধ এবং সময় পূরণ করুন।',
    reminderScheduled: '✅ রিমাইন্ডার সেট হয়েছে',
    daily: 'প্রতিদিন',
    autoFillTitle: 'শেষ রোগ নির্ণয় থেকে পূরণ করুন', autoFillDesc: 'আপনার শেষ রোগ নির্ণয়ে ওষুধ আছে:',
    remindersWorksOffline: 'ওষুধ রিমাইন্ডার — ইন্টারনেট ছাড়াও কাজ করে!',
    remindersDesc: 'রিমাইন্ডার নির্ধারিত সময়ে ব্রাউজার নোটিফিকেশন হিসেবে আসবে।',
    downloadPDF: '📄 PDF রিপোর্ট ডাউনলোড',
    emergencyHeroTitle: '🚨 চিকিৎসা জরুরি অবস্থা?', emergencyHeroDesc: 'তাৎক্ষণিকভাবে জরুরি সেবায় কল করুন।',
    criticalWarnings: 'গুরুতর সতর্কতা চিহ্ন — অবিলম্বে 112 কল করুন',
    firstAidTitle: 'সাধারণ প্রাথমিক চিকিৎসা', emergencyRefInfo: 'এই গাইড শুধুমাত্র রেফারেন্সের জন্য।',
    tapToAnswer: 'উত্তর দিতে ট্যাপ করুন', selectOption: 'সেরা বিকল্পটি নির্বাচন করুন',
    orTypeBelow: 'অথবা নিচে টাইপ করুন', typeYourAnswer: 'এখানে আপনার উত্তর টাইপ করুন…',
    submitAnswer: 'জমা দিন',
    cbDay: ['১ দিন', '২–৩ দিন', '৪–৭ দিন', '১–২ সপ্তাহ', '২ সপ্তাহের বেশি'],
    cbLocation: ['মাথা / মুখ', 'বুক / গলা', 'পেট / উদর', 'পিঠ', 'পা / হাত', 'সারা শরীর'],
    cbPain: ['মন্থর ব্যথা', 'তীব্র ব্যথা', 'জ্বালাপোড়া', 'চাপ/ভারী', 'স্পন্দিত ব্যথা', 'অসাড়তা'],
    cbTrigger: ['বিশ্রামে ভালো', 'খাবারে খারাপ', 'মানসিক চাপে খারাপ', 'ঠান্ডা/গরমে খারাপ', 'সকালে সবচেয়ে খারাপ', 'রাতে সবচেয়ে খারাপ'],
    cbFrequency: ['সব সময়', 'কয়েক ঘণ্টায় একবার', 'দিনে এক-দুইবার', 'মাঝে মাঝে'],
    cbMed: ['প্যারাসিটামল', 'অ্যান্টাসিড', 'অ্যান্টিবায়োটিক', 'ঘরোয়া প্রতিকার', 'কোনো ওষুধ নেই'],
    cbGeneral: ['হালকা', 'মাঝারি', 'গুরুতর', 'ভালো হচ্ছে', 'খারাপ হচ্ছে', 'কোনো পরিবর্তন নেই'],
    cbRash: ['লাল / ফোলা', 'উঁচু দানা / ফুসকুড়ি', 'চ্যাপ্টা / রং বদলানো দাগ', 'ফোসকা / তরল ভরা', 'খোসা ওঠা / আঁশ', 'চুলকানি / জ্বালাপোড়া', 'ছড়িয়ে পড়ছে', 'একটি জায়গায় সীমাবদ্ধ'],
    scaleHint: '১ = খুব হালকা  ·  ১০ = অসহনীয়',
    profileBtn: 'প্রোফাইল', logoutBtn: 'লগআউট',
    emergencyWarnings: [
      { icon: '💔', title: 'হার্ট অ্যাটাক', desc: 'বুকে ব্যথা বা চাপ, বাহু/চোয়ালে ব্যথা ছড়ানো, ঘাম, বমি বমি ভাব, শ্বাসকষ্ট' },
      { icon: '🧠', title: 'স্ট্রোক (FAST)', desc: 'মুখ ঝুলে পড়া, বাহু দুর্বলতা, কথা বলতে সমস্যা, মিনিটের মধ্যে কল করুন' },
      { icon: '😮‍💨', title: 'তীব্র শ্বাসকষ্ট', desc: 'পুরো বাক্য বলতে না পারা, ঠোঁট নীল হওয়া, গলা বন্ধ হওয়া, তীব্র অ্যাজমা আক্রমণ' },
      { icon: '🤕', title: 'মাথায় আঘাত', desc: 'জ্ঞান হারানো, মাথায় আঘাতের পর বমি, অসম পুতুল' },
      { icon: '🩸', title: 'তীব্র রক্তক্ষরণ', desc: '১০ মিনিট চাপ দেওয়ার পরও না থামা রক্তপাত, গভীর বা বড় ক্ষত' },
      { icon: '🤧', title: 'তীব্র অ্যালার্জি', desc: 'গলা ফুলে যাওয়া, শ্বাসকষ্ট, খাবার/ওষুধ/কামড়ের পর ফুসকুড়ি + মাথা ঘোরা' },
      { icon: '🔥', title: 'উচ্চ জ্বর + ঘাড় শক্ত', desc: '১০৪°F এর বেশি জ্বর, ঘাড় শক্ত হওয়া, আলোর প্রতি সংবেদনশীলতা — মেনিনজাইটিস হতে পারে' },
      { icon: '⚡', title: 'খিঁচুনি', desc: 'প্রথমবার খিঁচুনি, ৫ মিনিটের বেশি স্থায়ী, বা জ্ঞান না ফেরা' },
    ],
    emergencyFirstAid: [
      { num: '১', strong: 'শান্ত থাকুন ও মূল্যায়ন করুন', text: 'জায়গাটা নিরাপদ কিনা দেখুন। ব্যক্তি সচেতন ও শ্বাস নিচ্ছেন কিনা পরীক্ষা করুন।' },
      { num: '২', strong: 'সাহায্যের জন্য কল করুন', text: 'সঙ্গে সঙ্গে ১১২ বা ১০৮ কল করুন। স্থান, আক্রান্তের সংখ্যা ও জরুরি অবস্থার ধরন জানান।' },
      { num: '৩', strong: 'প্রয়োজন না হলে নাড়াবেন না', text: 'মেরুদণ্ড/ঘাড়ে আঘাতের সন্দেহ থাকলে নাড়াবেন না। শান্ত ও উষ্ণ রাখুন।' },
      { num: '৪', strong: 'রক্তপাত নিয়ন্ত্রণ করুন', text: 'পরিষ্কার কাপড়ে শক্তভাবে চাপ দিন। কাপড় সরাবেন না — উপরে আরও দিন।' },
      { num: '৫', strong: 'শ্বাস না থাকলে CPR করুন', text: '৩০ বুক চাপ, তারপর ২ শ্বাস। সাহায্য না আসা পর্যন্ত চালিয়ে যান।' },
      { num: '৬', strong: 'রিকভারি পজিশন', text: 'শ্বাস নিচ্ছেন কিন্তু অচেতন — বমি থেকে রক্ষার জন্য পাশ ফিরিয়ে শোয়ান।' },
    ],
    emergencyNumbers: [
      { num: '112', label: 'জাতীয় জরুরি (সব)' }, { num: '108', label: 'বিনামূল্যে অ্যাম্বুলেন্স' },
      { num: '102', label: 'মহিলা ও শিশু অ্যাম্বুলেন্স' }, { num: '100', label: 'পুলিশ' },
      { num: '101', label: 'দমকল' }, { num: '104', label: 'চিকিৎসা সহায়তা' },
      { num: '1056', label: 'স্বাস্থ্য সহায়তা' }, { num: '1800-111-565', label: 'বিষ নিয়ন্ত্রণ (AIIMS)' },
      { num: '181', label: 'মহিলা সহায়তা' }, { num: '1098', label: 'শিশু সহায়তা' },
      { num: '14410', label: 'মানসিক স্বাস্থ্য' }, { num: '91529-87821', label: 'iCall' },
      { num: '1800-11-2356', label: 'রক্ত ব্যাংক' }, { num: '1097', label: 'HIV/AIDS সহায়তা' },
      { num: '1800-110-066', label: 'প্রবীণ সহায়তা' },
    ],
    saveChanges: 'পরিবর্তন সংরক্ষণ', profileSaved: '✓ প্রোফাইল সফলভাবে সংরক্ষিত।',
    knownAllergiesLabel: 'পরিচিত অ্যালার্জি', currentMedicationsLabel: 'বর্তমান ওষুধ', medicalHistoryLabel: 'চিকিৎসা ইতিহাস',
    ageLabel: 'বয়স', weightLabel: 'ওজন', bloodGroupLabel: 'রক্তের গ্রুপ', genderLabel: 'লিঙ্গ',
    healthOverview: 'স্বাস্থ্য সংক্ষিপ্ত', medicalBackground: 'চিকিৎসা পটভূমি', lastAnalysisTitle: 'শেষ বিশ্লেষণ',
    viewFullResults: 'সম্পূর্ণ ফলাফল দেখুন →',
    diagnosisLabel: 'রোগ নির্ণয়', confidenceLabel: 'আস্থা', severityLabel: 'তীব্রতা', dateLabel: 'তারিখ',
    recommendedFoods: '✅ প্রস্তাবিত খাবার', foodsToAvoid: '❌ এড়িয়ে চলুন',
    recommendedFoodsLabel: 'প্রস্তাবিত খাবার', foodsToAvoidLabel: 'এড়িয়ে চলুন',
    precautionsTitle: 'সতর্কতা', dietTitle: 'খাদ্য সুপারিশ', medicinesTitle: 'প্রস্তাবিত ওষুধ',
    aiDisclaimer: 'ওষুধের সুপারিশ AI দ্বারা তৈরি। কোনো ওষুধ খাওয়ার আগে ডাক্তারের সাথে পরামর্শ করুন।',
    topDiagnosis: 'প্রধান রোগ নির্ণয়', allDiseases: 'সব সম্ভাব্য অবস্থা', clinicalReasoning: 'ক্লিনিকাল যুক্তি',
    patientPortalEyebrow: 'রোগী পোর্টাল', memberSince: 'সদস্য থেকে', recoveryTime: 'সুস্থ হওয়ার সময়', moreAnswers: 'আরও',
    analyzingSymptoms: 'লক্ষণ বিশ্লেষণ হচ্ছে',
    analyzingDesc: 'AI আপনার স্বাস্থ্য ডেটা প্রক্রিয়া করছে…',
    remindersInfoAlert: 'Gmail রিমাইন্ডার প্রতিদিন নির্ধারিত সময়ে স্বয়ংক্রিয়ভাবে পাঠানো হয়। EmailJS সংযুক্ত করুন (ধাপ ১) এবং এই ট্যাব খোলা রাখুন।',
    regFirstNamePlaceholder: 'প্রথম নাম', regLastNamePlaceholder: 'শেষ নাম',
    regUsernamePlaceholder: 'ব্যবহারকারীর নাম বেছে নিন', regPasswordPlaceholder: 'কমপক্ষে ৬ অক্ষর',
  }
};

function applyDynamicTranslations() {
  // Reminders section headings
  const remH1 = document.querySelector('#section-reminders .page-header h1');
  if (remH1) remH1.textContent = '📧 Gmail Medicine Reminders';
  const remP = document.querySelector('#section-reminders .page-header p');
  if (remP) remP.textContent = 'Automatically send medicine reminders to any Gmail inbox at the scheduled time';

  // Reminders form labels
  const labelMap = {
    'sms-patient-name': 'patientName',
    'sms-phone': 'phoneNumber',
    'sms-medicine': 'medicineName',
    'sms-dosage': 'dosageFreq',
    'sms-time': 'reminderTime',
    'sms-start-date': 'startDate',
    'sms-end-date': 'endDate',
    'sms-custom-msg': 'customMessage',
  };
  Object.entries(labelMap).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (el && el.previousElementSibling && el.previousElementSibling.tagName === 'LABEL') {
      el.previousElementSibling.textContent = t(key);
    }
    // Also update via label[for] targeting
    const lbl = document.querySelector(`label[for="${id}"]`);
    if (lbl) lbl.textContent = t(key);
  });

  // Nav reminders label
  const navRem = document.querySelector('#nav-reminders span:last-child');
  if (navRem) navRem.textContent = t('reminders');

  // PDF download buttons
  document.querySelectorAll('#pdf-btn, #pdf-btn-med').forEach(btn => {
    if (btn) btn.innerHTML = `<span>📄</span> ${t('downloadPDF')}`;
  });

  // Sidebar user buttons
  const sidebarUser = document.getElementById('sidebar-user-info');
  if (sidebarUser && currentUser) renderSidebarUser();

  // Profile save button
  const saveBtn = document.querySelector('#profile-content .btn-sage[type="submit"]');
  if (saveBtn) saveBtn.textContent = t('saveChanges');

  // Loading overlay
  const loadH3 = document.querySelector('.loading-box h3');
  if (loadH3) loadH3.textContent = t('analyzingSymptoms') || 'Analyzing Symptoms';
  const loadP = document.querySelector('.loading-box p');
  if (loadP) loadP.textContent = t('analyzingDesc') || 'AI is processing your health data…';

  // Register form placeholders
  const regFirst = document.getElementById('reg-first');
  if (regFirst) regFirst.placeholder = t('regFirstNamePlaceholder') || 'First name';
  const regLast = document.getElementById('reg-last');
  if (regLast) regLast.placeholder = t('regLastNamePlaceholder') || 'Last name';
  const regUser = document.getElementById('reg-username');
  if (regUser) regUser.placeholder = t('regUsernamePlaceholder') || 'Choose a username';
  const regPass = document.getElementById('reg-password');
  if (regPass) regPass.placeholder = t('regPasswordPlaceholder') || 'Min 6 characters';
}

function t(key) {
  const lang = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  return lang[key] !== undefined ? lang[key] : (TRANSLATIONS.en[key] || key);
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('medismart_lang', lang);
  if (currentUser) apiPut('/api/settings', { language: lang });
  document.querySelectorAll('.lang-btn, .lang-btn-auth').forEach(btn => {
    btn.classList.remove('active');
    const oc = btn.getAttribute('onclick') || '';
    if (oc.includes("'" + lang + "'")) btn.classList.add('active');
  });
  applyTranslations();
  if (currentUser) {
    buildSymptomChips();
    renderSidebarUser();
    renderProfile();
    renderRemindersList();
    // Re-render dynamic section content
    applyDynamicTranslations();
    // Re-render emergency section if visible
    const emergSec = document.getElementById('section-emergency');
    if (emergSec && emergSec.style.display !== 'none') renderEmergencySection();
  }
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = t(key);
    if (typeof translation !== 'string') return;
    const hasChildElements = el.children.length > 0;
    if (hasChildElements) {
      let updated = false;
      for (let i = el.childNodes.length - 1; i >= 0; i--) {
        const node = el.childNodes[i];
        if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
          node.textContent = ' ' + translation;
          updated = true;
          break;
        }
      }
      if (!updated) {
        const spans = el.querySelectorAll(':scope > span:not([data-i18n]):not(.nav-icon)');
        if (spans.length) spans[spans.length - 1].textContent = translation;
      }
    } else {
      el.textContent = translation;
    }
  });

  // Placeholders
  const stArea = document.getElementById('symptom-text');
  if (stArea) stArea.placeholder = t('symptomPlaceholder');
  const alIn = document.getElementById('input-allergies');
  if (alIn) alIn.placeholder = t('allergyPlaceholder');
  const medIn = document.getElementById('input-medications');
  if (medIn) medIn.placeholder = t('medicationPlaceholder');
  const histIn = document.getElementById('input-history');
  if (histIn) histIn.placeholder = t('historyPlaceholder');

  // Auth page inputs
  const loginUser = document.getElementById('login-username');
  if (loginUser) loginUser.placeholder = t('usernamePlaceholder');
  const loginPass = document.getElementById('login-password');
  if (loginPass) loginPass.placeholder = t('passwordPlaceholder');

  // Dynamic section headings that are not data-i18n tagged
  applyDynamicTranslations();
}

// ═══════════════════════════════════════════
// EMERGENCY SECTION — DYNAMIC RENDER