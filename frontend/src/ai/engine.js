export function analyzeSymptoms(text) {
  text = text.toLowerCase();
  const responses = [];

  const check = (words) => words.some((w) => text.includes(w));

  // ==============================
  // 🟠 COMMON ILLNESSES
  // ==============================
  if (check(["fever", "temperature", "hot body"])) {
    responses.push(
      "🟠 **Fever:**\n- Drink 2–3 liters of water\n- Rest well\n- Take paracetamol only if needed\n- If fever > 3 days OR above 102°F → consult doctor"
    );
  }

  if (check(["flu", "viral", "influenza"])) {
    responses.push(
      "🟡 **Viral Flu Symptoms:**\n- Body pain + fever + tiredness\n- Drink warm fluids\n- Avoid cold food\n- Usually recovers in 3–5 days"
    );
  }

  if (check(["cold", "cough", "runny nose", "blocked nose", "sneeze"])) {
    responses.push(
      "🟡 **Cold / Cough:**\n- Steam inhalation (2–3 times/day)\n- Warm water\n- Avoid chilled drinks\n- Honey + warm water helps"
    );
  }

  if (check(["sinus", "sinusitis"])) {
    responses.push(
      "🟡 **Sinus Issue:**\n- Steam inhalation\n- Warm compress on forehead\n- Avoid dust/cold air\n- Drink warm fluids"
    );
  }

  // ==============================
  // 🟣 PAIN AREAS
  // ==============================
  if (check(["headache", "head pain", "migraine"])) {
    responses.push(
      "🟡 **Headache / Migraine:**\n- Rest in dark quiet room\n- Drink water\n- Avoid phone screen\n- If severe or continues → get checked"
    );
  }

  if (check(["neck pain", "stiff neck"])) {
    responses.push(
      "🟡 **Neck Pain:**\n- Apply warm compress\n- Avoid looking down at mobile for long time\n- Gentle stretching helps"
    );
  }

  if (check(["back pain", "lower back", "spine pain"])) {
    responses.push(
      "🟡 **Back Pain:**\n- Maintain proper posture\n- Avoid lifting heavy weights\n- Apply heat pad\n- Light stretching helps"
    );
  }

  if (check(["shoulder pain"])) {
    responses.push(
      "🟡 **Shoulder Pain:**\n- Could be due to muscle strain\n- Apply warm compress\n- Avoid heavy lifting"
    );
  }

  if (check(["leg pain", "knee pain", "foot pain", "ankle pain"])) {
    responses.push(
      "🟡 **Leg / Knee / Foot Pain:**\n- Rest well\n- Avoid long standing\n- Warm water soak helps\n- Gentle stretching"
    );
  }

  if (check(["tooth pain", "toothache"])) {
    responses.push(
      "🟡 **Tooth Pain:**\n- Rinse with warm salt water\n- Avoid sweets and cold drinks\n- Visit dentist if pain persists"
    );
  }

  // ==============================
  // 🟢 STOMACH & DIGESTION
  // ==============================
  if (check(["stomach pain", "stomach ache", "abdominal pain"])) {
    responses.push(
      "🟡 **Stomach Pain:**\n- Drink warm water\n- Avoid spicy foods\n- Eat soft foods like curd rice\n- If pain severe → consult doctor"
    );
  }

  if (check(["gas", "acidity", "indigestion", "heartburn"])) {
    responses.push(
      "🟢 **Gas / Acidity:**\n- Avoid oily & spicy food\n- Drink warm water\n- Don’t lie down immediately after eating\n- Ginger tea helps"
    );
  }

  if (check(["vomit", "vomiting", "nausea"])) {
    responses.push(
      "🟡 **Vomiting / Nausea:**\n- Drink ORS\n- Avoid heavy food\n- Ginger or lemon water helps\n- If continuous → consult doctor"
    );
  }

  if (check(["diarrhea", "loose motion"])) {
    responses.push(
      "🟠 **Diarrhea:**\n- Drink ORS after every motion\n- Avoid milk & outside food\n- Eat bananas, curd\n- If dehydration → seek help"
    );
  }

  if (check(["constipation", "hard stool"])) {
    responses.push(
      "🟢 **Constipation:**\n- Drink more water\n- Eat fruits & fiber\n- Walk 20–30 minutes daily"
    );
  }

  // ==============================
  // 🔵 SKIN PROBLEMS
  // ==============================
  if (check(["acne", "pimple", "pimples"])) {
    responses.push(
      "🟡 **Acne / Pimples:**\n- Wash face twice daily\n- Avoid oily foods\n- Don’t pop pimples\n- Use clean pillow covers"
    );
  }

  if (check(["rash", "rashes", "itching", "itchy skin"])) {
    responses.push(
      "🟡 **Skin Rash / Allergy:**\n- Cold compress helps\n- Avoid scratching\n- Could be allergy or heat rash"
    );
  }

  if (check(["burn", "skin burn"])) {
    responses.push(
      "🟠 **Minor Skin Burn:**\n- Keep burned area under cool water\n- Don’t apply toothpaste\n- Apply aloe vera gel"
    );
  }

  // ==============================
  // 🟤 MENTAL HEALTH
  // ==============================
  if (check(["stress", "anxiety", "panic", "worry", "overthinking"])) {
    responses.push(
      "🟢 **Stress / Anxiety:**\n- Take slow deep breaths\n- Listen to calming music\n- Walk for 10 minutes\n- Avoid screens for some time"
    );
  }

  if (check(["depression", "sad", "hopeless"])) {
    responses.push(
      "🟣 **Low Mood / Depression Signs:**\n- You are not alone ❤️\n- Talk to someone you trust\n- Relaxation breathing helps"
    );
  }

  if (check(["insomnia", "sleep problem", "cant sleep"])) {
    responses.push(
      "🟡 **Sleep Trouble:**\n- Avoid phone 1 hour before sleep\n- Keep room dark & quiet\n- Drink warm water"
    );
  }

  // ==============================
  // 🟣 WOMEN’S HEALTH
  // ==============================
  if (check(["period pain", "cramps", "menstrual"])) {
    responses.push(
      "🟡 **Period Pain:**\n- Use heat pad\n- Drink warm water\n- Gentle stretching helps"
    );
  }

  if (check(["pcos", "irregular period", "hormonal"])) {
    responses.push(
      "🟣 **PCOS / Hormonal Imbalance Signs:**\n- Exercise regularly\n- Eat balanced food\n- Avoid junk food"
    );
  }

  // ==============================
  // 🟠 CHILDREN SYMPTOMS
  // ==============================
  if (check(["child fever", "kid fever", "baby fever"])) {
    responses.push(
      "🟠 **Child Fever:**\n- Give ORS\n- Light clothing\n- If fever > 101°F → doctor recommended"
    );
  }

  if (check(["child vomiting"])) {
    responses.push(
      "🟡 **Child Vomiting:**\n- Small sips of ORS\n- Avoid milk temporarily\n- Watch for dehydration"
    );
  }

  if (check(["child cold", "baby cold"])) {
    responses.push(
      "🟡 **Child Cold:**\n- Steam inhalation in room (not directly)\n- Keep child warm\n- Avoid cold items"
    );
  }

  // ==============================
  // 🔴 SERIOUS SYMPTOMS (WARNING)
  // ==============================
  if (check(["chest pain", "tight chest"])) {
    responses.push(
      "🔴 **CHEST PAIN WARNING:**\nChest pain can be serious. If strong/continuous → seek immediate medical care."
    );
  }

  if (check(["short breath", "breathing problem", "hard to breathe"])) {
    responses.push(
      "🔴 **Breathing Issue:**\nThis can be dangerous. Seek emergency help immediately."
    );
  }

  if (check(["faint", "fainted", "loss of consciousness"])) {
    responses.push(
      "🔴 **Fainting:**\nLie down, elevate legs, ensure fresh air. If repeated → doctor needed."
    );
  }

  if (check(["numbness", "weak side", "paralyzed"])) {
    responses.push(
      "🔴 **Sudden Numbness:**\nThis may be serious. Seek immediate medical attention."
    );
  }

  // ==============================
  // 🌟 FALLBACK IF NOTHING MATCHED
  // ==============================
  if (responses.length === 0) {
    responses.push(
      "🤖 I couldn't fully understand. Please explain symptoms clearly (example: fever, headache, stomach pain, etc.)."
    );
  }

  return responses.join("\n\n");
}
