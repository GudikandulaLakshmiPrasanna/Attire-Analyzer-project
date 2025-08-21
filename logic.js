function getSuggestion() {
    const bodyType = document.getElementById("bodyType").value;
    const result = document.getElementById("result");
  
    let suggestion = "";
  
    switch (bodyType) {
      case "slim":
        suggestion = "Slim fit jeans, fitted shirts, bodycon dresses suit you.";
        break;
      case "athletic":
        suggestion = "Casual T-shirts, joggers, sporty jackets match your style.";
        break;
      case "curvy":
        suggestion = "A-line dresses, wrap tops, high-waist jeans.";
        break;
      case "petite":
        suggestion = "Short dresses, crop tops make you look taller.";
        break;
      case "tall":
        suggestion = "Maxi dresses, long coats, oversized sweaters suit you well.";
        break;
      default:
        suggestion = "Please select a body type!";
    }
  
    result.textContent = suggestion;
  }