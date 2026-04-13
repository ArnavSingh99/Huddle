function loadInterests() {

  let interests = ["DSA", "Java", "DBMS"];

  let output = "";

  interests.forEach(i => {
    output += "• " + i + "<br>";
  });

  document.getElementById("data").innerHTML = output;
}