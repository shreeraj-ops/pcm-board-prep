/* PCM Board Exam Prep App - Verified Question Bank & Formula Sheet */
/* Classic JavaScript file - loaded directly via <script src="questions.js"></script> */

window.QUESTION_BANK = [
  // ==================== PHYSICS (12 MCQs: phy-01 to phy-12) ====================
  {
    id: "phy-01",
    subject: "Physics",
    chapter: "Rotational Dynamics",
    topic: "Conical Pendulum",
    difficulty: "Board",
    marks: 1,
    question: "A conical pendulum consists of a bob of mass m attached to a string of length L inclined at an angle θ with the vertical. The time period of revolution T is given by:",
    options: [
      "T = 2π √(L cos θ / g)",
      "T = 2π √(L sin θ / g)",
      "T = 2π √(L / (g cos θ))",
      "T = (mg) / cos θ"
    ],
    answerIndex: 0,
    explanation: "For a conical pendulum, resolving tension gives F_T cos θ = mg and F_T sin θ = m r ω². Since r = L sin θ, we get ω = √(g / (L cos θ)). Thus period T = 2π/ω = 2π √(L cos θ / g), where L cos θ is the vertical height h."
  },
  {
    id: "phy-02",
    subject: "Physics",
    chapter: "Rotational Dynamics",
    topic: "Conical Pendulum",
    difficulty: "Board",
    marks: 1,
    question: "For a conical pendulum of bob mass m attached to a string inclined at angle θ with the vertical, the magnitude of the string tension F_T is:",
    options: [
      "F_T = mg cos θ",
      "F_T = mg / cos θ",
      "F_T = mg sin θ",
      "F_T = mg tan θ"
    ],
    answerIndex: 1,
    explanation: "Vertical equilibrium of the bob requires F_T cos θ = mg. Therefore, tension F_T = mg / cos θ. Note: We use F_T for String Tension force to distinguish it from Period T (seconds)."
  },
  {
    id: "phy-03",
    subject: "Physics",
    chapter: "Rotational Dynamics",
    topic: "Banking of Roads",
    difficulty: "Board",
    marks: 1,
    question: "The maximum safe speed v_max for a vehicle negotiating a banked curve of radius r at angle θ with coefficient of friction μ is:",
    options: [
      "v_max = √[r g (tan θ + μ) / (1 - μ tan θ)]",
      "v_max = √[r g (tan θ - μ) / (1 + μ tan θ)]",
      "v_max = √[r g tan θ]",
      "v_max = r g μ tan θ"
    ],
    answerIndex: 0,
    explanation: "Balancing forces along radial and vertical axes gives v_max = √[r g (tan θ + μ) / (1 - μ tan θ)]. When friction μ = 0, this simplifies to the optimum speed v = √(r g tan θ)."
  },
  {
    id: "phy-04",
    subject: "Physics",
    chapter: "Dual Nature of Radiation and Matter",
    topic: "Photoelectric Effect",
    difficulty: "Board",
    marks: 1,
    question: "According to Einstein's photoelectric equation, the maximum kinetic energy K_max of emitted photoelectrons is related to incident frequency ν and work function Φ₀ by:",
    options: [
      "K_max = hν - Φ₀",
      "K_max = hν + Φ₀",
      "K_max = Φ₀ / (hν)",
      "K_max = h / (ν Φ₀)"
    ],
    answerIndex: 0,
    explanation: "Einstein's photoelectric equation states that photon energy hν is split into work function Φ₀ and maximum kinetic energy K_max: hν = Φ₀ + K_max ⇒ K_max = hν - Φ₀."
  },
  {
    id: "phy-05",
    subject: "Physics",
    chapter: "Dual Nature of Radiation and Matter",
    topic: "Stopping Potential",
    difficulty: "Board",
    marks: 1,
    question: "Light of frequency ν strikes a metal surface with work function 2.0 eV. If the maximum kinetic energy of the emitted photoelectrons is 1.5 eV, the stopping potential V₀ is:",
    options: [
      "1.5 V",
      "3.5 V",
      "0.5 V",
      "2.0 V"
    ],
    answerIndex: 0,
    explanation: "Stopping potential V₀ is directly defined by e V₀ = K_max. Given K_max = 1.5 eV, we have V₀ = K_max / e = 1.5 eV / e = 1.5 V."
  },
  {
    id: "phy-06",
    subject: "Physics",
    chapter: "Dual Nature of Radiation and Matter",
    topic: "de Broglie Wavelength",
    difficulty: "Board",
    marks: 1,
    question: "The de Broglie wavelength λ of an electron accelerated through a potential difference of V volts is given by the formula:",
    options: [
      "λ = 1.228 / √V nm",
      "λ = 12.27 / √V nm",
      "λ = 0.1228 / V nm",
      "λ = 1.228 × √V nm"
    ],
    answerIndex: 0,
    explanation: "λ = h / √(2 m e V). Substituting physical constants (h, m, e) yields λ = 1.228 / √V nm (or 12.27 / √V Å)."
  },
  {
    id: "phy-07",
    subject: "Physics",
    chapter: "Thermodynamics",
    topic: "First Law & Work Convention",
    difficulty: "Board",
    marks: 1,
    question: "In Physics thermodynamics, according to the First Law ΔU = Q - W, the work done W by a gas expanding at constant pressure P from volume V₁ to V₂ is:",
    options: [
      "W = +P(V₂ - V₁)",
      "W = -P(V₂ - V₁)",
      "W = +P(V₁ - V₂)",
      "W = 0"
    ],
    answerIndex: 0,
    explanation: "In Physics, work done BY the expanding gas on the surroundings is taken as positive: W = +P ΔV = +P(V₂ - V₁). (Note: In Chemistry IUPAC convention, expansion work is negative: W = -P ΔV)."
  },
  {
    id: "phy-08",
    subject: "Physics",
    chapter: "Thermodynamics",
    topic: "Isothermal Process",
    difficulty: "Board",
    marks: 1,
    question: "Work done W during an isothermal expansion of n moles of an ideal gas at temperature T from volume V₁ to V₂ is:",
    options: [
      "W = nRT ln(V₂ / V₁)",
      "W = nR(T₁ - T₂) / (γ - 1)",
      "W = P(V₂ - V₁)",
      "W = nRT (V₂ - V₁)"
    ],
    answerIndex: 0,
    explanation: "For an isothermal process (constant T), W = ∫ P dV = ∫ (nRT / V) dV = nRT ln(V₂ / V₁) = 2.303 nRT log₁₀(V₂ / V₁)."
  },
  {
    id: "phy-09",
    subject: "Physics",
    chapter: "Thermodynamics",
    topic: "Carnot Engine",
    difficulty: "Board",
    marks: 1,
    question: "A Carnot heat engine operates between a high-temperature reservoir at 500 K and a low-temperature sink at 300 K. Its thermal efficiency η is:",
    options: [
      "40%",
      "60%",
      "20%",
      "50%"
    ],
    answerIndex: 0,
    explanation: "Efficiency η = 1 - (T_C / T_H) = 1 - (300 / 500) = 1 - 0.6 = 0.4 = 40%."
  },
  {
    id: "phy-10",
    subject: "Physics",
    chapter: "Kinetic Theory of Gases and Radiation",
    topic: "RMS Speed",
    difficulty: "Board",
    marks: 1,
    question: "The root mean square (rms) speed v_rms of gas molecules of molar mass M at absolute temperature T is given by:",
    options: [
      "v_rms = √(3RT / M)",
      "v_rms = √(8RT / πM)",
      "v_rms = √(2RT / M)",
      "v_rms = 3RT / M"
    ],
    answerIndex: 0,
    explanation: "From kinetic theory, pressure P = (1/3) ρ v_rms² ⇒ v_rms = √(3P / ρ) = √(3RT / M)."
  },
  {
    id: "phy-11",
    subject: "Physics",
    chapter: "Kinetic Theory of Gases and Radiation",
    topic: "Wien's Displacement Law",
    difficulty: "Board",
    marks: 1,
    question: "According to Wien's displacement law, the wavelength λ_max corresponding to maximum energy emission of a black body is related to temperature T by:",
    options: [
      "λ_max · T = b (constant)",
      "λ_max / T = b",
      "λ_max · T² = b",
      "λ_max = b · T"
    ],
    answerIndex: 0,
    explanation: "Wien's law states λ_max · T = b, where b is Wien's constant (2.897 × 10⁻³ m·K). Peak emission shifts to shorter wavelengths at higher temperatures."
  },
  {
    id: "phy-12",
    subject: "Physics",
    chapter: "Semiconductor Devices",
    topic: "Logic Gates",
    difficulty: "Board",
    marks: 1,
    question: "Which of the following logic gates produces a LOW output (0) ONLY when both of its inputs are HIGH (1)?",
    options: [
      "NAND gate",
      "NOR gate",
      "AND gate",
      "XOR gate"
    ],
    answerIndex: 0,
    explanation: "A NAND gate performs the NOT-AND operation: Y = ¬(A ∧ B). Its output is 1 for (0,0), (0,1), (1,0) and becomes 0 ONLY when both A=1 and B=1."
  },

  // ==================== CHEMISTRY (12 MCQs: chem-01 to chem-12) ====================
  {
    id: "chem-01",
    subject: "Chemistry",
    chapter: "Chemical Thermodynamics",
    topic: "Work Sign Convention",
    difficulty: "Board",
    marks: 1,
    question: "In Chemistry thermodynamics (IUPAC convention), the work W done during an expansion of a gas against constant external pressure P_ext is written as:",
    options: [
      "W = -P_ext ΔV",
      "W = +P_ext ΔV",
      "W = -nRT ΔV",
      "W = +nRT ln(V₂ / V₁)"
    ],
    answerIndex: 0,
    explanation: "In Chemistry (IUPAC convention), energy entering the system is positive. During expansion (ΔV > 0), work is done BY the system on surroundings, so W = -P_ext ΔV is negative."
  },
  {
    id: "chem-02",
    subject: "Chemistry",
    chapter: "Chemical Thermodynamics",
    topic: "Gibbs Free Energy",
    difficulty: "Board",
    marks: 1,
    question: "A chemical process taking place at constant temperature T and pressure P is spontaneous if the change in Gibbs energy ΔG satisfies:",
    options: [
      "ΔG < 0 (negative)",
      "ΔG > 0 (positive)",
      "ΔG = 0",
      "ΔH > 0 and ΔS < 0"
    ],
    answerIndex: 0,
    explanation: "For a spontaneous process at constant T and P, ΔG = ΔH - TΔS must be negative (ΔG < 0)."
  },
  {
    id: "chem-03",
    subject: "Chemistry",
    chapter: "Chemical Thermodynamics",
    topic: "Hess's Law",
    difficulty: "Board",
    marks: 1,
    question: "Hess's law of constant heat summation states that the overall enthalpy change ΔH for a chemical reaction depends only on:",
    options: [
      "Initial and final states, independent of path",
      "The exact number of intermediate steps",
      "The rate of the reaction",
      "The presence of a catalyst"
    ],
    answerIndex: 0,
    explanation: "Enthalpy H is a state function. Hess's law states that total enthalpy change for a reaction is identical whether it occurs in one step or several steps."
  },
  {
    id: "chem-04",
    subject: "Chemistry",
    chapter: "Electrochemistry",
    topic: "Nernst Equation",
    difficulty: "Board",
    marks: 1,
    question: "The Nernst equation for a single electrode reduction Mⁿ⁺(aq) + n e⁻ → M(s) at 298 K is:",
    options: [
      "E = E° - (0.0592 / n) log₁₀(1 / [Mⁿ⁺])",
      "E = E° + (0.0592 / n) log₁₀(1 / [Mⁿ⁺])",
      "E = E° - (0.0592 / n) ln[Mⁿ⁺]",
      "E = E° · n / 0.0592"
    ],
    answerIndex: 0,
    explanation: "E = E° - (2.303 RT / nF) log₁₀(1 / [Mⁿ⁺]) = E° - (0.0592 / n) log₁₀(1 / [Mⁿ⁺]) at 298 K."
  },
  {
    id: "chem-05",
    subject: "Chemistry",
    chapter: "Electrochemistry",
    topic: "Kohlrausch's Law",
    difficulty: "Board",
    marks: 1,
    question: "Kohlrausch's law states that molar conductivity at infinite dilution ∧°_m for an electrolyte A_x B_y is given by:",
    options: [
      "∧°_m = x λ°_+ + y λ°_-",
      "∧°_m = λ°_+ / x + λ°_- / y",
      "∧°_m = x y (λ°_+ + λ°_-)",
      "∧°_m = λ°_+ - λ°_-"
    ],
    answerIndex: 0,
    explanation: "Each ion makes a definite individual contribution to molar conductivity at infinite dilution: ∧°_m = x λ°_+ + y λ°_-."
  },
  {
    id: "chem-06",
    subject: "Chemistry",
    chapter: "Electrochemistry",
    topic: "Faraday's First Law",
    difficulty: "Board",
    marks: 1,
    question: "According to Faraday's first law of electrolysis, the mass m of a substance liberated at an electrode by passing current I for time t is:",
    options: [
      "m = Z · I · t",
      "m = Z / (I · t)",
      "m = (I · t) / Z",
      "m = Z · I² · t"
    ],
    answerIndex: 0,
    explanation: "m = Z Q = Z I t, where Z is the electrochemical equivalent (Z = M / (n F))."
  },
  {
    id: "chem-07",
    subject: "Chemistry",
    chapter: "Chemical Kinetics",
    topic: "First Order Half-Life",
    difficulty: "Board",
    marks: 1,
    question: "For a first-order reaction with rate constant k = 2.303 × 10⁻³ s⁻¹, the half-life period t₁/₂ is approximately:",
    options: [
      "301 s",
      "693 s",
      "100 s",
      "230.3 s"
    ],
    answerIndex: 0,
    explanation: "t₁/₂ = ln(2) / k = 0.693 / (2.303 × 10⁻³ s⁻¹) ≈ 300.9 s ≈ 301 s."
  },
  {
    id: "chem-08",
    subject: "Chemistry",
    chapter: "Chemical Kinetics",
    topic: "Order vs Molecularity",
    difficulty: "Board",
    marks: 1,
    question: "Which of the following statements correctly contrasts order of reaction with molecularity?",
    options: [
      "Order is experimentally determined and can be 0 or fractional; molecularity is a theoretical positive integer",
      "Molecularity can be zero or fractional; order must be a non-zero integer",
      "Order applies only to elementary steps; molecularity applies to complex overall reactions",
      "Both order and molecularity can be zero for any complex reaction"
    ],
    answerIndex: 0,
    explanation: "Order is derived from experimental rate law (can be 0, fraction, negative). Molecularity is the number of reactant species taking part in an elementary reaction step (must be integer 1, 2, or 3; cannot be 0 or fractional)."
  },
  {
    id: "chem-09",
    subject: "Chemistry",
    chapter: "Chemical Kinetics",
    topic: "Rate Constant Units",
    difficulty: "Board",
    marks: 1,
    question: "The SI unit of the rate constant k for a zero-order reaction is:",
    options: [
      "mol L⁻¹ s⁻¹",
      "s⁻¹",
      "L mol⁻¹ s⁻¹",
      "L² mol⁻² s⁻¹"
    ],
    answerIndex: 0,
    explanation: "For nth order, unit of k is (mol L⁻¹)¹⁻ⁿ s⁻¹. For n = 0, unit is mol L⁻¹ s⁻¹."
  },
  {
    id: "chem-10",
    subject: "Chemistry",
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
    topic: "Cannizzaro Reaction",
    difficulty: "Board",
    marks: 1,
    question: "Which of the following compounds undergoes the Cannizzaro reaction when treated with concentrated (50%) NaOH?",
    options: [
      "Formaldehyde (HCHO)",
      "Acetaldehyde (CH₃CHO)",
      "Acetone (CH₃COCH₃)",
      "Propionaldehyde (CH₃CH₂CHO)"
    ],
    answerIndex: 0,
    explanation: "Aldehydes lacking α-hydrogen (such as HCHO and C₆H₅CHO) undergo self oxidation-reduction in 50% alkali to give an alcohol and a carboxylate salt."
  },
  {
    id: "chem-11",
    subject: "Chemistry",
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
    topic: "Tollens' Test",
    difficulty: "Board",
    marks: 1,
    question: "Tollens' reagent used to identify aldehydes by forming a silver mirror consists of:",
    options: [
      "Ammoniacal silver nitrate solution [Ag(NH₃)₂]⁺",
      "Alkaline copper sulphate with sodium citrate",
      "Acidified potassium permanganate solution",
      "Potassium dichromate in dilute sulfuric acid"
    ],
    answerIndex: 0,
    explanation: "Tollens' reagent is freshly prepared ammoniacal silver nitrate [Ag(NH₃)₂]⁺. Aldehydes reduce Ag⁺ to metallic silver (Ag↓), forming a bright silver mirror on the glass tube."
  },
  {
    id: "chem-12",
    subject: "Chemistry",
    chapter: "Coordination Compounds",
    topic: "Oxidation State & IUPAC",
    difficulty: "Board",
    marks: 1,
    question: "The oxidation state of iron (Fe) in the complex ion [Fe(CN)₆]⁴⁻ is:",
    options: [
      "+2",
      "+3",
      "+4",
      "0"
    ],
    answerIndex: 0,
    explanation: "Let oxidation state of Fe be x. Cyanide ligand CN⁻ has charge -1. x + 6(-1) = -4 ⇒ x = +2. IUPAC name is hexacyanidoferrate(II) ion."
  },

  // ==================== MATHEMATICS (12 MCQs: math-01 to math-12) ====================
  {
    id: "math-01",
    subject: "Mathematics",
    chapter: "Mathematical Logic",
    topic: "Conditional Negation",
    difficulty: "Board",
    marks: 1,
    question: "The negation of the conditional statement (p → q) is logically equivalent to:",
    options: [
      "p ∧ ¬q",
      "¬p ∨ q",
      "¬p ∧ q",
      "¬p → ¬q"
    ],
    answerIndex: 0,
    explanation: "Since (p → q) ≡ (¬p ∨ q), its negation ¬(p → q) ≡ ¬(¬p ∨ q) ≡ p ∧ ¬q by De Morgan's law."
  },
  {
    id: "math-02",
    subject: "Mathematics",
    chapter: "Mathematical Logic",
    topic: "Tautology & Contradiction",
    difficulty: "Board",
    marks: 1,
    question: "The statement pattern (p ∨ ¬p) is classified as a:",
    options: [
      "Tautology",
      "Contradiction",
      "Contingency",
      "None of these"
    ],
    answerIndex: 0,
    explanation: "A statement pattern whose truth value is always True (T) for all truth assignments of its components is a tautology. p ∨ ¬p is always True."
  },
  {
    id: "math-03",
    subject: "Mathematics",
    chapter: "Mathematical Logic",
    topic: "Contrapositive",
    difficulty: "Board",
    marks: 1,
    question: "The contrapositive of the conditional statement 'If a triangle is equilateral, then it is equiangular' is:",
    options: [
      "If a triangle is not equiangular, then it is not equilateral",
      "If a triangle is not equilateral, then it is not equiangular",
      "If a triangle is equiangular, then it is equilateral",
      "A triangle is equilateral if and only if it is equiangular"
    ],
    answerIndex: 0,
    explanation: "For a conditional statement p → q, its contrapositive is ¬q → ¬p. Here p = 'equilateral', q = 'equiangular', so contrapositive is 'If not equiangular, then not equilateral'."
  },
  {
    id: "math-04",
    subject: "Mathematics",
    chapter: "Mathematical Logic",
    topic: "Duality Principle",
    difficulty: "Board",
    marks: 1,
    question: "The dual of the logic statement pattern (p ∧ q) ∨ t (where t is a tautology and c is a contradiction) is:",
    options: [
      "(p ∨ q) ∧ c",
      "(p ∧ q) ∧ c",
      "(p ∨ q) ∨ t",
      "(¬p ∨ ¬q) ∧ c"
    ],
    answerIndex: 0,
    explanation: "The dual of a logic pattern is obtained by replacing ∧ with ∨, ∨ with ∧, t with c, and c with t. Thus (p ∧ q) ∨ t becomes (p ∨ q) ∧ c."
  },
  {
    id: "math-05",
    subject: "Mathematics",
    chapter: "Binomial Distribution",
    topic: "Mean and Variance",
    difficulty: "Board",
    marks: 1,
    question: "For a Binomial distribution X ~ B(n, p), if mean E(X) = 6 and variance Var(X) = 4, the values of n and p are:",
    options: [
      "n = 18, p = 1/3",
      "n = 12, p = 1/2",
      "n = 9, p = 2/3",
      "n = 18, p = 2/3"
    ],
    answerIndex: 0,
    explanation: "Mean = np = 6, Variance = npq = 4. Dividing Var by Mean gives q = 4/6 = 2/3. Since p = 1 - q = 1 - 2/3 = 1/3. Then n(1/3) = 6 ⇒ n = 18."
  },
  {
    id: "math-06",
    subject: "Mathematics",
    chapter: "Probability Distributions",
    topic: "Expected Value",
    difficulty: "Board",
    marks: 1,
    question: "A discrete random variable X has probability distribution P(X=0) = 0.2, P(X=1) = 0.5, P(X=2) = 0.3. The expected value E(X) is:",
    options: [
      "1.1",
      "1.0",
      "1.2",
      "0.8"
    ],
    answerIndex: 0,
    explanation: "E(X) = Σ xᵢ P(X = xᵢ) = (0 × 0.2) + (1 × 0.5) + (2 × 0.3) = 0 + 0.5 + 0.6 = 1.1."
  },
  {
    id: "math-07",
    subject: "Mathematics",
    chapter: "Binomial Distribution",
    topic: "Binomial Probability",
    difficulty: "Board",
    marks: 1,
    question: "In 5 independent tosses of a fair coin, the probability of obtaining exactly 3 heads is:",
    options: [
      "5/16",
      "5/32",
      "10/16",
      "1/32"
    ],
    answerIndex: 0,
    explanation: "Here n = 5, p = 1/2, q = 1/2. P(X = 3) = ⁵C₃ (1/2)³ (1/2)² = 10 × (1/32) = 10/32 = 5/16."
  },
  {
    id: "math-08",
    subject: "Mathematics",
    chapter: "Matrices",
    topic: "Singular Matrix",
    difficulty: "Board",
    marks: 1,
    question: "If the 2x2 matrix A = [[k, 2], [3, 4]] is singular, then the value of k is:",
    options: [
      "3/2",
      "8/3",
      "6",
      "12"
    ],
    answerIndex: 0,
    explanation: "A matrix is singular if its determinant is zero: det(A) = (k × 4) - (2 × 3) = 4k - 6 = 0 ⇒ 4k = 6 ⇒ k = 3/2."
  },
  {
    id: "math-09",
    subject: "Mathematics",
    chapter: "Matrices",
    topic: "Adjoint Properties",
    difficulty: "Board",
    marks: 1,
    question: "If A is a non-singular square matrix of order 3 with determinant |A| = 4, then the determinant of its adjoint |adj(A)| is:",
    options: [
      "16",
      "64",
      "4",
      "12"
    ],
    answerIndex: 0,
    explanation: "For a non-singular matrix of order n, |adj(A)| = |A|ⁿ⁻¹. Here n = 3 and |A| = 4, so |adj(A)| = 4³⁻¹ = 4² = 16."
  },
  {
    id: "math-10",
    subject: "Mathematics",
    chapter: "Differentiation",
    topic: "Chain Rule",
    difficulty: "Board",
    marks: 1,
    question: "The derivative dy/dx of y = sin(x² + 5) with respect to x is:",
    options: [
      "2x cos(x² + 5)",
      "cos(x² + 5)",
      "2x sin(x² + 5)",
      "-2x cos(x² + 5)"
    ],
    answerIndex: 0,
    explanation: "By chain rule, d/dx [sin(u)] = cos(u) · (du/dx). Let u = x² + 5 ⇒ du/dx = 2x. Thus dy/dx = 2x cos(x² + 5)."
  },
  {
    id: "math-11",
    subject: "Mathematics",
    chapter: "Indefinite Integration",
    topic: "Standard Integrals",
    difficulty: "Board",
    marks: 1,
    question: "The indefinite integral ∫ dx / (x² + a²) is equal to:",
    options: [
      "(1/a) tan⁻¹(x/a) + C",
      "tan⁻¹(x/a) + C",
      "(1/a) ln|x + a| + C",
      "(1/2a) ln|(x - a)/(x + a)| + C"
    ],
    answerIndex: 0,
    explanation: "Standard integration formula: ∫ dx / (x² + a²) = (1/a) tan⁻¹(x/a) + C."
  },
  {
    id: "math-12",
    subject: "Mathematics",
    chapter: "Differential Equations",
    topic: "Order and Degree",
    difficulty: "Board",
    marks: 1,
    question: "The order and degree of the differential equation [1 + (dy/dx)²]^(3/2) = d²y/dx² are respectively:",
    options: [
      "Order 2, Degree 2",
      "Order 2, Degree 3",
      "Order 1, Degree 3",
      "Order 2, Degree 1"
    ],
    answerIndex: 0,
    explanation: "To find degree, eliminate fractional powers by squaring both sides: [1 + (dy/dx)²]³ = (d²y/dx²)². The highest derivative is d²y/dx² (Order 2), raised to power 2 (Degree 2)."
  }
];


window.FORMULA_SHEET = [
  // ==================== PHYSICS FORMULAS (9 Entries) ====================
  {
    id: "form-phy-01",
    subject: "Physics",
    chapter: "Rotational Dynamics",
    type: "formula",
    title: "Conical Pendulum — Period & String Tension",
    formula: "T = 2π √(L cos θ / g)   |   F_T = mg / cos θ   |   r = L sin θ",
    note: "T = period (seconds), F_T = string tension force (N), L = string length (m), θ = angle with vertical. Vertical height h = L cos θ."
  },
  {
    id: "form-phy-02",
    subject: "Physics",
    chapter: "Rotational Dynamics",
    type: "formula",
    title: "Banked Road — Safety Speed",
    formula: "v_max = √[r g (tan θ + μ) / (1 - μ tan θ)]   |   v_optimum = √(r g tan θ)",
    note: "r = curve radius, θ = banking angle, μ = coefficient of static friction."
  },
  {
    id: "form-phy-03",
    subject: "Physics",
    chapter: "Dual Nature of Radiation and Matter",
    type: "formula",
    title: "Einstein's Photoelectric Equation & Stopping Potential",
    formula: "K_max = hν - Φ₀ = e V₀   |   hν = hν₀ + (1/2)m v_max²",
    note: "K_max = max kinetic energy (J or eV), Φ₀ = hν₀ = work function, V₀ = stopping potential (volts)."
  },
  {
    id: "form-phy-04",
    subject: "Physics",
    chapter: "Dual Nature of Radiation and Matter",
    type: "formula",
    title: "de Broglie Wavelength",
    formula: "λ = h / p = h / √(2m E) = 1.228 / √V nm (for accelerated electron)",
    note: "V = accelerating potential difference in volts. 1.228 nm = 12.27 Å."
  },
  {
    id: "form-phy-05",
    subject: "Physics",
    chapter: "Thermodynamics",
    type: "formula",
    title: "First Law of Thermodynamics (Physics Convention)",
    formula: "ΔU = Q - W   |   Expansion Work: W = +P ΔV",
    note: "In Physics, work done BY the expanding gas on surroundings is POSITIVE (+P ΔV)."
  },
  {
    id: "form-phy-06",
    subject: "Physics",
    chapter: "Thermodynamics",
    type: "formula",
    title: "Carnot Engine Thermal Efficiency",
    formula: "η = 1 - (T_C / T_H) = W / Q_H",
    note: "Temperatures T_C (sink) and T_H (source) MUST be in Kelvin (K = °C + 273.15)."
  },
  {
    id: "form-phy-07",
    subject: "Physics",
    chapter: "Kinetic Theory of Gases and Radiation",
    type: "formula",
    title: "RMS Speed & Pressure of Ideal Gas",
    formula: "v_rms = √(3RT / M) = √(3P / ρ)   |   P = (1/3) ρ v_rms²",
    note: "M = molar mass in kg/mol, R = 8.314 J/mol·K, T = absolute temperature (K)."
  },
  {
    id: "form-phy-08",
    subject: "Physics",
    chapter: "Physical Constants",
    type: "constant",
    title: "Key Fundamental Constants — Physics",
    formula: "h = 6.63 × 10⁻³⁴ J·s   |   e = 1.6 × 10⁻¹⁹ C   |   c = 3.0 × 10⁸ m/s",
    note: "Planck constant (h), Elementary charge (e), Speed of light in vacuum (c)."
  },
  {
    id: "form-phy-09",
    subject: "Physics",
    chapter: "Physical Constants",
    type: "constant",
    title: "Gas & Radiation Constants — Physics",
    formula: "R = 8.314 J/mol·K   |   N_A = 6.022 × 10²³ mol⁻¹   |   σ = 5.67 × 10⁻⁸ W/m²K⁴",
    note: "Universal gas constant (R), Avogadro number (N_A), Stefan-Boltzmann constant (σ)."
  },

  // ==================== CHEMISTRY FORMULAS (9 Entries) ====================
  {
    id: "form-chem-01",
    subject: "Chemistry",
    chapter: "Chemical Thermodynamics",
    type: "formula",
    title: "First Law & Expansion Work (IUPAC Chemistry Convention)",
    formula: "ΔU = q + w   |   Expansion Work: w = -P_ext ΔV",
    note: "In Chemistry (IUPAC), work done ON the system is positive. Expansion (ΔV > 0) gives negative work w."
  },
  {
    id: "form-chem-02",
    subject: "Chemistry",
    chapter: "Chemical Thermodynamics",
    type: "formula",
    title: "Gibbs Free Energy & Spontaneity Condition",
    formula: "ΔG = ΔH - TΔS   |   Spontaneous: ΔG < 0   |   Equilibrium: ΔG = 0",
    note: "ΔH = enthalpy change, ΔS = entropy change, T = temperature in Kelvin."
  },
  {
    id: "form-chem-03",
    subject: "Chemistry",
    chapter: "Electrochemistry",
    type: "formula",
    title: "Nernst Equation (298 K)",
    formula: "E_cell = E°_cell - (0.0592 / n) log₁₀ Q",
    note: "n = number of moles of electrons transferred, Q = reaction quotient."
  },
  {
    id: "form-chem-04",
    subject: "Chemistry",
    chapter: "Electrochemistry",
    type: "formula",
    title: "Kohlrausch's Law of Independent Migration",
    formula: "∧°_m = x λ°_+ + y λ°_-",
    note: "Applies at infinite dilution for electrolyte A_x B_y."
  },
  {
    id: "form-chem-05",
    subject: "Chemistry",
    chapter: "Electrochemistry",
    type: "formula",
    title: "Faraday's Laws of Electrolysis",
    formula: "m = Z I t = (M / (n F)) I t",
    note: "F = Faraday constant = 96485 C/mol ≈ 96500 C/mol. Z = Electrochemical equivalent."
  },
  {
    id: "form-chem-06",
    subject: "Chemistry",
    chapter: "Chemical Kinetics",
    type: "formula",
    title: "First-Order Reaction Integrated Rate Law & Half-Life",
    formula: "k = (2.303 / t) log₁₀([A]₀ / [A])   |   t₁/₂ = 0.693 / k",
    note: "[A]₀ = initial concentration, [A] = concentration at time t. Half-life is independent of [A]₀."
  },
  {
    id: "form-chem-07",
    subject: "Chemistry",
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
    type: "reaction",
    title: "Cannizzaro Reaction (No α-Hydrogen)",
    formula: "2 HCHO + 50% NaOH → HCOONa + CH₃OH",
    note: "Disproportionation reaction of non-enolizable aldehydes yielding a carboxylate salt and an alcohol."
  },
  {
    id: "form-chem-08",
    subject: "Chemistry",
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
    type: "reaction",
    title: "Tollens' Silver Mirror Test",
    formula: "R-CHO + 2[Ag(NH₃)₂]⁺ + 3OH⁻ → R-COO⁻ + 2Ag↓ (Silver Mirror) + 4NH₃ + 2H₂O",
    note: "Aldehydes reduce Tollens' reagent to metallic silver mirror; ketones do not react."
  },
  {
    id: "form-chem-09",
    subject: "Chemistry",
    chapter: "Physical Constants",
    type: "constant",
    title: "Key Electrochemical & Gas Constants — Chemistry",
    formula: "F = 96485 C/mol ≈ 96500 C/mol   |   R = 8.314 J/mol·K = 0.0821 L·atm/mol·K",
    note: "Faraday constant F = charge of 1 mole of electrons."
  },

  // ==================== MATHEMATICS FORMULAS & TRUTH TABLES (9 Entries) ====================
  {
    id: "form-math-01",
    subject: "Mathematics",
    chapter: "Mathematical Logic",
    type: "truth-table",
    title: "Truth Table — Conditional (p → q) & Negation ¬(p → q)",
    formula: "p | q | p → q | ¬(p → q) [p ∧ ¬q]\nT | T |   T   |      F\nT | F |   F   |      T\nF | T |   T   |      F\nF | F |   T   |      F",
    note: "Conditional p → q is FALSE only when p is True and q is False. Negation ¬(p → q) is logically equivalent to (p ∧ ¬q)."
  },
  {
    id: "form-math-02",
    subject: "Mathematics",
    chapter: "Mathematical Logic",
    type: "formula",
    title: "Logic Laws, De Morgan & Contrapositive",
    formula: "(p → q) ≡ (¬p ∨ q)  |  ¬(p ∧ q) ≡ ¬p ∨ ¬q  |  Contrapositive: ¬q → ¬p",
    note: "Converse is q → p; Inverse is ¬p → ¬q. Contrapositive ¬q → ¬p is logically equivalent to original p → q."
  },
  {
    id: "form-math-03",
    subject: "Mathematics",
    chapter: "Binomial Distribution",
    type: "formula",
    title: "Binomial Distribution — Probability, Mean & Variance",
    formula: "P(X = r) = ⁿC_r p^r q^(n-r)   |   E(X) = np   |   Var(X) = npq",
    note: "n = number of independent trials, p = probability of success, q = 1 - p."
  },
  {
    id: "form-math-04",
    subject: "Mathematics",
    chapter: "Probability Distributions",
    type: "formula",
    title: "Discrete Random Variable — Expectation & Variance",
    formula: "Σ p_i = 1   |   E(X) = Σ x_i p_i   |   Var(X) = E(X²) - [E(X)]²",
    note: "Standard Deviation σ = √[Var(X)]."
  },
  {
    id: "form-math-05",
    subject: "Mathematics",
    chapter: "Matrices",
    type: "formula",
    title: "Matrix Inversion & Adjoint Properties",
    formula: "A · adj(A) = |A| I   |   |adj(A)| = |A|^(n-1)   |   A⁻¹ = (1 / |A|) adj(A)",
    note: "Inverse A⁻¹ exists if and only if |A| ≠ 0 (non-singular matrix)."
  },
  {
    id: "form-math-06",
    subject: "Mathematics",
    chapter: "Indefinite Integration",
    type: "formula",
    title: "Standard Integration Formulas",
    formula: "∫ dx/(x² + a²) = (1/a) tan⁻¹(x/a) + C   |   ∫ dx/√(a² - x²) = sin⁻¹(x/a) + C",
    note: "Remember to divide by coefficient of x when integrating f(ax + b)."
  },
  {
    id: "form-math-07",
    subject: "Mathematics",
    chapter: "Indefinite Integration",
    type: "formula",
    title: "Integration by Parts & Exponential Special Integral",
    formula: "∫ u v dx = u ∫ v dx - ∫ [u' ∫ v dx] dx   |   ∫ e^x [f(x) + f'(x)] dx = e^x f(x) + C",
    note: "Use LIATE rule to choose u: Logarithmic, Inverse trig, Algebraic, Trigonometric, Exponential."
  },
  {
    id: "form-math-08",
    subject: "Mathematics",
    chapter: "Differentiation",
    type: "formula",
    title: "Standard Derivatives & Chain Rule",
    formula: "d/dx[sin x] = cos x  |  d/dx[tan⁻¹ x] = 1/(1+x²)  |  d/dx[a^x] = a^x ln a",
    note: "Chain Rule: dy/dx = (dy/du) · (du/dx)."
  },
  {
    id: "form-math-09",
    subject: "Mathematics",
    chapter: "Differential Equations",
    type: "formula",
    title: "Order & Degree Rules",
    formula: "Order = highest derivative present   |   Degree = exponent of highest derivative",
    note: "Degree is determined ONLY after making the differential equation free from radicals and fraction exponents of derivatives."
  }
];
