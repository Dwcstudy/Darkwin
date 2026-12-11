"use strict";

(() => {
  const params = new URLSearchParams(location.search);
  const classNumber = ["6","7","8","9","10","11","12"].includes(params.get("class")) ? params.get("class") : "6";

  const subjects = {
    "6": {
      Mathematics: [
        ["Knowing Our Numbers","Place value|Comparing numbers|Rounding|Roman numerals|Large-number operations"],
        ["Whole Numbers","Natural and whole numbers|Number line|Properties|Patterns|Distributive property"],
        ["Playing with Numbers","Factors and multiples|Prime and composite|Divisibility|LCM and HCF|Estimation"],
        ["Basic Geometrical Ideas","Points and lines|Angles|Circles|Polygons|Curves"],
        ["Integers","Positive and negative numbers|Number line|Addition|Subtraction|Absolute value"],
        ["Fractions","Types of fractions|Equivalent fractions|Comparison|Addition|Subtraction"],
        ["Decimals","Decimal place value|Conversion|Comparison|Addition|Subtraction"],
        ["Data Handling","Pictographs|Bar graphs|Tally marks|Mean without formulas|Interpretation"],
        ["Mensuration","Perimeter|Area|Rectangles|Squares|Units"],
        ["Algebra","Variables|Expressions|Simple equations|Patterns|Word problems"]
      ],
      Science: [
        ["Food: Where Does It Come From?","Plant and animal sources|Ingredients|Food varieties|Food chain basics"],
        ["Components of Food","Carbohydrates|Proteins|Fats|Vitamins|Minerals|Balanced diet"],
        ["Fibre to Fabric","Plant fibres|Cotton|Jute|Wool|Silk|Weaving"],
        ["Separation of Substances","Handpicking|Sieving|Sedimentation|Filtration|Evaporation"],
        ["Changes Around Us","Reversible changes|Irreversible changes|Expansion|Contraction|Applications"],
        ["Motion and Measurement","SI units|Distance|Estimation|Types of motion|Measurement tools"],
        ["Light, Shadows and Reflections","Transparent objects|Shadows|Pinhole camera|Reflection|Mirror images"],
        ["Electricity and Circuits","Cell|Bulb|Switch|Circuit|Conductors|Insulators"],
        ["Fun with Magnets","Magnetic materials|Poles|Attraction|Repulsion|Finding directions"],
        ["Environment","Living and non-living|Natural resources|Conservation|Water|Waste"]
      ],
      English: [
        ["Reading and Comprehension","Main idea|Supporting details|Vocabulary in context|Inference|Summary"],
        ["Grammar Foundations","Nouns|Pronouns|Articles|Adjectives|Prepositions|Conjunctions"],
        ["Tenses","Present tense|Past tense|Future tense|Agreement|Time expressions"],
        ["Writing Skills","Notice|Letter|Paragraph|Story|Diary entry"],
        ["Literature","Poetry|Prose|Character study|Theme|Text evidence"],
        ["Vocabulary","Synonyms|Antonyms|Idioms|Prefix|Suffix|Word formation"]
      ],
      "Social Science": [
        ["Earth and Maps","Globe|Maps|Continents|Oceans|Directions|Scale"],
        ["The Earth in the Solar System","Planets|Stars|Sun|Moon|Satellites|Earth movements"],
        ["History of Early Humans","Stone tools|Fire|Shelter|Discovery|Food gathering|Settlement"],
        ["Early Kingdoms","River valleys|Agriculture|Trade|Cities|Governance"],
        ["From Hunting to Farming","Domestication|Crops|Villages|Storage|Social change"],
        ["New Questions and Ideas","Belief systems|Early thinkers|Trade routes|Diversity"],
        ["Our Government","Democracy|Elections|Institutions|Rights|Responsibilities"],
        ["Diversity and Equality","Social diversity|Prejudice|Discrimination|Unity|Constitution"]
      ]
    },
    "7": {
      Mathematics: [
        ["Integers","Operations|Properties|Number line|Word problems|Simplification"],
        ["Fractions and Decimals","Fraction operations|Decimal operations|Conversion|Estimation|Applications"],
        ["Data Handling","Mean|Median|Mode|Bar graphs|Chance"],
        ["Simple Equations","Variables|Linear equations|Balancing|Word problems|Verification"],
        ["Lines and Angles","Angle types|Pair of lines|Parallel lines|Transversal|Angle relations"],
        ["Triangles and Properties","Types|Medians|Altitudes|Exterior angle|Pythagoras basics"],
        ["Congruence","Congruent figures|Criteria|Proof format|Applications"],
        ["Comparing Quantities","Ratio|Percentage|Profit and loss|Simple interest|Tax"],
        ["Rational Numbers","Number line|Operations|Properties|Comparison|Word problems"],
        ["Practical Geometry","Constructions|Triangles|Line bisectors|Scale accuracy"],
        ["Perimeter and Area","Rectangles|Triangles|Circles|Composite figures|Units"],
        ["Algebraic Expressions","Terms|Coefficients|Like terms|Addition|Multiplication"],
        ["Exponents and Powers","Laws|Standard form|Comparing large numbers|Simple calculations"],
        ["Symmetry","Line symmetry|Rotational symmetry|Patterns|Shapes"],
        ["Visualising Solid Shapes","Faces|Edges|Vertices|Nets|Views"]
      ],
      Science: [
        ["Nutrition in Plants","Photosynthesis|Chlorophyll|Stomata|Modes of nutrition|Parasites"],
        ["Nutrition in Animals","Digestion|Teeth|Digestive organs|Absorption|Assimilation"],
        ["Fibre to Fabric","Animal fibres|Silk|Wool|Processing|Uses"],
        ["Heat","Hot and cold|Thermometers|Conduction|Convection|Radiation"],
        ["Acids, Bases and Salts","Indicators|Neutralisation|Daily-life uses|Safety"],
        ["Physical and Chemical Changes","Physical change|Chemical change|Rusting|Crystallisation"],
        ["Weather and Climate","Weather elements|Climate|Adaptation|Monsoon|Prediction"],
        ["Wind, Storm and Cyclones","Air pressure|Wind|Storm safety|Cyclones|Precautions"],
        ["Soil","Soil profile|Types|Properties|Crops|Conservation"],
        ["Respiration","Aerobic respiration|Anaerobic respiration|Breathing|Human organs"],
        ["Transportation in Animals and Plants","Blood|Heart|Xylem|Phloem|Transpiration"],
        ["Reproduction in Plants","Asexual methods|Pollination|Fertilisation|Seed dispersal|Germination"],
        ["Motion and Time","Speed|Distance-time graph|Uniform motion|Measurement|Units"],
        ["Electric Current","Circuits|Heating effect|Magnetic effect|Safety|Applications"],
        ["Light","Reflection|Plane mirror|Lenses|Spectrum|Real and virtual images"],
        ["Forests","Food chains|Depletion|Conservation|Forest products|Interdependence"],
        ["Wastewater","Sewage treatment|Safe disposal|Sanitation|Water quality"]
      ],
      English: [
        ["Reading Comprehension","Skimming|Scanning|Main idea|Inference|Context"],
        ["Grammar","Tenses|Active-passive|Direct-indirect|Clauses|Modals"],
        ["Writing","Formal letter|Email|Notice|Article|Diary|Story"],
        ["Vocabulary","Phrasal words|Synonyms|Antonyms|Idioms|One-word substitutes"],
        ["Literature","Character analysis|Theme|Plot|Poetic devices|Message"]
      ],
      "Social Science": [
        ["Environment","Natural environment|Domains|Interaction|Human dependence"],
        ["Inside Our Earth","Earth layers|Rocks|Minerals|Rock cycle"],
        ["Air","Atmosphere|Pressure|Wind|Humidity|Weather"],
        ["Water","Hydrosphere|Ocean circulation|Water cycle|Conservation"],
        ["Natural Vegetation","Forests|Grasslands|Deserts|Wildlife|Conservation"],
        ["Human Environment","Settlements|Transport|Communication|Urbanisation"],
        ["Medieval India","Regional kingdoms|Delhi Sultanate|Mughals|Culture|Administration"],
        ["Constitution and State","Constitution|Government|Equality|State institutions"],
        ["Equality and Society","Gender|Caste|Social justice|Public facilities"],
        ["Markets","Kinds of markets|Chain of exchange|Consumer rights|Fair trade"]
      ]
    },
    "8": {
      Mathematics: [
        ["Rational Numbers","Properties|Number line|Operations|Comparison|Reciprocal"],
        ["Linear Equations","Variable equation|Transposition|Word problems|Verification"],
        ["Understanding Quadrilaterals","Polygon types|Angle sum|Properties|Construction"],
        ["Practical Geometry","Quadrilateral construction|Diagonals|Sides|Angles"],
        ["Data Handling","Grouped data|Bar graphs|Pie charts|Probability"],
        ["Squares and Square Roots","Patterns|Properties|Methods|Estimation|Applications"],
        ["Cubes and Cube Roots","Perfect cubes|Prime factor method|Estimation"],
        ["Comparing Quantities","Percentages|Compound interest|Discount|GST|Growth"],
        ["Algebraic Expressions","Identities|Multiplication|Factorisation|Division"],
        ["Mensuration","Area|Surface area|Volume|Composite solids|Units"],
        ["Exponents","Laws|Negative powers|Standard form|Applications"],
        ["Direct and Inverse Proportion","Direct variation|Inverse variation|Time-work|Mixtures"],
        ["Factorisation","Common factors|Grouping|Algebraic identities|Division"],
        ["Introduction to Graphs","Coordinates|Linear graphs|Distance-time|Applications"]
      ],
      Science: [
        ["Crop Production","Agriculture|Sowing|Irrigation|Weeds|Harvesting|Storage"],
        ["Microorganisms","Viruses|Bacteria|Fungi|Useful microbes|Disease|Preservation"],
        ["Synthetic Fibres","Rayon|Nylon|Polyester|Acrylic|Plastic uses"],
        ["Metals and Non-metals","Properties|Reactions|Displacement|Corrosion|Uses"],
        ["Coal and Petroleum","Fossil fuels|Refining|Natural gas|Conservation"],
        ["Combustion","Flame|Fuel|Calorific value|Fire control|Pollution"],
        ["Conservation","Deforestation|Protected areas|Endangered species|Reuse"],
        ["Cell Structure","Cell organelles|Plant and animal cells|Nucleus|Microscopy"],
        ["Reproduction","Asexual reproduction|Sexual reproduction|Metamorphosis|Humans"],
        ["Reaching the Age of Adolescence","Puberty|Hormones|Reproductive health|Balanced life"],
        ["Force and Pressure","Force types|Pressure|Atmospheric pressure|Applications"],
        ["Friction","Causes|Types|Advantages|Disadvantages|Control"],
        ["Sound","Production|Propagation|Audible range|Noise|Music"],
        ["Chemical Effects","Electrolysis|Electroplating|Conductivity|Testing"],
        ["Light","Reflection laws|Eye|Lenses|Dispersion|Visual defects"],
        ["Stars and Solar System","Stars|Constellations|Planets|Phases|Space"],
        ["Pollution","Air pollution|Water pollution|Greenhouse effect|Prevention"]
      ],
      English: [
        ["Reading","Comprehension|Vocabulary|Tone|Inference|Summary"],
        ["Grammar","Clauses|Reported speech|Subject-verb agreement|Active-passive"],
        ["Writing","Letter|Article|Speech|Story|Message|Diary"],
        ["Literature","Plot|Character|Theme|Poetic devices|Textual evidence"]
      ],
      "Social Science": [
        ["Resources","Types|Conservation|Sustainable use|Technology"],
        ["Land and Soil","Land use|Degradation|Conservation|Soil profile"],
        ["Agriculture","Types|Major crops|World regions|Agricultural development"],
        ["Industries","Industrial systems|Factors|Types|World industries"],
        ["Human Resources","Population|Distribution|Density|Migration|Quality"],
        ["Modern India","Colonial rule|Resistance|Reform|National movement"],
        ["British Administration","Expansion|Company rule|Revenue|Governance"],
        ["Constitution","Preamble|Rights|Directive principles|Institutions"],
        ["Parliament","Lok Sabha|Rajya Sabha|President|Prime Minister"],
        ["Judiciary","Courts|Justice|Public interest litigation|Rule of law"],
        ["Social Change","Marginalisation|Law|Civil society|Constitutional safeguards"]
      ]
    },
    "9": {
      Mathematics: [
        ["Number Systems","Real numbers|Irrational numbers|Decimal representation|Rationalisation"],
        ["Polynomials","Zeros|Remainder theorem|Factor theorem|Factorisation|Algebraic identities"],
        ["Coordinate Geometry","Cartesian plane|Coordinates|Axes|Distance concept|Graphing"],
        ["Linear Equations","Two variables|Graph|Solutions|Equation models"],
        ["Euclid's Geometry","Definitions|Axioms|Postulates|Proof structure"],
        ["Lines and Angles","Angle pairs|Parallel lines|Triangle angles|Proof"],
        ["Triangles","Congruence|Inequalities|Medians|Altitude|Properties"],
        ["Quadrilaterals","Types|Properties|Midpoint theorem|Proof"],
        ["Circles","Chords|Arcs|Angles|Theorems|Constructions"],
        ["Heron's Formula","Triangle area|Perimeter|Application|Units"],
        ["Surface Areas and Volumes","Cube|Cuboid|Cylinder|Cone|Sphere|Composite solids"],
        ["Statistics","Frequency|Mean|Median|Bar graph|Histogram|Interpretation"],
        ["Probability","Experimental probability|Outcomes|Events|Simple problems"]
      ],
      Science: [
        ["Matter","States|Particles|Change of state|Evaporation|Mixture"],
        ["Is Matter Pure","Elements|Compounds|Mixtures|Solutions|Colloids|Separations"],
        ["Atoms and Molecules","Atomic theory|Symbols|Valency|Molecular mass|Mole concept"],
        ["Structure of the Atom","Electrons|Protons|Neutrons|Bohr model|Valency|Isotopes"],
        ["The Fundamental Unit of Life","Cell organelles|Membrane|Transport|Division|Microscopy"],
        ["Tissues","Plant tissues|Animal tissues|Cell organisation|Functions"],
        ["Motion","Distance|Displacement|Velocity|Acceleration|Graphs|Equations"],
        ["Force and Laws","Newton's laws|Momentum|Impulse|Applications"],
        ["Gravitation","Universal law|Acceleration due to gravity|Mass|Weight|Thrust|Buoyancy"],
        ["Work and Energy","Work|Kinetic energy|Potential energy|Power|Conservation"],
        ["Sound","Wave properties|Echo|Reverberation|Ultrasound|Applications"],
        ["Improvement in Food Resources","Crop production|Animal husbandry|Storage|Fertiliser|Irrigation"]
      ],
      English: [
        ["Beehive","Prose themes|Characters|Poetic texts|Textual evidence|Context"],
        ["Moments","Story summaries|Character study|Theme|Message|Vocabulary"],
        ["Grammar","Tenses|Modals|Reported speech|Subject-verb agreement|Voice"],
        ["Writing","Letter|Article|Story|Diary|Speech|Descriptive paragraph"],
        ["Reading","Comprehension|Inference|Vocabulary|Note-making|Summary"]
      ],
      "Social Science": [
        ["French Revolution","Causes|Events|Rights|Reign of terror|Legacy"],
        ["Socialism in Europe","Russian Revolution|Lenin|Stalin|Communism|Industrial society"],
        ["Nazism","Hitler|Propaganda|Youth|War|Genocide"],
        ["World Forest Society","Colonial impact|Forest laws|Movements|Pastoralism"],
        ["India and Geography","Location|Physical divisions|Drainage|Climate|Soil|Natural vegetation"],
        ["Population","Distribution|Density|Growth|Migration|Demographic processes"],
        ["Constitution","Features|Democracy|Institutions|Citizenship"],
        ["Electoral Politics","Elections|Political parties|Constitutions|Representation"],
        ["Democracy and Rights","Rights|Constitutional safeguards|Judiciary|Equality"],
        ["Economics","People as resources|Poverty|Food security|Employment"]
      ]
    },
    "11": {
      Physics: [
        ["Units and Measurements","SI units|Dimensional analysis|Errors|Significant figures|Measurement"],
        ["Motion in a Straight Line","Position|Velocity|Acceleration|Graphs|Equations"],
        ["Motion in a Plane","Vectors|Projectile|Circular motion|Relative velocity"],
        ["Laws of Motion","Newton's laws|Friction|Free-body diagrams|Circular motion"],
        ["Work, Energy and Power","Work|Kinetic energy|Potential energy|Power|Collision"],
        ["System of Particles","Centre of mass|Momentum|Torque|Angular momentum|Rigid body"],
        ["Gravitation","Universal law|Satellites|Escape velocity|Energy|Kepler's laws"],
        ["Mechanical Properties","Elasticity|Stress|Strain|Fluid pressure|Viscosity|Surface tension"],
        ["Thermal Properties","Temperature|Expansion|Specific heat|Calorimetry|Heat transfer"],
        ["Thermodynamics","First law|Second law|Entropy|Heat engine|Processes"],
        ["Oscillations","SHM|Equation|Energy|Pendulum|Forced oscillations"],
        ["Waves","Wave properties|Superposition|Beats|Standing waves|Doppler effect"]
      ],
      Chemistry: [
        ["Basic Concepts","Mole concept|Molarity|Stoichiometry|Empirical formula"],
        ["Atomic Structure","Quantum numbers|Orbitals|Configuration|Spectra"],
        ["Classification","Modern periodic table|Trends|Atomic radius|Electronegativity"],
        ["Chemical Bonding","Ionic|Covalent|VSEPR|Hybridisation|Molecular orbitals"],
        ["States of Matter","Gas laws|Kinetic theory|Liquids|Ideal behaviour"],
        ["Thermodynamics","Enthalpy|Entropy|Gibbs energy|Hess law"],
        ["Equilibrium","Kc|Kp|Le Chatelier|Acids and bases|Solubility"],
        ["Redox Reactions","Oxidation|Reduction|Balancing|Electrochemical concepts"],
        ["Organic Chemistry","IUPAC|Isomerism|Electronic effects|Reaction mechanisms"],
        ["Hydrocarbons","Alkanes|Alkenes|Alkynes|Aromatic compounds|Reactions"]
      ],
      Mathematics: [
        ["Sets","Set types|Operations|Venn diagrams|Cardinality"],
        ["Relations and Functions","Relations|Domain|Range|Types|Graphs"],
        ["Trigonometry","Angles|Identities|Equations|Inverse applications"],
        ["Complex Numbers","Representation|Operations|Conjugate|Modulus|Argument"],
        ["Linear Inequalities","Inequality solving|Graphs|Systems"],
        ["Sequences","AP|GP|Special series|Applications"],
        ["Permutations","Fundamental principle|Factorial|Arrangements|Combinations"],
        ["Binomial Theorem","Expansion|General term|Middle term|Coefficients"],
        ["Straight Lines","Slope|Forms|Distance|Angle|Area"],
        ["Conic Sections","Circle|Parabola|Ellipse|Hyperbola"],
        ["Calculus Basics","Limits|Continuity|Derivatives|Applications"],
        ["Statistics","Mean|Variance|Standard deviation|Grouped data"],
        ["Probability","Events|Addition|Multiplication|Conditional probability"]
      ],
      Biology: [
        ["Living World","Biodiversity|Taxonomy|Classification|Nomenclature"],
        ["Biological Classification","Five kingdoms|Viruses|Bacteria|Fungi|Protista"],
        ["Plant Kingdom","Algae|Bryophytes|Pteridophytes|Gymnosperms|Angiosperms"],
        ["Animal Kingdom","Phyla|Symmetry|Coelom|Classification|Examples"],
        ["Morphology","Root|Stem|Leaf|Inflorescence|Flower|Fruit"],
        ["Anatomy","Tissues|Primary anatomy|Secondary growth"],
        ["Cell Biology","Organelles|Membrane|Cell cycle|Division"],
        ["Biomolecules","Proteins|Nucleic acids|Carbohydrates|Lipids|Enzymes"],
        ["Plant Physiology","Transport|Photosynthesis|Respiration|Growth|Hormones"],
        ["Human Physiology","Digestion|Breathing|Circulation|Excretion|Neural control"]
      ]
    },
    "12": {
      Physics: [
        ["Electric Charges","Coulomb's law|Electric field|Gauss theorem|Dipole"],
        ["Electrostatic Potential","Potential|Capacitance|Dielectrics|Energy"],
        ["Current Electricity","Ohm's law|Kirchhoff|Meter bridge|Cells|Potentiometer"],
        ["Moving Charges","Magnetic field|Lorentz force|Cyclotron|Ampere law"],
        ["Magnetism","Magnetic dipole|Earth magnetism|Materials|Hysteresis"],
        ["Electromagnetic Induction","Faraday law|Lenz law|Inductance|AC generator"],
        ["Alternating Current","AC circuits|Phasors|Resonance|Transformers"],
        ["Electromagnetic Waves","Spectrum|Properties|Communication|Uses"],
        ["Ray Optics","Reflection|Refraction|TIR|Lenses|Optical instruments"],
        ["Wave Optics","Interference|Diffraction|Polarisation|Young's experiment"],
        ["Atoms","Bohr model|Spectra|Nuclear structure|Excitation"],
        ["Nuclei","Radioactivity|Decay|Binding energy|Fission|Fusion"],
        ["Semiconductors","Intrinsic|Extrinsic|Diodes|Transistors|Logic gates"]
      ],
      Chemistry: [
        ["Solutions","Concentration|Raoult law|Colligative properties|Abnormal molar mass"],
        ["Electrochemistry","Electrode potential|Nernst|Conductivity|Cells|Corrosion"],
        ["Chemical Kinetics","Rate|Order|Half-life|Activation energy|Arrhenius"],
        ["d and f Block","Electronic configuration|Properties|Lanthanoids|Actinoids"],
        ["Coordination Compounds","IUPAC|Bonding|Isomerism|Crystal field|Applications"],
        ["Haloalkanes","Nomenclature|Mechanisms|Stereochemistry|Reactions"],
        ["Alcohols and Phenols","Preparation|Acidity|Distinguishing tests|Reactions"],
        ["Aldehydes and Ketones","Nomenclature|Mechanisms|Distinguishing tests|Condensation"],
        ["Amines","Basicity|Preparation|Diazonium|Tests|Applications"],
        ["Biomolecules","Carbohydrates|Proteins|DNA|RNA|Vitamins"],
        ["Polymers","Classification|Addition|Condensation|Biodegradable polymers"],
        ["Chemistry in Everyday Life","Medicines|Food additives|Detergents|Applications"]
      ],
      Mathematics: [
        ["Relations and Functions","Types|Composition|Invertible functions|Binary operations"],
        ["Inverse Trigonometry","Principal values|Properties|Simplification"],
        ["Matrices","Types|Operations|Inverse|Applications"],
        ["Determinants","Properties|Adjoint|Cramer's rule|Area"],
        ["Continuity","Continuity|Differentiability|Chain rule|Implicit differentiation"],
        ["Applications of Derivatives","Tangents|Maxima|Minima|Monotonicity|Rate"],
        ["Integrals","Methods|Definite integrals|Properties|Applications"],
        ["Differential Equations","Order|Degree|Solutions|Applications"],
        ["Vectors","Operations|Dot product|Cross product|Projection"],
        ["Three-dimensional Geometry","Lines|Planes|Angles|Distance"],
        ["Linear Programming","Constraints|Feasible region|Objective function|Graphical solution"],
        ["Probability","Conditional probability|Bayes theorem|Random variables|Distributions"]
      ],
      Biology: [
        ["Reproduction","Asexual|Sexual|Human reproduction|Reproductive health"],
        ["Genetics","Mendelian inheritance|Sex determination|Mutation|Pedigree"],
        ["Molecular Basis","DNA|Replication|Transcription|Translation|Gene regulation"],
        ["Evolution","Origin of life|Natural selection|Human evolution|Evidence"],
        ["Human Health","Diseases|Immunity|Vaccines|Cancer|Drugs"],
        ["Microbes","Industrial microbes|Sewage|Biogas|Biocontrol|Biofertilisers"],
        ["Biotechnology","Principles|Recombinant DNA|PCR|Genetic engineering"],
        ["Applications","Insulin|Gene therapy|Transgenic organisms|Biosafety"],
        ["Organisms and Populations","Population|Adaptation|Interactions|Population growth"],
        ["Ecosystem","Energy flow|Decomposition|Nutrient cycling|Food chains"],
        ["Biodiversity","Levels|Importance|Threats|Conservation|Hotspots"],
        ["Environmental Issues","Pollution|Waste|Climate change|Protection"]
      ]
    }
  };

  const class10 = {
    Mathematics: [
      ["Real Numbers","Euclid division lemma|Fundamental theorem|Irrational numbers|Decimal expansion|LCM and HCF"],
      ["Polynomials","Zeros|Coefficients relation|Division algorithm|Graph of polynomial"],
      ["Pair of Linear Equations","Graphical method|Substitution|Elimination|Cross multiplication|Consistency"],
      ["Quadratic Equations","Factorisation|Quadratic formula|Completing square|Nature of roots"],
      ["Arithmetic Progressions","General term|Common difference|Sum of terms|Word problems"],
      ["Triangles","Similarity|AA/SAS/SSS|Basic proportionality|Pythagoras theorem"],
      ["Coordinate Geometry","Distance formula|Section formula|Area of triangle"],
      ["Trigonometry","Ratios|Identities|Complementary angles|Heights and distances"],
      ["Circles","Tangent|Chord|Number of tangents|Properties"],
      ["Areas Related to Circles","Sector|Segment|Arc length|Combined figures"],
      ["Surface Areas and Volumes","Combined solids|Frustum|Conversion of solids"],
      ["Statistics","Mean|Median|Mode|Grouped data|Ogive"],
      ["Probability","Experimental probability|Favourable outcomes|Simple events"]
    ],
    Science: [
      ["Chemical Reactions","Types|Balancing|Oxidation|Reduction|Corrosion|Rancidity"],
      ["Acids, Bases and Salts","Indicators|pH|Neutralisation|Salts|Bleaching powder"],
      ["Metals and Non-metals","Properties|Reactivity|Ionic compounds|Extraction|Corrosion"],
      ["Carbon and Its Compounds","Covalent bond|Homologous series|Functional groups|Soaps"],
      ["Life Processes","Nutrition|Respiration|Transportation|Excretion"],
      ["Control and Coordination","Nervous system|Reflex arc|Hormones|Plant movements"],
      ["How Organisms Reproduce","Asexual|Sexual|Human reproduction|Reproductive health"],
      ["Inheritance and Evolution","Mendel|Genes|Sex determination|Evolution|Speciation"],
      ["Light","Reflection|Refraction|Spherical mirrors|Lenses|Lens formula"],
      ["Human Eye","Eye structure|Defects|Correction|Atmospheric refraction|Scattering"],
      ["Electricity","Current|Resistance|Ohm's law|Series|Parallel|Power"],
      ["Magnetic Effects","Magnetic field|Motor|Generator|AC|Domestic circuits"],
      ["Environment","Ecosystem|Food chain|Ozone|Waste management"]
    ],
    English: [
      ["Reading Skills","Comprehension|Vocabulary|Inference|Summary"],
      ["Writing Skills","Letter|Article|Story|Formal writing"],
      ["Grammar","Tenses|Modals|Active-passive|Reported speech"],
      ["Literature","Character|Theme|Tone|Poetic devices|Textual evidence"]
    ],
    "Social Science": [
      ["Nationalism","European nationalism|Indian nationalism|Gandhian movements"],
      ["Global World","Trade|Migration|Colonialism|Great Depression|Globalisation"],
      ["Resources","Types|Development|Conservation|Land|Soil|Water"],
      ["Federalism","Power sharing|Federal features|Decentralisation"],
      ["Power Sharing","Belgium|Sri Lanka|Majority|Communalism"],
      ["Political Parties","Functions|Challenges|Reforms|Party system"],
      ["Outcomes of Democracy","Accountability|Equality|Economic growth|Diversity"],
      ["Development","Income|Public facilities|Sustainability|Sectors"],
      ["Sectors of Economy","Primary|Secondary|Tertiary|Organised|Unorganised"],
      ["Money and Credit","Currency|Banks|Credit|Loan terms|Self-help groups"],
      ["Globalisation","Multinationals|Trade|Technology|Consumer choice"]
    ]
  };

  if (classNumber === "10") subjects["10"] = class10;
  const classNumbers = ["6","7","8","9","10","11","12"];
  if (!classNumbers.includes(classNumber)) return;

  let selectedSubject = params.get("subject") && Object.keys(subjects[classNumber]).includes(params.get("subject"))
    ? params.get("subject")
    : Object.keys(subjects[classNumber])[0];
  let selectedChapter = 0;

  document.title = `Class ${classNumber}th Notes | DarkWin`;
  document.getElementById("classBrandTitle").textContent = `Class ${classNumber}th`;
  document.getElementById("classTitle").innerHTML = `Class ${classNumber}th <span>Notes</span>`;

  function renderSubjects() {
    const panel = document.getElementById("subjectPanel");
    panel.querySelectorAll(".subject-button").forEach((button) => button.remove());
    Object.keys(subjects[classNumber]).forEach((name) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "subject-button" + (name === selectedSubject ? " active" : "");
      button.textContent = name;
      button.addEventListener("click", () => {
        selectedSubject = name;
        selectedChapter = 0;
        renderSubjects();
        renderChapters();
      });
      panel.appendChild(button);
    });
  }

  function renderChapters() {
    const chapters = subjects[classNumber][selectedSubject];
    document.getElementById("subjectTitle").textContent = `${selectedSubject} · Complete Chapters`;
    const tree = document.getElementById("chapterTree");
    tree.querySelectorAll("button").forEach((button) => button.remove());
    chapters.forEach(([title], index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = `${String(index + 1).padStart(2,"0")} · ${title}`;
      button.className = index === selectedChapter ? "active" : "";
      button.addEventListener("click", () => {
        selectedChapter = index;
        renderChapters();
      });
      tree.appendChild(button);
    });

    const [title, topicText] = chapters[selectedChapter];
    const topics = topicText.split("|");
    document.getElementById("chapterList").innerHTML = `
      <article class="a4-page">
        <span class="a4-kicker">Class ${classNumber}th · ${selectedSubject}</span>
        <h2>${String(selectedChapter + 1).padStart(2,"0")} · ${title}</h2>
        <p>Complete chapter overview and important topic coverage for focused study and revision.</p>
        <h3>Important Topics</h3>
        <ul class="topic-list">
          ${topics.map((topic) => `<li>${topic}</li>`).join("")}
        </ul>
        <div class="a4-footer">DarkWin Study Notes · Class ${classNumber}th · ${selectedSubject}</div>
      </article>`;
  }

  document.querySelectorAll("[data-theme]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-theme]").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      document.body.classList.toggle("light-theme", button.dataset.theme === "light");
    });
  });

  renderSubjects();
  renderChapters();
})();
