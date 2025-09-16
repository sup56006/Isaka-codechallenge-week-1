// Student Grade Generator
// By Isaac Kyuma, 2025/09/16

// Prompt user for marks

(async function() {
  let marks = await ask("Enter student marks (0-100): ");
  marks = Number(marks);

  if (marks > 79) console.log("Grade: A");
  else if (marks >= 60) console.log("Grade: B");
  else if (marks >= 49) console.log("Grade: C");
  else if (marks >= 40) console.log("Grade: D");
  else console.log("Grade: E");

  rl.close();
})();

if (isNaN(marks) || marks < 0 || marks > 100) {
  console.log(" Invalid input. Please enter a number between 0 and 100.");
} else {
  let grade;
  if (marks > 79) grade = "A";
  else if (marks >= 60) grade = "B";
  else if (marks >= 49) grade = "C";
  else if (marks >= 40) grade = "D";
  else grade = "E";

  console.log(` Marks: ${marks} → Grade: ${grade}`);
}
