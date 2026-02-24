const flashcards = [
  {
    title: "Variable Types",
    front: "How do you classify a variable as quantitative vs qualitative?",
    back: "Ask: is this a measurement/count or a label? Counts/measurements are quantitative; labels are qualitative. Example: monthly sales ($) is quantitative, product category is qualitative."
  },
  {
    title: "Discrete vs Continuous",
    front: "What is the fastest rule for discrete vs continuous?",
    back: "If you count whole units, it is discrete (number of returns). If values can be any point on a scale, it is continuous (delivery time, cost, weight)."
  },
  {
    title: "Nominal vs Ordinal",
    front: "What separates nominal and ordinal categories?",
    back: "Ordinal categories have rank order (low, medium, high). Nominal categories are labels with no ranking (region, department, car type)."
  },
  {
    title: "Boxplot Read Order",
    front: "What order should students use when reading a boxplot?",
    back: "Read min, Q1, median, Q3, max. IQR = Q3 - Q1 (box length). Compare medians for center; compare IQRs for spread."
  },
  {
    title: "Boxplot Outliers",
    front: "How do you check outliers from quartiles?",
    back: "Lower fence = Q1 - 1.5*IQR, upper fence = Q3 + 1.5*IQR. Points outside fences are potential outliers."
  },
  {
    title: "Histogram Shape",
    front: "How can students identify skew quickly?",
    back: "Tail direction shows skew: right tail -> positive skew, left tail -> negative skew. Bell-shaped is roughly symmetric and unimodal."
  },
  {
    title: "Skew and Mean/Median",
    front: "How are mean and median related to skew?",
    back: "Right-skewed: mean > median. Left-skewed: mean < median. Symmetric: mean is about median."
  },
  {
    title: "Z-Score Meaning",
    front: "What exactly does a z-score represent?",
    back: "z = (x - mu)/sigma. It is the number of standard deviations a value is above (+) or below (-) the mean."
  },
  {
    title: "Z-Score Comparison",
    front: "Why use z-scores in business comparisons?",
    back: "Z-scores standardize different scales, so you can compare performance fairly across metrics (for example sales vs call volume)."
  },
  {
    title: "Correlation Coefficient r",
    front: "How should r be interpreted?",
    back: "Sign gives direction (+/-), |r| gives linear strength. Near 1 strong positive, near -1 strong negative, near 0 weak linear relation."
  },
  {
    title: "Correlation Caution",
    front: "What common mistake happens with correlation?",
    back: "Correlation does not prove causation. Also, r only measures linear association, so curved patterns can still have strong relationship with small |r|."
  },
  {
    title: "Empirical Rule",
    front: "When can 68-95-99.7 be applied?",
    back: "Use only for bell-shaped distributions: about 68% in mu +/- 1 sigma, 95% in mu +/- 2 sigma, 99.7% in mu +/- 3 sigma."
  },
  {
    title: "Empirical Rule Tails",
    front: "What tail percentages are useful for fast exam answers?",
    back: "About 16% above mu+1 sigma, 2.5% above mu+2 sigma, and 0.15% above mu+3 sigma (same on lower tail by symmetry)."
  },
  {
    title: "Chebyshev Theorem",
    front: "When should Chebyshev be used?",
    back: "Use for any distribution when shape is unknown. Minimum within k standard deviations is 1 - 1/k^2, where k > 1."
  },
  {
    title: "Chebyshev Workflow",
    front: "How do students choose k in a bound question?",
    back: "Compute k = distance from mean / sigma, then apply 1 - 1/k^2. Example: if bounds are mu +/- 2 sigma, minimum is 1 - 1/4 = 75%."
  },
  {
    title: "Frequency Tables",
    front: "How do you build relative and cumulative frequency?",
    back: "Relative frequency = class frequency / total n. Cumulative frequency = running sum by class order."
  },
  {
    title: "Class Midpoint",
    front: "How is class midpoint calculated in grouped data?",
    back: "Midpoint = (lower class limit + upper class limit) / 2. Example: 240-249 midpoint is 244.5."
  },
  {
    title: "Balls Sample Space",
    front: "For two draws of white/yellow balls, what is the sample space?",
    back: "With ordered draws: {WW, WY, YW, YY}. This helps compute events like at least one yellow or exactly one white."
  },
  {
    title: "Balls: Replacement Rule",
    front: "What changes with and without replacement?",
    back: "With replacement: probabilities stay the same each draw (independent). Without replacement: probabilities change after first draw."
  },
  {
    title: "Balls: Two-Draw Setup",
    front: "What is a fast setup for two-draw ball probabilities?",
    back: "Use branch multiplication: P(first outcome) x P(second outcome | first). Add branches if event has multiple paths."
  },
  {
    title: "Contingency Table Precision",
    front: "Most common contingency-table error?",
    back: "Wrong denominator. Joint probability uses grand total; row/column conditional probability uses the conditioned row/column total."
  },
  {
    title: "Exam Strategy",
    front: "What quick routine helps avoid careless mistakes?",
    back: "1) Identify topic. 2) Write formula before computing. 3) Check denominator. 4) Sanity-check result range (0-1 for probability, signs for z)."
  },
];

const FIG = {
  boxplotRoles: `
    <img class="question-figure figure-boxplot" src="assets/original/fig-boxplot.png" alt="Original boxplot from the practice problems" />
  `,
  histogramSkew: `
    <img class="question-figure figure-histogram" src="assets/original/fig-histogram.png" alt="Original histogram figure from the practice problems" />
  `,
  scatterCorr: `
    <img class="question-figure figure-scatter" src="assets/original/fig-scatter.png" alt="Original scatterplot set from the practice problems" />
  `,
  inspectionTable: `
    <img class="question-figure figure-inspection" src="assets/original/fig-inspection-table.png" alt="Original contingency table from the practice problems" />
  `,
  groceryTable: `
    <img class="question-figure figure-grocery" src="assets/original/fig-grocery-table.png" alt="Original grocery frequency table from the practice problems" />
  `,
  gradeRelative: `
    <img class="question-figure figure-grade" src="assets/original/fig-grade-table.png" alt="Original grade relative-frequency table from the practice problems" />
  `
};

const quizBank = [
  {
    type: "mcq",
    question: "t-shirt size (S, M, L, XL) is best classified as:",
    options: ["Quantitative continuous", "Qualitative ordinal", "Quantitative discrete", "Qualitative nominal"],
    answer: 1,
    explanation: "Size labels are categories with order, so qualitative ordinal."
  },
  {
    type: "mcq",
    question: "distance from home to school is usually:",
    options: ["Qualitative nominal", "Quantitative continuous", "Quantitative discrete", "Qualitative ordinal"],
    answer: 1,
    explanation: "Distance is measured on a continuous scale."
  },
  {
    type: "mcq",
    question: "number of votes per candidate is:",
    options: ["Quantitative discrete", "Qualitative nominal", "Quantitative continuous", "Qualitative ordinal"],
    answer: 0,
    explanation: "Votes are counted, so quantitative discrete."
  },
  {
    type: "mcq",
    question: "movie ratings (G, PG, PG-13, R) are:",
    options: ["Qualitative nominal", "Quantitative discrete", "Qualitative ordinal", "Quantitative continuous"],
    answer: 2,
    explanation: "Ratings are categories with order."
  },
  {
    type: "mcq",
    question: "car type (SUV, sedan, etc.) is:",
    options: ["Qualitative nominal", "Qualitative ordinal", "Quantitative discrete", "Quantitative continuous"],
    answer: 0,
    explanation: "No ranking exists among car types, so nominal."
  },
  {
    type: "mcq",
    question: "In the accident-role boxplot question, the youngest person was in which role?",
    figureHtml: FIG.boxplotRoles,
    options: ["Driver", "Pedestrian", "Passenger", "Cyclist"],
    answer: 2,
    explanation: "From the review key, Passenger involved the youngest person."
  },
  {
    type: "mcq",
    question: "In the accident-role boxplot question, which role had the highest median age?",
    figureHtml: FIG.boxplotRoles,
    options: ["Passenger", "Driver", "Pedestrian", "Cyclist"],
    answer: 2,
    explanation: "From the review key, Pedestrian had the highest median age."
  },
  {
    type: "mcq",
    question: "In the accident-role boxplot question, which role had the smallest IQR?",
    figureHtml: FIG.boxplotRoles,
    options: ["Passenger", "Pedestrian", "Driver", "Cyclist"],
    answer: 0,
    explanation: "From the review key, Passenger had the smallest IQR."
  },
  {
    type: "mcq",
    question: "For two draws with replacement from 10 white and 7 yellow balls, sample space is:",
    options: ["{WW, WY, YW, YY}", "{W, Y}", "{WW, YY}", "{WY, YW}"],
    answer: 0,
    explanation: "Two ordered draws with colors W and Y gives four outcomes."
  },
  {
    type: "mcq",
    question: "With replacement from 10 white and 7 yellow, P(YY) equals:",
    options: ["7/17", "(7/17)^2", "7/17 x 10/17", "2 x 7/17"],
    answer: 1,
    explanation: "Replacement makes independent draws, so multiply 7/17 by 7/17."
  },
  {
    type: "mcq",
    question: "From 10 white, 7 yellow, 3 pink balls, P(White or Yellow) is:",
    options: ["0.15", "0.70", "0.85", "1.00"],
    answer: 2,
    explanation: "(10 + 7) / 20 = 17/20 = 0.85."
  },
  {
    type: "mcq",
    question: "From 10 white, 7 yellow, 3 pink balls, P(not Pink) is:",
    options: ["0.15", "0.85", "0.30", "0.70"],
    answer: 1,
    explanation: "1 - P(Pink) = 1 - 3/20 = 0.85."
  },
  {
    type: "mcq",
    question: "Without replacement from 20 balls with 10 white, P(WW) is:",
    options: ["10/20 x 10/20", "10/20 x 9/19", "9/19 x 9/19", "10/19 x 9/18"],
    answer: 1,
    explanation: "After one white, 9 white remain out of 19."
  },
  {
    type: "mcq",
    question: "A histogram with a long right tail is:",
    figureHtml: FIG.histogramSkew,
    options: ["Symmetric", "Positively skewed", "Negatively skewed", "Uniform"],
    answer: 1,
    explanation: "Long right tail indicates positive skew."
  },
  {
    type: "mcq",
    question: "A histogram with a long left tail is:",
    figureHtml: FIG.histogramSkew,
    options: ["Symmetric", "Positively skewed", "Negatively skewed", "Bimodal"],
    answer: 2,
    explanation: "Long left tail indicates negative skew."
  },
  {
    type: "mcq",
    question: "If r is close to 0, the linear association is usually:",
    options: ["Strong positive", "Strong negative", "Weak", "Perfect"],
    answer: 2,
    explanation: "r near 0 implies weak linear relationship."
  },
  {
    type: "mcq",
    question: "If r = -0.944, this indicates:",
    figureHtml: FIG.scatterCorr,
    options: ["Strong positive linear", "Strong negative linear", "No linear association", "Perfect positive"],
    answer: 1,
    explanation: "Large negative magnitude means strong negative linear association."
  },
  {
    type: "mcq",
    question: "For bell-shaped data, approximately 95% is in:",
    options: ["mu +/- 1 sigma", "mu +/- 2 sigma", "mu +/- 3 sigma", "mu +/- 4 sigma"],
    answer: 1,
    explanation: "Empirical rule: 95% corresponds to mu +/- 2 sigma."
  },
  {
    type: "mcq",
    question: "Given mean 120 and sigma 10, percent between 90 and 150 is closest to:",
    options: ["68%", "95%", "99.7%", "75%"],
    answer: 2,
    explanation: "90 and 150 are +/-3 sigma from mean 120."
  },
  {
    type: "mcq",
    question: "Given mean 120 and sigma 10, percent less than 90 is approximately:",
    options: ["16%", "2.5%", "0.15%", "50%"],
    answer: 2,
    explanation: "Less than mu - 3 sigma is about 0.15%."
  },
  {
    type: "mcq",
    question: "Given mean 120 and sigma 10, percent greater than 130 is approximately:",
    options: ["34%", "16%", "2.5%", "84%"],
    answer: 1,
    explanation: "130 is mu + 1 sigma; upper tail is about 16%."
  },
  {
    type: "mcq",
    question: "In the 630-unit inspection table, number of failed units is:",
    figureHtml: FIG.inspectionTable,
    options: ["72", "88", "129", "168"],
    answer: 1,
    explanation: "Fail total = 16 + 46 + 26 = 88."
  },
  {
    type: "mcq",
    question: "In the same table, units inspected by high-experience inspectors is:",
    figureHtml: FIG.inspectionTable,
    options: ["103", "129", "152", "287"],
    answer: 1,
    explanation: "High column total = 103 + 26 = 129."
  },
  {
    type: "mcq",
    question: "Proportion inspected by low-experience inspectors is:",
    figureHtml: FIG.inspectionTable,
    options: ["168/630", "46/630", "129/630", "88/630"],
    answer: 0,
    explanation: "Low total = 152 + 16 = 168, so proportion 168/630."
  },
  {
    type: "mcq",
    question: "Proportion with medium experience and fail is:",
    figureHtml: FIG.inspectionTable,
    options: ["46/333", "46/88", "46/630", "46/287"],
    answer: 2,
    explanation: "Question asks out of all units, so use grand total 630."
  },
  {
    type: "mcq",
    question: "If 60% do homework and 80% of those do well, P(Homework and Well) is:",
    options: ["0.12", "0.48", "0.56", "0.68"],
    answer: 1,
    explanation: "0.60 x 0.80 = 0.48."
  },
  {
    type: "mcq",
    question: "Using the same homework data, P(Well) equals:",
    options: ["0.48", "0.56", "0.68", "0.80"],
    answer: 1,
    explanation: "0.8(0.6) + 0.2(0.4) = 0.48 + 0.08 = 0.56."
  },
  {
    type: "mcq",
    question: "Using the same homework data, P(Homework or Well) equals:",
    options: ["0.48", "0.56", "0.60", "0.68"],
    answer: 3,
    explanation: "P(H) + P(W) - P(H and W) = 0.60 + 0.56 - 0.48 = 0.68."
  },
  {
    type: "mcq",
    question: "Events A and B are mutually exclusive when:",
    options: ["P(A union B)=1", "P(A intersection B)=0", "P(A|B)=1", "P(A)=P(B)"],
    answer: 1,
    explanation: "Mutually exclusive means no overlap."
  },
  {
    type: "mcq",
    question: "Events A and B are independent when:",
    options: ["P(A intersection B)=P(A)P(B)", "P(A intersection B)=0", "P(A union B)=1", "P(A|B)=1"],
    answer: 0,
    explanation: "That is the core independence rule."
  },
  {
    type: "mcq",
    question: "Probability of neither A nor B is:",
    options: ["1 - P(A union B)", "1 - P(A intersection B)", "P(A)+P(B)", "P(A|B)"],
    answer: 0,
    explanation: "Neither is complement of union."
  },
  {
    type: "mcq",
    question: "If relative frequency is 0.40 and total observations are 100, frequency is:",
    figureHtml: FIG.gradeRelative,
    options: ["4", "40", "60", "400"],
    answer: 1,
    explanation: "0.40 x 100 = 40."
  },
  {
    type: "mcq",
    question: "Class midpoint of interval 240-249 is:",
    figureHtml: FIG.groceryTable,
    options: ["244.5", "245", "244", "249.5"],
    answer: 0,
    explanation: "(240 + 249) / 2 = 244.5."
  },
  {
    type: "mcq",
    question: "If class frequency is 3 out of 18, relative frequency is closest to:",
    figureHtml: FIG.groceryTable,
    options: ["0.056", "0.111", "0.167", "0.333"],
    answer: 2,
    explanation: "3/18 = 0.1667, rounded to 0.167."
  },
  {
    type: "mcq",
    question: "Cumulative frequency for a class equals:",
    figureHtml: FIG.groceryTable,
    options: ["Class midpoint", "Running total up to that class", "Relative frequency", "Highest frequency"],
    answer: 1,
    explanation: "It is the sum of all frequencies through that class."
  },

  {
    type: "short",
    kind: "numeric",
    question: "Business Z-Score: A store has monthly mean sales of 120 (thousand dollars) with sigma = 10. This month it sold 140. Enter z to 2 decimals.",
    prompt: "Enter only a number (example: 1.25)",
    answers: [2.0],
    tolerance: 0.01,
    displayAnswer: "2.00",
    explanation: "z = (140 - 120) / 10 = 2.00"
  },
  {
    type: "short",
    kind: "numeric",
    question: "Business Z-Score: A call center has mean daily tickets 500 with sigma = 50. Today is 560. Enter z.",
    prompt: "Enter only a number",
    answers: [1.2],
    tolerance: 0.01,
    displayAnswer: "1.20",
    explanation: "z = (560 - 500) / 50 = 1.20"
  },
  {
    type: "short",
    kind: "text",
    question: "Business Z-Score Comparison: Region A has z = 1.10 in revenue growth, Region B has z = 1.45. Which region performed better relative to its own market?",
    prompt: "Type: Region A or Region B",
    answers: ["region b", "b"],
    displayAnswer: "Region B",
    explanation: "Higher z means stronger performance relative to its own distribution."
  },
  {
    type: "short",
    kind: "pair",
    question: "Empirical Rule (Business): Weekly demand is bell-shaped with mean 120 units and sigma = 10. Enter the middle 95% cutoffs as lower,upper.",
    prompt: "Format: number,number",
    pair: [100, 140],
    tolerance: 0.01,
    displayAnswer: "100, 140",
    explanation: "Middle 95% is mu +/- 2 sigma."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Empirical Rule (Business): For a bell-shaped profit distribution, what percent is above mu + 1 sigma?",
    prompt: "Enter percent value only (for example 16)",
    answers: [16, 15.87],
    tolerance: 0.5,
    displayAnswer: "about 16%",
    explanation: "Upper tail beyond +1 sigma is approximately 16%."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Empirical Rule (Business): For bell-shaped order size data, what percent is below mu - 2 sigma?",
    prompt: "Enter percent value only",
    answers: [2.5],
    tolerance: 0.2,
    displayAnswer: "about 2.5%",
    explanation: "Total outside +/-2 sigma is 5%, split into 2.5% per tail."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Chebyshev (Business): Delivery times are not bell-shaped, mean 40 min and sigma 10 min. At least what percent are between 20 and 60?",
    prompt: "Enter percent value only",
    answers: [75],
    tolerance: 0.2,
    displayAnswer: "75%",
    explanation: "20 to 60 is mu +/- 2 sigma, so at least 1 - 1/4 = 75%."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Chebyshev (Business): Service score mean is 75 with sigma 5. At least what percent is between 60 and 90?",
    prompt: "Enter percent value only",
    answers: [88.89, 88.9],
    tolerance: 0.3,
    displayAnswer: "about 88.9%",
    explanation: "Range is mu +/- 3 sigma, so at least 1 - 1/9 = 88.9%."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Chebyshev setup (Business): For revenue x = 170, mean = 120, sigma = 10. What is k = |x - mean| / sigma?",
    prompt: "Enter only a number",
    answers: [5],
    tolerance: 0.01,
    displayAnswer: "5",
    explanation: "k = |170 - 120| / 10 = 5."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Chebyshev (Business): If k = 4, minimum percent within mu +/- k sigma is what?",
    prompt: "Enter percent value only",
    answers: [93.75],
    tolerance: 0.2,
    displayAnswer: "93.75%",
    explanation: "1 - 1/16 = 15/16 = 93.75%."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Practice-style probability: With replacement from 10 white and 7 yellow balls, enter P(YY) as decimal to 4 places.",
    prompt: "Enter decimal (example: 0.1234)",
    answers: [0.1696],
    tolerance: 0.001,
    displayAnswer: "0.1696",
    explanation: "(7/17) x (7/17) = 0.1696"
  },
  {
    type: "short",
    kind: "numeric",
    question: "Contingency short answer: In the 630-unit table, what is the proportion inspected by medium-experience and failed units?",
    figureHtml: FIG.inspectionTable,
    prompt: "Enter decimal (example: 0.073)",
    answers: [46 / 630, 0.0730],
    tolerance: 0.005,
    displayAnswer: "46/630 = 0.073",
    explanation: "Use the grand total as denominator because question asks proportion of all units."
  },
  {
    type: "mcq",
    question: "In the 10 white, 7 yellow, 3 pink bin, P(no pink in two draws without replacement) is closest to:",
    options: ["0.716", "0.850", "0.300", "0.268"],
    answer: 0,
    explanation: "(17/20) x (16/19) = 0.7158."
  },
  {
    type: "mcq",
    question: "In the same bin, P(exactly one pink in two draws without replacement) is closest to:",
    options: ["0.150", "0.268", "0.716", "0.300"],
    answer: 1,
    explanation: "P(P then non-P) + P(non-P then P) = 0.2684."
  },
  {
    type: "mcq",
    question: "Given mean 120 and sigma 10, middle 68% cutoffs are:",
    options: ["100 and 140", "110 and 130", "90 and 150", "80 and 160"],
    answer: 1,
    explanation: "Middle 68% is mu +/- 1 sigma."
  },
  {
    type: "mcq",
    question: "Chebyshev with k = 2.5 guarantees at least what percent within mu +/- 2.5 sigma?",
    options: ["75%", "84%", "88.9%", "95%"],
    answer: 1,
    explanation: "1 - 1/(2.5^2) = 1 - 0.16 = 0.84."
  },
  {
    type: "mcq",
    question: "From the homework problem: P(not Homework and Well) equals:",
    options: ["0.08", "0.48", "0.56", "0.20"],
    answer: 0,
    explanation: "P(not H) x P(Well|not H) = 0.4 x 0.2 = 0.08."
  },
  {
    type: "mcq",
    question: "In the 630-unit inspection table, P(Fail | Medium experience) is:",
    figureHtml: FIG.inspectionTable,
    options: ["46/630", "46/333", "46/88", "46/129"],
    answer: 1,
    explanation: "Conditioning on medium experience uses the medium column total, 287 + 46 = 333."
  },
  {
    type: "mcq",
    question: "In the same table, P(High experience | Fail) is:",
    figureHtml: FIG.inspectionTable,
    options: ["26/129", "26/630", "26/88", "103/630"],
    answer: 2,
    explanation: "Conditioning on fail uses fail total 88."
  },
  {
    type: "mcq",
    question: "In the grade relative-frequency table (A 0.40, B 0.40, C 0.10, D 0.05, F 0.05) with 100 students, C frequency is:",
    figureHtml: FIG.gradeRelative,
    options: ["5", "10", "40", "50"],
    answer: 1,
    explanation: "0.10 x 100 = 10."
  },
  {
    type: "mcq",
    question: "For grocery class intervals with frequencies (1,3,1,1,2,1,3,2,3,1), cumulative frequency through 260-269 is:",
    figureHtml: FIG.groceryTable,
    options: ["4", "5", "6", "8"],
    answer: 2,
    explanation: "1 + 3 + 1 + 1 = 6."
  },
  {
    type: "mcq",
    question: "Using the same grocery table, cumulative relative frequency through 270-279 is closest to:",
    figureHtml: FIG.groceryTable,
    options: ["0.279", "0.335", "0.446", "0.502"],
    answer: 2,
    explanation: "0.056 + 0.167 + 0.056 + 0.056 + 0.111 = 0.446."
  },
  {
    type: "mcq",
    question: "Which condition is enough to confirm A and B are independent?",
    options: ["P(A intersection B)=0", "P(A|B)=P(A)", "P(A union B)=1", "P(A)=P(B)"],
    answer: 1,
    explanation: "A key independence check is P(A|B)=P(A)."
  },
  {
    type: "mcq",
    question: "Number of weekly customer complaints is usually:",
    options: ["Qualitative nominal", "Quantitative continuous", "Quantitative discrete", "Qualitative ordinal"],
    answer: 2,
    explanation: "Complaints are count data."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Practice-style probability: Enter P(WW) for two draws without replacement from 10 white out of 20 balls as a decimal.",
    prompt: "Enter decimal (example: 0.2368)",
    answers: [10 / 20 * 9 / 19, 0.2368, 0.24],
    tolerance: 0.01,
    displayAnswer: "0.2368 (about 0.24)",
    explanation: "(10/20) x (9/19) = 0.2368."
  },
  {
    type: "short",
    kind: "pair",
    question: "Empirical Rule (Business): A process has mean 75 and sigma 5. Enter the middle 68% cutoffs as lower,upper.",
    prompt: "Format: number,number",
    pair: [70, 80],
    tolerance: 0.01,
    displayAnswer: "70, 80",
    explanation: "Middle 68% is mu +/- 1 sigma."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Chebyshev (Business): If k = 2.5, what is the minimum percent within mu +/- k sigma?",
    prompt: "Enter percent value only",
    answers: [84],
    tolerance: 0.3,
    displayAnswer: "84%",
    explanation: "1 - 1/(2.5^2) = 84%."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Contingency short answer: Using the inspection table, enter P(Fail | Medium experience) as a decimal.",
    figureHtml: FIG.inspectionTable,
    prompt: "Enter decimal (example: 0.138)",
    answers: [46 / 333, 0.138],
    tolerance: 0.01,
    displayAnswer: "46/333 = 0.138",
    explanation: "Condition on medium experience; divide by 333."
  },
  {
    type: "short",
    kind: "outcome_set",
    question: "Sample space short answer: Two draws with replacement from white/yellow balls. Type all outcomes in any order.",
    prompt: "Example format: WW, WY, YW, YY",
    displayAnswer: "WW, WY, YW, YY",
    explanation: "Two ordered draws from {W, Y} yield four outcomes."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Homework probability short answer: Enter P(Homework | Well) from the homework data.",
    prompt: "Enter decimal (example: 0.857)",
    answers: [0.48 / 0.56, 0.8571],
    tolerance: 0.01,
    displayAnswer: "0.857",
    explanation: "P(H|W) = P(H and W) / P(W) = 0.48 / 0.56."
  },
  {
    type: "mcq",
    question: "Customer loyalty tier (Bronze, Silver, Gold, Platinum) is best classified as:",
    options: ["Qualitative nominal", "Qualitative ordinal", "Quantitative discrete", "Quantitative continuous"],
    answer: 1,
    explanation: "The categories have a natural order, so this is qualitative ordinal."
  },
  {
    type: "mcq",
    question: "Monthly electricity bill amount (in USD) is usually:",
    options: ["Quantitative continuous", "Quantitative discrete", "Qualitative nominal", "Qualitative ordinal"],
    answer: 0,
    explanation: "Dollar amounts are measured on a scale and can include decimals."
  },
  {
    type: "mcq",
    question: "Number of warranty claims filed this week is:",
    options: ["Quantitative discrete", "Quantitative continuous", "Qualitative ordinal", "Qualitative nominal"],
    answer: 0,
    explanation: "Claims are counted in whole numbers."
  },
  {
    type: "mcq",
    question: "Department name (Sales, HR, Finance, IT) is:",
    options: ["Qualitative ordinal", "Quantitative discrete", "Qualitative nominal", "Quantitative continuous"],
    answer: 2,
    explanation: "Department names are categories with no ranking."
  },
  {
    type: "mcq",
    question: "Sales pipeline stage (Lead, Contacted, Proposal, Won) is:",
    options: ["Qualitative nominal", "Qualitative ordinal", "Quantitative discrete", "Quantitative continuous"],
    answer: 1,
    explanation: "Pipeline stages are ordered categories."
  },
  {
    type: "mcq",
    question: "A campaign has P(Click)=0.30 and P(Purchase | Click)=0.20. What is P(Click and Purchase)?",
    options: ["0.06", "0.10", "0.20", "0.50"],
    answer: 0,
    explanation: "P(C and P) = P(C) x P(P|C) = 0.30 x 0.20 = 0.06."
  },
  {
    type: "mcq",
    question: "Using the same campaign data plus P(Purchase | No Click)=0.01, what is overall P(Purchase)?",
    options: ["0.030", "0.060", "0.067", "0.130"],
    answer: 2,
    explanation: "Total probability: 0.30(0.20) + 0.70(0.01) = 0.06 + 0.007 = 0.067."
  },
  {
    type: "mcq",
    question: "If A and B are mutually exclusive with P(A)=0.18 and P(B)=0.27, then P(A union B) is:",
    options: ["0.09", "0.45", "0.63", "0.486"],
    answer: 1,
    explanation: "For mutually exclusive events, union is the sum: 0.18 + 0.27 = 0.45."
  },
  {
    type: "mcq",
    question: "If A and B are independent with P(A)=0.40 and P(B)=0.25, then P(A intersection B) is:",
    options: ["0.10", "0.15", "0.25", "0.65"],
    answer: 0,
    explanation: "Independent events use multiplication: 0.40 x 0.25 = 0.10."
  },
  {
    type: "mcq",
    question: "In a bell-shaped distribution with mean 50 and sigma 5, about what percent is greater than 60?",
    options: ["16%", "2.5%", "0.15%", "34%"],
    answer: 1,
    explanation: "60 is mu + 2 sigma, so upper tail is about 2.5%."
  },
  {
    type: "mcq",
    question: "In the same distribution, about what percent is between 45 and 55?",
    options: ["68%", "95%", "99.7%", "50%"],
    answer: 0,
    explanation: "45 to 55 is mu +/- 1 sigma, which is about 68%."
  },
  {
    type: "mcq",
    question: "Chebyshev's theorem with k = 3 guarantees at least what percent within mu +/- 3 sigma?",
    options: ["75%", "84%", "88.9%", "95%"],
    answer: 2,
    explanation: "1 - 1/9 = 8/9 = 88.9%."
  },
  {
    type: "mcq",
    question: "A process is not bell-shaped, with mean 200 and sigma 30. Minimum percent between 140 and 260 is:",
    options: ["50%", "68%", "75%", "88.9%"],
    answer: 2,
    explanation: "140 to 260 is mu +/- 2 sigma, so Chebyshev gives at least 1 - 1/4 = 75%."
  },
  {
    type: "mcq",
    question: "Ad spend class frequencies are 4, 7, 9, 5. Cumulative frequency through the 3rd class is:",
    options: ["11", "16", "20", "25"],
    answer: 2,
    explanation: "4 + 7 + 9 = 20."
  },
  {
    type: "mcq",
    question: "If a defect category has frequency 18 out of 120 units, its relative frequency is:",
    options: ["0.12", "0.15", "0.18", "0.24"],
    answer: 1,
    explanation: "18/120 = 0.15."
  },
  {
    type: "mcq",
    question: "Supplier X handled 120 shipments and 36 were late. P(Late | X) is:",
    options: ["0.18", "0.22", "0.30", "0.36"],
    answer: 2,
    explanation: "Conditional rate is 36/120 = 0.30."
  },
  {
    type: "mcq",
    question: "Supplier X handled 120 shipments (36 late), supplier Y handled 80 shipments (8 late). Overall late rate is:",
    options: ["0.18", "0.22", "0.30", "0.44"],
    answer: 1,
    explanation: "Total late = 36 + 8 = 44 out of 200 total, so 44/200 = 0.22."
  },
  {
    type: "mcq",
    question: "Analyst A: mean 80, sigma 10, value 95. Analyst B: mean 200, sigma 20, value 225. Who is relatively further above mean?",
    options: ["Analyst A", "Analyst B", "Same relative position", "Cannot determine"],
    answer: 0,
    explanation: "z_A = (95-80)/10 = 1.5 and z_B = (225-200)/20 = 1.25, so Analyst A is further above mean."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Business Z-Score: A call center's mean daily tickets is 420 with sigma 60. Today is 510. Enter z.",
    prompt: "Enter only a number",
    answers: [1.5],
    tolerance: 0.01,
    displayAnswer: "1.50",
    explanation: "z = (510 - 420) / 60 = 1.50."
  },
  {
    type: "short",
    kind: "pair",
    question: "Empirical Rule (Operations): Mean package weight is 200g with sigma 25g. Enter the middle 95% cutoffs as lower,upper.",
    prompt: "Format: number,number",
    pair: [150, 250],
    tolerance: 0.01,
    displayAnswer: "150, 250",
    explanation: "Middle 95% is mu +/- 2 sigma = 200 +/- 50."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Chebyshev (Finance): If k = 2.8, what minimum percent is within mu +/- k sigma?",
    prompt: "Enter percent value only",
    answers: [87.24],
    tolerance: 0.4,
    displayAnswer: "87.24%",
    explanation: "1 - 1/(2.8^2) = 1 - 1/7.84 = 0.8724."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Marketing frequency: If conversion relative frequency is 0.18 from 250 leads, how many conversions?",
    prompt: "Enter a whole number",
    answers: [45],
    tolerance: 0.01,
    displayAnswer: "45",
    explanation: "0.18 x 250 = 45."
  },
  {
    type: "short",
    kind: "text",
    question: "Business interpretation: For a right-skewed income distribution, type: mean > median OR mean < median",
    prompt: "Enter exactly one relation",
    answers: ["mean > median", "mean>median"],
    displayAnswer: "mean > median",
    explanation: "In right-skewed distributions, the mean is typically greater than the median."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Supplier quality: 36 of 120 shipments from Supplier X are late. Enter P(Late | X) as a decimal.",
    prompt: "Enter decimal (example: 0.30)",
    answers: [0.30, 36 / 120],
    tolerance: 0.005,
    displayAnswer: "0.30",
    explanation: "Conditional probability uses Supplier X total: 36/120 = 0.30."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Supplier quality: Supplier X has 36 late of 120; Supplier Y has 8 late of 80. Enter overall late rate as decimal.",
    prompt: "Enter decimal",
    answers: [0.22, 44 / 200],
    tolerance: 0.005,
    displayAnswer: "0.22",
    explanation: "Overall late rate = (36 + 8) / (120 + 80) = 44/200 = 0.22."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Business Z-Score: Product margin mean is 70 with sigma 7. This month margin is 84. Enter z.",
    prompt: "Enter only a number",
    answers: [2.0],
    tolerance: 0.01,
    displayAnswer: "2.00",
    explanation: "z = (84 - 70) / 7 = 2.00."
  },
  {
    type: "short",
    kind: "pair",
    question: "Empirical Rule (Retail): Daily revenue is bell-shaped with mean 500 and sigma 40. Enter middle 99.7% cutoffs as lower,upper.",
    prompt: "Format: number,number",
    pair: [380, 620],
    tolerance: 0.01,
    displayAnswer: "380, 620",
    explanation: "Middle 99.7% is mu +/- 3 sigma = 500 +/- 120."
  },
  {
    type: "short",
    kind: "numeric",
    question: "Chebyshev (Risk): If k = 4, what minimum percent is within mu +/- 4 sigma?",
    prompt: "Enter percent value only",
    answers: [93.75],
    tolerance: 0.2,
    displayAnswer: "93.75%",
    explanation: "1 - 1/16 = 93.75%."
  }
];

const generatedBusinessQuestions = [];

const businessVariableTypes = [
  {
    stem: "monthly number of canceled subscriptions",
    options: ["Qualitative nominal", "Quantitative continuous", "Quantitative discrete", "Qualitative ordinal"],
    answer: 2,
    explanation: "This is a count, so it is quantitative discrete."
  },
  {
    stem: "customer satisfaction level (very low to very high)",
    options: ["Qualitative nominal", "Qualitative ordinal", "Quantitative discrete", "Quantitative continuous"],
    answer: 1,
    explanation: "Ordered categories are qualitative ordinal."
  },
  {
    stem: "warehouse zone code (A1, B2, C3)",
    options: ["Qualitative nominal", "Qualitative ordinal", "Quantitative discrete", "Quantitative continuous"],
    answer: 0,
    explanation: "Codes are labels without numeric meaning, so nominal."
  },
  {
    stem: "delivery time in minutes",
    options: ["Quantitative continuous", "Qualitative ordinal", "Quantitative discrete", "Qualitative nominal"],
    answer: 0,
    explanation: "Time is measured on a continuous scale."
  },
  {
    stem: "number of products in a shopping cart",
    options: ["Quantitative continuous", "Quantitative discrete", "Qualitative nominal", "Qualitative ordinal"],
    answer: 1,
    explanation: "Items are counted in whole numbers."
  },
  {
    stem: "employee role (analyst, manager, director)",
    options: ["Quantitative discrete", "Qualitative ordinal", "Qualitative nominal", "Quantitative continuous"],
    answer: 2,
    explanation: "Role labels are categories without a fixed numeric scale."
  },
  {
    stem: "risk rating (low, medium, high)",
    options: ["Qualitative nominal", "Qualitative ordinal", "Quantitative continuous", "Quantitative discrete"],
    answer: 1,
    explanation: "Risk ratings are ordered categories."
  },
  {
    stem: "refund amount (USD)",
    options: ["Qualitative nominal", "Quantitative continuous", "Quantitative discrete", "Qualitative ordinal"],
    answer: 1,
    explanation: "Money amounts are treated as continuous measurements."
  },
  {
    stem: "number of new leads from a trade show",
    options: ["Quantitative discrete", "Qualitative nominal", "Quantitative continuous", "Qualitative ordinal"],
    answer: 0,
    explanation: "Lead counts are discrete."
  },
  {
    stem: "shipping method (ground, air, overnight)",
    options: ["Qualitative ordinal", "Qualitative nominal", "Quantitative discrete", "Quantitative continuous"],
    answer: 1,
    explanation: "These are categories without a universal order."
  }
];

businessVariableTypes.forEach((item) => {
  generatedBusinessQuestions.push({
    type: "mcq",
    question: `Business variable type: ${item.stem} is:`,
    options: item.options,
    answer: item.answer,
    explanation: item.explanation
  });
});

const businessJointCases = [
  { context: "Email campaign", pA: 0.32, pBgivenA: 0.18 },
  { context: "App push campaign", pA: 0.41, pBgivenA: 0.22 },
  { context: "In-store promotion", pA: 0.28, pBgivenA: 0.35 },
  { context: "Referral channel", pA: 0.24, pBgivenA: 0.30 },
  { context: "Retargeting ads", pA: 0.37, pBgivenA: 0.26 },
  { context: "SMS offer", pA: 0.19, pBgivenA: 0.31 }
];

businessJointCases.forEach((item) => {
  const joint = Number((item.pA * item.pBgivenA).toFixed(3));
  const wrong1 = Number(item.pA.toFixed(3));
  const wrong2 = Number(item.pBgivenA.toFixed(3));
  const wrong3 = Number((item.pA * (1 - item.pBgivenA)).toFixed(3));
  generatedBusinessQuestions.push({
    type: "mcq",
    question: `${item.context}: P(Response)=${item.pA.toFixed(2)} and P(Buy | Response)=${item.pBgivenA.toFixed(2)}. What is P(Response and Buy)?`,
    options: [joint, wrong1, wrong2, wrong3].map((x) => x.toFixed(3)),
    answer: 0,
    explanation: `Joint probability is ${item.pA.toFixed(2)} x ${item.pBgivenA.toFixed(2)} = ${joint.toFixed(3)}.`
  });
});

const businessTotalProbCases = [
  { context: "Web leads", pA: 0.30, pBgivenA: 0.25, pBgivenNotA: 0.05 },
  { context: "Loyalty members", pA: 0.44, pBgivenA: 0.33, pBgivenNotA: 0.12 },
  { context: "Promo clickers", pA: 0.27, pBgivenA: 0.40, pBgivenNotA: 0.08 },
  { context: "Store visitors", pA: 0.55, pBgivenA: 0.18, pBgivenNotA: 0.07 },
  { context: "Free-trial users", pA: 0.36, pBgivenA: 0.29, pBgivenNotA: 0.10 },
  { context: "Account upgrades", pA: 0.22, pBgivenA: 0.46, pBgivenNotA: 0.09 }
];

businessTotalProbCases.forEach((item) => {
  const total = Number((item.pA * item.pBgivenA + (1 - item.pA) * item.pBgivenNotA).toFixed(3));
  const wrong1 = Number((item.pA * item.pBgivenA).toFixed(3));
  const wrong2 = Number(item.pBgivenA.toFixed(3));
  const wrong3 = Number(item.pBgivenNotA.toFixed(3));
  generatedBusinessQuestions.push({
    type: "mcq",
    question: `${item.context}: P(A)=${item.pA.toFixed(2)}, P(B|A)=${item.pBgivenA.toFixed(2)}, P(B|not A)=${item.pBgivenNotA.toFixed(2)}. What is overall P(B)?`,
    options: [total, wrong1, wrong2, wrong3].map((x) => x.toFixed(3)),
    answer: 0,
    explanation: `Use total probability: P(B)=P(A)P(B|A)+P(not A)P(B|not A)=${total.toFixed(3)}.`
  });
});

const zScoreBusinessCases = [
  { context: "Weekly online orders", mean: 840, sigma: 120, value: 1080 },
  { context: "Average order value", mean: 62, sigma: 8, value: 78 },
  { context: "Daily returns", mean: 48, sigma: 6, value: 39 },
  { context: "Call handle time (seconds)", mean: 390, sigma: 45, value: 480 },
  { context: "Monthly churn count", mean: 95, sigma: 10, value: 75 },
  { context: "Warehouse pick errors", mean: 14, sigma: 3, value: 20 },
  { context: "Campaign CTR (basis points)", mean: 185, sigma: 25, value: 210 },
  { context: "Support backlog tickets", mean: 260, sigma: 40, value: 340 },
  { context: "Daily refund requests", mean: 31, sigma: 5, value: 21 },
  { context: "Project completion days", mean: 52, sigma: 7, value: 66 }
];

zScoreBusinessCases.forEach((item) => {
  const z = (item.value - item.mean) / item.sigma;
  generatedBusinessQuestions.push({
    type: "short",
    kind: "numeric",
    question: `Business Z-Score: ${item.context} has mean ${item.mean} and sigma ${item.sigma}. Observed value is ${item.value}. Enter z.`,
    prompt: "Enter only a number",
    answers: [z, Number(z.toFixed(2))],
    tolerance: 0.02,
    displayAnswer: z.toFixed(2),
    explanation: `z = (${item.value} - ${item.mean}) / ${item.sigma} = ${z.toFixed(2)}.`
  });
});

const empiricalBusinessCases = [
  { context: "Daily unit sales", mean: 500, sigma: 40, k: 1, pct: "68" },
  { context: "Monthly ad spend", mean: 120, sigma: 15, k: 2, pct: "95" },
  { context: "Store traffic", mean: 2100, sigma: 180, k: 3, pct: "99.7" },
  { context: "Invoice processing time", mean: 36, sigma: 4, k: 2, pct: "95" },
  { context: "On-time delivery rate", mean: 92, sigma: 3, k: 1, pct: "68" },
  { context: "Daily support calls", mean: 740, sigma: 60, k: 3, pct: "99.7" }
];

empiricalBusinessCases.forEach((item) => {
  const low = item.mean - item.k * item.sigma;
  const high = item.mean + item.k * item.sigma;
  generatedBusinessQuestions.push({
    type: "short",
    kind: "pair",
    question: `Empirical Rule (Business): ${item.context} is bell-shaped with mean ${item.mean} and sigma ${item.sigma}. Enter middle ${item.pct}% cutoffs as lower,upper.`,
    prompt: "Format: number,number",
    pair: [low, high],
    tolerance: 0.01,
    displayAnswer: `${low}, ${high}`,
    explanation: `Middle ${item.pct}% is mu +/- ${item.k} sigma, so cutoffs are ${low} and ${high}.`
  });
});

const chebyshevKCases = [
  { context: "Production cost variability", k: 2.2 },
  { context: "Lead-time variability", k: 2.6 },
  { context: "Revenue volatility", k: 3.2 },
  { context: "Daily demand variation", k: 2.4 },
  { context: "Cycle-time variation", k: 3.8 },
  { context: "Service-time variation", k: 2.9 }
];

chebyshevKCases.forEach((item) => {
  const pct = (1 - 1 / (item.k * item.k)) * 100;
  generatedBusinessQuestions.push({
    type: "short",
    kind: "numeric",
    question: `Chebyshev (Business): ${item.context} with k = ${item.k}. What minimum percent is within mu +/- k sigma?`,
    prompt: "Enter percent value only",
    answers: [pct, Number(pct.toFixed(2))],
    tolerance: 0.4,
    displayAnswer: `${pct.toFixed(2)}%`,
    explanation: `Minimum proportion is 1 - 1/k^2 = ${pct.toFixed(2)}%.`
  });
});

const businessFrequencyCases = [
  { context: "damaged shipments", relative: 0.12, total: 250 },
  { context: "late invoices", relative: 0.08, total: 600 },
  { context: "premium plan signups", relative: 0.18, total: 300 },
  { context: "product returns", relative: 0.06, total: 450 },
  { context: "priority tickets", relative: 0.25, total: 140 },
  { context: "out-of-stock SKUs", relative: 0.14, total: 500 }
];

businessFrequencyCases.forEach((item) => {
  const count = item.relative * item.total;
  generatedBusinessQuestions.push({
    type: "short",
    kind: "numeric",
    question: `Business frequency: If relative frequency of ${item.context} is ${item.relative} out of ${item.total} observations, enter the frequency count.`,
    prompt: "Enter a whole number",
    answers: [count],
    tolerance: 0.01,
    displayAnswer: String(count),
    explanation: `Frequency = relative x total = ${item.relative} x ${item.total} = ${count}.`
  });
});

quizBank.push(...generatedBusinessQuestions);
const probabilityPattern =
  /\bprobability\b|p\(|\bmutually exclusive\b|\bindependent\b|\bunion\b|\bintersection\b|\bsample space\b|\bconditional\b/i;
const ballProbabilityPattern = /\bballs?\b|\bwhite\b|\byellow\b|\bpink\b|\bbin\b|\bdraws?\b|\bww\b|\bwy\b|\byw\b|\byy\b/i;

for (let i = quizBank.length - 1; i >= 0; i -= 1) {
  const q = quizBank[i];
  const text = `${q.question || ""} ${q.prompt || ""} ${q.explanation || ""}`;
  if (probabilityPattern.test(text) && !ballProbabilityPattern.test(text)) {
    quizBank.splice(i, 1);
  }
}

quizBank.forEach((question, index) => {
  question.qid = index;
});

const modeConfigs = {
  mixed_quest: {
    label: "Mixed Quest",
    filter: (q) => q.type === "mcq" || q.type === "short",
    count: 40,
    lives: 3,
    timerSec: 210,
    allowSkip: false,
    wrongPenalty: 20,
    skipPenalty: 0,
    speedBonus: false,
    speedCapSec: 0
  },
  time_attack: {
    label: "Time Attack",
    filter: (q) => q.type === "mcq",
    count: 28,
    lives: 0,
    timerSec: 150,
    allowSkip: true,
    wrongPenalty: 30,
    skipPenalty: 10,
    speedBonus: true,
    speedCapSec: 12
  },
  case_sprint: {
    label: "Case Sprint",
    filter: (q) => q.type === "short",
    count: 20,
    lives: 3,
    timerSec: 240,
    allowSkip: false,
    wrongPenalty: 15,
    skipPenalty: 0,
    speedBonus: false,
    speedCapSec: 0
  }
};

const BEST_MODE_KEY = "midterm_arcade_best_mode";

const cardTitle = document.getElementById("card-title");
const cardFront = document.getElementById("card-front");
const cardBack = document.getElementById("card-back");
const cardProgress = document.getElementById("card-progress");

const quizScoreNode = document.getElementById("quiz-score");
const streakNode = document.getElementById("streak");
const bestModeNode = document.getElementById("best-mode");

const prevCardBtn = document.getElementById("prev-card");
const revealCardBtn = document.getElementById("reveal-card");
const nextCardBtn = document.getElementById("next-card");

const modeGrid = document.getElementById("mode-grid");
const modeNameNode = document.getElementById("mode-name");
const hudTimerNode = document.getElementById("hud-timer");
const hudLivesNode = document.getElementById("hud-lives");
const hudBonusNode = document.getElementById("hud-bonus");

const quizCard = document.getElementById("quiz-card");
const quizProgress = document.getElementById("quiz-progress");
const progressFill = document.getElementById("progress-fill");
const startQuizBtn = document.getElementById("start-quiz");
const nextQuestionBtn = document.getElementById("next-question");
const skipQuestionBtn = document.getElementById("skip-question");
const funTipNode = document.getElementById("fun-tip");
const newFunTipBtn = document.getElementById("new-fun-tip");

let cardIndex = 0;
let cardRevealed = false;

let selectedModeKey = "mixed_quest";
let quizOrder = [];
let questionIndex = 0;
let score = 0;
let streak = 0;
let correctAnswers = 0;
let hasAnswered = false;
let gameActive = false;
let bonusMultiplier = 1;
let livesRemaining = 0;
let timerRemaining = 0;
let timerInterval = null;
let questionStartMs = 0;
const recentQuestionIdsByMode = {
  mixed_quest: new Set(),
  time_attack: new Set(),
  case_sprint: new Set()
};
const funnyGradeTips = [
  "Study rule #1: if your notes look too clean, you probably did not practice enough questions.",
  "Before checking social media, check one more formula. Future-you will thank you.",
  "If a question looks scary, rewrite it as a tiny checklist: given, formula, plug in, solve.",
  "2 points can come from setup alone. Never leave a question blank.",
  "Treat wrong answers as free tutoring from your past self.",
  "Exam day strategy: calm face, sharp pencil, aggressive denominator checking.",
  "When in doubt, write the formula first. Formulas are emotional support pets for statistics.",
  "Hydration hack: every time you confuse μ and σ, drink water and reset."
];
let lastFunTipIndex = -1;

function shuffle(array) {
  const copied = [...array];
  for (let i = copied.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copied[i], copied[j]] = [copied[j], copied[i]];
  }
  return copied;
}

function normalizeText(input) {
  return String(input)
    .trim()
    .toLowerCase()
    .replace(/μ/g, "mean")
    .replace(/σ/g, "sigma")
    .replace(/∪/g, "union")
    .replace(/∩/g, "intersection")
    .replace(/±/g, "+/-")
    .replace(/\s+/g, " ");
}

function parseNumeric(input) {
  const cleaned = String(input).replace(/,/g, "").replace(/%/g, "").trim();
  if (!cleaned) {
    return Number.NaN;
  }
  return Number.parseFloat(cleaned);
}

function withMathSymbols(text) {
  return String(text ?? "")
    .replace(/\bmean\s*=\s*/gi, "μ = ")
    .replace(/\bmean\s+(-?\d+(?:\.\d+)?)/gi, "μ = $1")
    .replace(/\bfrom mean\b/gi, "from μ")
    .replace(/\babove mean\b/gi, "above μ")
    .replace(/\bbelow mean\b/gi, "below μ")
    .replace(/\bmu\b/g, "μ")
    .replace(/\bsigma\b/g, "σ")
    .replace(/\+\/-/g, "±")
    .replace(/\^2/g, "²")
    .replace(/(\d|\))\s*x\s*(\d|\()/g, "$1 × $2")
    .replace(/\bunion\b/g, "∪")
    .replace(/\bintersection\b/g, "∩");
}

function formatTime(sec) {
  const safe = Math.max(0, Math.floor(sec));
  const m = String(Math.floor(safe / 60)).padStart(2, "0");
  const s = String(safe % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function renderFunTip() {
  if (!funTipNode || funnyGradeTips.length === 0) {
    return;
  }
  let idx = Math.floor(Math.random() * funnyGradeTips.length);
  if (funnyGradeTips.length > 1 && idx === lastFunTipIndex) {
    idx = (idx + 1) % funnyGradeTips.length;
  }
  lastFunTipIndex = idx;
  funTipNode.textContent = funnyGradeTips[idx];
}

function updateBestModeDisplay() {
  let parsed = null;
  try {
    parsed = JSON.parse(localStorage.getItem(BEST_MODE_KEY) || "null");
  } catch {
    parsed = null;
  }
  bestModeNode.textContent = parsed ? `${parsed.mode} ${parsed.score}` : "-";
}

function updateStats() {
  quizScoreNode.textContent = String(score);
  streakNode.textContent = String(streak);
}

function renderCard() {
  const card = flashcards[cardIndex];
  cardTitle.textContent = `${cardIndex + 1}. ${card.title}`;
  cardFront.textContent = withMathSymbols(card.front);
  cardBack.textContent = withMathSymbols(`Exam insight: ${card.back}`);
  cardBack.classList.toggle("hidden", !cardRevealed);
  revealCardBtn.textContent = cardRevealed ? "Hide Insight" : "Reveal Insight";
  cardProgress.textContent = `${cardIndex + 1} / ${flashcards.length}`;
}

function createBurst(element) {
  const rect = element.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const colors = ["#0a7f8f", "#ffb24a", "#79c79a", "#88cdf6", "#ff6f8f"];

  for (let i = 0; i < 18; i += 1) {
    const dot = document.createElement("span");
    dot.className = "spark";
    dot.style.left = `${cx}px`;
    dot.style.top = `${cy}px`;
    dot.style.background = colors[i % colors.length];
    dot.style.setProperty("--dx", `${(Math.random() - 0.5) * 128}px`);
    dot.style.setProperty("--dy", `${(Math.random() - 0.5) * 128}px`);
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 680);
  }
}

function evaluateShortAnswer(question, inputValue) {
  if (question.kind === "numeric") {
    const value = parseNumeric(inputValue);
    if (!Number.isFinite(value)) {
      return false;
    }
    return question.answers.some((ans) => Math.abs(value - ans) <= question.tolerance);
  }

  if (question.kind === "pair") {
    const numbers = String(inputValue).match(/-?\d+(?:\.\d+)?/g);
    if (!numbers || numbers.length < 2) {
      return false;
    }
    const first = Number.parseFloat(numbers[0]);
    const second = Number.parseFloat(numbers[1]);
    if (!Number.isFinite(first) || !Number.isFinite(second)) {
      return false;
    }
    const [low, high] = question.pair;
    const direct = Math.abs(first - low) <= question.tolerance && Math.abs(second - high) <= question.tolerance;
    const reversed = Math.abs(first - high) <= question.tolerance && Math.abs(second - low) <= question.tolerance;
    return direct || reversed;
  }

  if (question.kind === "text") {
    const normalized = normalizeText(inputValue);
    return question.answers.some((ans) => normalizeText(ans) === normalized);
  }

  if (question.kind === "outcome_set") {
    const tokens = String(inputValue)
      .toLowerCase()
      .match(/\b(?:ww|wy|yw|yy)\b/g);
    if (!tokens || tokens.length < 4) {
      return false;
    }
    const unique = new Set(tokens);
    return unique.size === 4 && ["ww", "wy", "yw", "yy"].every((item) => unique.has(item));
  }

  return false;
}

function getCurrentMode() {
  return modeConfigs[selectedModeKey];
}

function getModeQuestionPool(modeKey) {
  const mode = modeConfigs[modeKey];
  return quizBank.filter(mode.filter);
}

function getModeQuestionCount(modeKey) {
  const mode = modeConfigs[modeKey];
  return Math.min(mode.count, getModeQuestionPool(modeKey).length);
}

function selectRoundQuestions(modeKey) {
  const mode = modeConfigs[modeKey];
  const pool = getModeQuestionPool(modeKey);
  const target = Math.min(mode.count, pool.length);
  if (target === 0) {
    return [];
  }

  const recentSet = recentQuestionIdsByMode[modeKey] || new Set();
  const fresh = pool.filter((q) => !recentSet.has(q.qid));
  let chosen = [];

  if (fresh.length >= target) {
    chosen = shuffle(fresh).slice(0, target);
  } else {
    const fallback = pool.filter((q) => recentSet.has(q.qid));
    chosen = [...shuffle(fresh), ...shuffle(fallback).slice(0, target - fresh.length)];
  }

  recentQuestionIdsByMode[modeKey] = new Set(chosen.map((q) => q.qid));
  return chosen;
}

function updateHud() {
  const mode = getCurrentMode();
  modeNameNode.textContent = mode.label;
  hudBonusNode.textContent = `x${bonusMultiplier}`;

  if (mode.timerSec > 0) {
    hudTimerNode.textContent = formatTime(timerRemaining);
    hudTimerNode.classList.toggle("warning", timerRemaining <= 20 && gameActive);
  } else {
    hudTimerNode.textContent = "--:--";
    hudTimerNode.classList.remove("warning");
  }

  hudLivesNode.textContent = mode.lives > 0 ? String(livesRemaining) : "INF";
}

function setMode(modeKey) {
  selectedModeKey = modeKey;
  const mode = getCurrentMode();
  const total = getModeQuestionCount(modeKey);
  const bankSize = getModeQuestionPool(modeKey).length;
  quizProgress.textContent = `Question 0 / ${total}`;
  progressFill.style.width = "0%";
  quizCard.innerHTML = `<p class=\"placeholder\">${mode.label} selected. Press <strong>Start Game</strong>. Each round randomly draws ${total} questions from a ${bankSize}-question bank.</p>`;
  skipQuestionBtn.disabled = !mode.allowSkip || !gameActive;

  modeGrid.querySelectorAll(".mode-card").forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === modeKey);
  });

  updateHud();
}

function updateBonusFromStreak() {
  bonusMultiplier = Math.min(3, 1 + Math.floor(streak / 3));
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function consumeSecond() {
  const mode = getCurrentMode();
  if (!gameActive || mode.timerSec <= 0) {
    return;
  }
  timerRemaining -= 1;
  if (timerRemaining <= 0) {
    timerRemaining = 0;
    updateHud();
    endGame("Time is up!");
    return;
  }
  updateHud();
}

function startTimer() {
  stopTimer();
  const mode = getCurrentMode();
  if (mode.timerSec <= 0) {
    return;
  }
  timerInterval = setInterval(consumeSecond, 1000);
}

function startGame() {
  const mode = getCurrentMode();
  quizOrder = selectRoundQuestions(selectedModeKey);
  questionIndex = 0;
  score = 0;
  streak = 0;
  correctAnswers = 0;
  bonusMultiplier = 1;
  livesRemaining = mode.lives;
  timerRemaining = mode.timerSec;
  hasAnswered = false;
  gameActive = true;

  updateStats();
  updateHud();
  startQuizBtn.textContent = "Restart Game";
  nextQuestionBtn.disabled = true;
  skipQuestionBtn.disabled = !mode.allowSkip;
  startTimer();
  renderQuizQuestion();
}

function saveBestModeIfNeeded() {
  const mode = getCurrentMode();
  let best = null;
  try {
    best = JSON.parse(localStorage.getItem(BEST_MODE_KEY) || "null");
  } catch {
    best = null;
  }
  if (!best || score > best.score) {
    const payload = { mode: mode.label, score };
    try {
      localStorage.setItem(BEST_MODE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors (private browsing / restricted contexts).
    }
  }
  updateBestModeDisplay();
}

function endGame(reasonText) {
  const total = quizOrder.length;
  const accuracy = total === 0 ? 0 : Math.round((correctAnswers / total) * 100);
  const completed = Math.min(questionIndex + (hasAnswered ? 1 : 0), total);
  gameActive = false;
  stopTimer();
  nextQuestionBtn.disabled = true;
  skipQuestionBtn.disabled = true;
  updateHud();

  quizCard.innerHTML = `
    <p class="quiz-question">Round Complete</p>
    <p><strong>${reasonText}</strong></p>
    <p>Score: <strong>${score}</strong> points</p>
    <p>Accuracy: <strong>${correctAnswers}/${total}</strong> (${accuracy}%)</p>
    <p class="feedback">Tip: replay this mode and aim for longer streaks to increase your multiplier.</p>
  `;
  quizProgress.textContent = `Complete: ${completed} / ${total}`;
  progressFill.style.width = "100%";
  saveBestModeIfNeeded();
}

function renderQuizQuestion() {
  const total = quizOrder.length;

  if (!gameActive || questionIndex >= total) {
    endGame("You finished all questions.");
    return;
  }

  const q = quizOrder[questionIndex];
  hasAnswered = false;
  nextQuestionBtn.disabled = true;
  questionStartMs = Date.now();
  const figureBlock = q.figureHtml ? `<div class="question-figure-wrap">${q.figureHtml}</div>` : "";

  quizProgress.textContent = `Question ${questionIndex + 1} / ${total}`;
  progressFill.style.width = `${(questionIndex / total) * 100}%`;

  if (q.type === "mcq") {
    quizCard.innerHTML = `
      ${figureBlock}
      <p class="quiz-question">${withMathSymbols(q.question)}</p>
      <div class="options">
        ${q.options
          .map((opt, idx) => `<button type="button" class="option-btn" data-idx="${idx}">${String.fromCharCode(65 + idx)}. ${withMathSymbols(opt)}</button>`)
          .join("")}
      </div>
      <div id="quiz-feedback"></div>
    `;

    const optionButtons = quizCard.querySelectorAll(".option-btn");
    optionButtons.forEach((btn) => {
      btn.addEventListener("click", () => handleMcqAnswer(btn, q));
    });
    return;
  }

  quizCard.innerHTML = `
    ${figureBlock}
    <p class="quiz-question">${withMathSymbols(q.question)}</p>
    <p class="short-hint">${withMathSymbols(q.prompt)}</p>
    <div class="short-wrap">
      <input id="short-input" class="short-input" type="text" autocomplete="off" />
      <button id="check-short" type="button" class="primary">Check Answer</button>
    </div>
    <div id="quiz-feedback"></div>
  `;

  const shortInput = document.getElementById("short-input");
  const checkBtn = document.getElementById("check-short");
  checkBtn.addEventListener("click", () => handleShortAnswer(shortInput, checkBtn, q));
  shortInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleShortAnswer(shortInput, checkBtn, q);
    }
  });
}

function awardPointsForCorrect(question, elementForBurst) {
  const mode = getCurrentMode();
  const base = question.type === "mcq" ? 100 : 140;
  const elapsedSec = (Date.now() - questionStartMs) / 1000;
  const speedBoost = mode.speedBonus ? Math.max(0, Math.floor((mode.speedCapSec - elapsedSec) * 10)) : 0;
  const gained = Math.max(40, Math.floor(base * bonusMultiplier + speedBoost));
  score += gained;
  correctAnswers += 1;
  streak += 1;
  updateBonusFromStreak();
  createBurst(elementForBurst);
}

function applyWrongPenalty(button) {
  const mode = getCurrentMode();
  score = Math.max(0, score - mode.wrongPenalty);
  streak = 0;
  updateBonusFromStreak();
  if (button) {
    button.classList.add("wrong");
  }
  if (mode.lives > 0) {
    livesRemaining -= 1;
    if (livesRemaining <= 0) {
      livesRemaining = 0;
    }
  }
}

function handleMcqAnswer(button, question) {
  if (hasAnswered || !gameActive) {
    return;
  }
  hasAnswered = true;

  const selected = Number.parseInt(button.dataset.idx, 10);
  const optionButtons = quizCard.querySelectorAll(".option-btn");
  optionButtons.forEach((btn) => {
    btn.disabled = true;
  });

  optionButtons[question.answer].classList.add("correct");
  const isCorrect = selected === question.answer;

  if (isCorrect) {
    awardPointsForCorrect(question, button);
  } else {
    applyWrongPenalty(button);
  }

  updateStats();
  updateHud();

  const feedback = document.getElementById("quiz-feedback");
  feedback.className = "feedback";
  feedback.textContent = isCorrect
    ? withMathSymbols(`Correct. ${question.explanation}`)
    : withMathSymbols(`Not quite. ${question.explanation}`);
  nextQuestionBtn.disabled = false;

  if (!isCorrect && getCurrentMode().lives > 0 && livesRemaining <= 0) {
    endGame("No lives left.");
  }
}

function handleShortAnswer(inputNode, checkBtn, question) {
  if (hasAnswered || !gameActive) {
    return;
  }

  const rawValue = inputNode.value;
  const isCorrect = evaluateShortAnswer(question, rawValue);
  hasAnswered = true;

  inputNode.disabled = true;
  checkBtn.disabled = true;

  if (isCorrect) {
    awardPointsForCorrect(question, checkBtn);
  } else {
    applyWrongPenalty(null);
  }

  updateStats();
  updateHud();

  const feedback = document.getElementById("quiz-feedback");
  feedback.className = "feedback";
  if (isCorrect) {
    feedback.textContent = withMathSymbols(`Correct. ${question.explanation}`);
  } else {
    feedback.textContent = withMathSymbols(`Not quite. Correct answer: ${question.displayAnswer}. ${question.explanation}`);
  }

  nextQuestionBtn.disabled = false;
  if (!isCorrect && getCurrentMode().lives > 0 && livesRemaining <= 0) {
    endGame("No lives left.");
  }
}

function skipQuestion() {
  if (!gameActive || !getCurrentMode().allowSkip || hasAnswered) {
    return;
  }
  const mode = getCurrentMode();
  score = Math.max(0, score - mode.skipPenalty);
  streak = 0;
  updateBonusFromStreak();
  updateStats();
  updateHud();
  questionIndex += 1;
  renderQuizQuestion();
}

modeGrid.querySelectorAll(".mode-card").forEach((button) => {
  button.addEventListener("click", () => {
    if (gameActive) {
      return;
    }
    setMode(button.dataset.mode);
  });
});

prevCardBtn.addEventListener("click", () => {
  cardIndex = (cardIndex - 1 + flashcards.length) % flashcards.length;
  cardRevealed = false;
  renderCard();
});

nextCardBtn.addEventListener("click", () => {
  cardIndex = (cardIndex + 1) % flashcards.length;
  cardRevealed = false;
  renderCard();
});

revealCardBtn.addEventListener("click", () => {
  cardRevealed = !cardRevealed;
  renderCard();
});

startQuizBtn.addEventListener("click", () => {
  startGame();
});

nextQuestionBtn.addEventListener("click", () => {
  if (!gameActive) {
    return;
  }
  questionIndex += 1;
  renderQuizQuestion();
});

skipQuestionBtn.addEventListener("click", skipQuestion);

if (newFunTipBtn) {
  newFunTipBtn.addEventListener("click", renderFunTip);
}

window.render_game_to_text = () => JSON.stringify({
  coordinate_system: "DOM UI with sequential quiz state",
  selected_mode: selectedModeKey,
  mode_label: getCurrentMode().label,
  game_active: gameActive,
  question_index: questionIndex,
  total_questions: quizOrder.length,
  score,
  streak,
  bonus_multiplier: bonusMultiplier,
  lives_remaining: livesRemaining,
  timer_remaining_sec: timerRemaining,
  current_question_type: quizOrder[questionIndex] ? quizOrder[questionIndex].type : null
});

window.advanceTime = (ms) => {
  const steps = Math.max(0, Math.floor(ms / 1000));
  for (let i = 0; i < steps; i += 1) {
    consumeSecond();
    if (!gameActive) {
      break;
    }
  }
};

setMode(selectedModeKey);
renderCard();
renderFunTip();
updateStats();
updateBestModeDisplay();
