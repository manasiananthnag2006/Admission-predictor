function predictAdmission(){

  let cgpa = parseFloat(document.getElementById("cgpa").value) || 0;
  let ielts = parseFloat(document.getElementById("ielts").value) || 0;
  let gre = parseFloat(document.getElementById("gre").value) || 0;
  let work = parseFloat(document.getElementById("work").value) || 0;

  let score =
    (cgpa * 12) +
    (ielts * 8) +
    (gre * 0.05) +
    (work * 3);

  score = Math.min(100, score);

  let universities = [];

  if (score >= 85) {
    universities = ["Stanford", "MIT", "Carnegie Mellon"];
  } 
  else if (score >= 70) {
    universities = ["Purdue", "UBC", "Northeastern"];
  } 
  else {
    universities = ["ASU", "University of Windsor", "SUNY Buffalo"];
  }

  document.getElementById("result").innerHTML = `
    <h2>Prediction Result</h2>
    <p><b>Admission Chance:</b> ${score.toFixed(2)}%</p>
    <p><b>Recommended Universities:</b></p>
    <ul>
      ${universities.map(u => `<li>${u}</li>`).join("")}
    </ul>
  `;
}