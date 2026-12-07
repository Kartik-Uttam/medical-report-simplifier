// Sample analysis result used when VITE_USE_FAKE_DATA is "true"
const fakeResult = {
  tests: [
    {
      name: "Hemoglobin",
      value: 10.2,
      unit: "g/dL",
      range_low: 13,
      range_high: 17,
      status: "low",
      severity: "slight",
      explanation:
        "Hemoglobin is a protein in your red blood cells that carries oxygen from your lungs to the rest of your body. Your level is slightly lower than the usual adult male reference range, though normal ranges can vary by age and sex. Low values can sometimes make a person feel tired or weak, so your doctor can explain what this number means for you.",
    },
    {
      name: "WBC Count",
      value: 7200,
      unit: "cells/µL",
      range_low: 4000,
      range_high: 11000,
      status: "normal",
      severity: "normal",
      explanation:
        "White blood cells (WBC) are part of your body's natural defense system against germs and infections. Your count sits comfortably within the typical reference range. This suggests your white blood cell level was in the expected range at the time of the test.",
    },
    {
      name: "Platelets",
      value: 250000,
      unit: "/µL",
      range_low: 150000,
      range_high: 450000,
      status: "normal",
      severity: "normal",
      explanation:
        "Platelets are tiny blood cells that help your blood clot and stop bleeding when you get a cut or bruise. Your platelet count is right in the middle of the usual healthy range. No unusual shift is seen in this value.",
    },
    {
      name: "Fasting Glucose",
      value: 118,
      unit: "mg/dL",
      range_low: 70,
      range_high: 99,
      status: "high",
      severity: "slight",
      explanation:
        "Fasting glucose measures the amount of sugar in your blood after you have not eaten for several hours. Your reading is slightly above the typical fasting range, which can sometimes be affected if you ate or drank anything sweet before the blood draw. A doctor can review whether a repeat test or another check is helpful.",
    },
    {
      name: "LDL Cholesterol",
      value: 190,
      unit: "mg/dL",
      range_low: 0,
      range_high: 100,
      status: "high",
      severity: "clear",
      explanation:
        "LDL cholesterol is a type of fat in the blood that can build up inside blood vessel walls over time when levels stay high. Your result is clearly above the usual target range for adults. Your doctor will look at this number together with your overall health, age, and family history.",
    },
    {
      name: "TSH",
      value: null,
      unit: null,
      range_low: null,
      range_high: null,
      status: "unreadable",
      severity: "normal",
      explanation: "",
    },
  ],
  summary:
    "Most of your blood counts, including white blood cells and platelets, are within the usual range. Hemoglobin is slightly low, fasting blood sugar is slightly above the usual range, and LDL cholesterol is clearly elevated. One test (TSH) could not be read clearly from the uploaded file.",
  questions_for_doctor: [
    "Could you review my LDL cholesterol and fasting glucose results and explain what follow-up tests, if any, I need?",
    "My hemoglobin is slightly below the printed range — does this match what is expected for my age and sex?",
    "TSH could not be read from this copy — should we recheck the original lab sheet or repeat that test?",
  ],
  urgent_flag: true,
};

export default fakeResult;

