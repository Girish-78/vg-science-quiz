// Mock Data for SCIENCEIQUISITION Quizzes

export const quizRounds = [
  {
    id: 1,
    title: "Round 1: The Vault of Pioneers",
    type: "grid",
    description: "Select a tile to reveal a scientist and answer the question.",
    questions: [
      { id: "q1_1", imageId: 1, scientistName: "Marie Curie", question: "For which two fields did this scientist receive Nobel Prizes?", answer: "Physics and Chemistry" },
      { id: "q1_2", imageId: 2, scientistName: "Albert Einstein", question: "Which phenomenon is explained by this scientist's Nobel winning paper?", answer: "Photoelectric Effect" },
      { id: "q1_3", imageId: 3, scientistName: "Isaac Newton", question: "Besides the laws of motion, what branch of mathematics did this scientist co-invent?", answer: "Calculus" },
      { id: "q1_4", imageId: 4, scientistName: "Rosalind Franklin", question: "Her X-ray diffraction images were critical for discovering the structure of what molecule?", answer: "DNA" },
      { id: "q1_5", imageId: 5, scientistName: "Stephen Hawking", question: "Which celestial bodies are associated with the radiation named after this physicist?", answer: "Black Holes" },
      { id: "q1_6", imageId: 6, scientistName: "Nikola Tesla", question: "This scientist championed which type of electrical current?", answer: "Alternating Current (AC)" },
      { id: "q1_7", imageId: 7, scientistName: "Ada Lovelace", question: "She is often credited as the world's first what?", answer: "Computer Programmer" },
      { id: "q1_8", imageId: 8, scientistName: "C.V. Raman", question: "The Raman Effect involves the scattering of what?", answer: "Light" },
      { id: "q1_9", imageId: 9, scientistName: "Charles Darwin", question: "What is the name of the ship he sailed on during his famous voyage?", answer: "HMS Beagle" }
    ]
  },
  {
    id: 2,
    title: "Round 2: The Emojified Science",
    type: "emoji",
    description: "Decode the scientific concept from emojis.",
    questions: [
      { id: "q2_1", prompt: "🍎 + 🌍 + 📉", question: "Decode the emojis to find the concept.", answer: "Gravity" },
      { id: "q2_2", prompt: "☀️ + 💧 + 🌱 + 🔋", question: "What biological process does this sequence represent?", answer: "Photosynthesis" },
      { id: "q2_3", prompt: "🧊 + ➡️ + 💧", question: "What phase change is depicted here?", answer: "Melting" }
    ]
  },
  {
    id: 3,
    title: "Round 3: The Observer Effect",
    type: "observation",
    description: "Observe the scenario and predict the principle.",
    questions: [
      { id: "q3_1", prompt: "A spinning ice skater pulls her arms in and spins faster.", question: "Which conservation law explains this?", answer: "Conservation of Angular Momentum" },
      { id: "q3_2", prompt: "A glass rod is rubbed with silk and attracts small paper pieces.", question: "What phenomenon is demonstrated?", answer: "Static Electricity" }
    ]
  },
  {
    id: 4,
    title: "Round 4: The Missing Link",
    type: "lateral",
    description: "Find the scientific concept connecting the clues.",
    questions: [
      { id: "q4_1", clues: ["Bat sonar", "Ultrasound", "Empty canyon"], question: "What sound phenomenon connects these three?", answer: "Echo / Reflection of Sound" },
      { id: "q4_2", clues: ["A compass needle", "The Earth", "A refrigerator door"], question: "What links these items?", answer: "Magnetism / Magnets" }
    ]
  },
  {
    id: 5,
    title: "Round 5: Mythbusters (Sci-Fi or Sci-Fact)",
    type: "mythbusters",
    description: "Declare if the claim is Sci-Fi or Sci-Fact.",
    questions: [
      { id: "q5_1", statement: "Lightning never strikes the same place twice.", question: "Sci-Fi or Sci-Fact?", answer: "Sci-Fi (It can and does strike tall structures repeatedly)" },
      { id: "q5_2", statement: "Water drains backwards in the Southern Hemisphere due to the Coriolis effect.", question: "Sci-Fi or Sci-Fact?", answer: "Sci-Fi (The Coriolis effect is too weak to affect small bodies of water like sinks)" }
    ]
  },
  {
    id: 6,
    title: "Round 6: Reverse Engineering",
    type: "reverse",
    description: "Given the answer/product, provide the question/reactants.",
    questions: [
      { id: "q6_1", given: "Sodium Chloride (Table Salt)", question: "What are the typical base and acid that react to form this salt?", answer: "Sodium Hydroxide (NaOH) and Hydrochloric Acid (HCl)" },
      { id: "q6_2", given: "E = mc^2", question: "What concept does 'E' stand for in this equation?", answer: "Energy" }
    ]
  },
  {
    id: 7,
    title: "Round 7: The Final Countdown",
    type: "rapid",
    description: "Rapid fire questions.",
    questions: [
      { id: "q7_1", question: "What is the powerhouse of the cell?", answer: "Mitochondria" },
      { id: "q7_2", question: "What gas do plants absorb from the atmosphere?", answer: "Carbon Dioxide" },
      { id: "q7_3", question: "What is the hardest natural substance on Earth?", answer: "Diamond" },
      { id: "q7_4", question: "How many bones are in the adult human body?", answer: "206" },
      { id: "q7_5", question: "What is the chemical symbol for gold?", answer: "Au" }
    ]
  }
];
