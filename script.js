// --- UPPGIFT 4: Skapa variabler (Grupp 20:s metoder) ---

// 1. Checkboxen - används för att aktivera färgändring 
// 
const checkbox = document.querySelector("#divStyle");

// 2. Alla textfält - innehåller både färg och textinnehåll
// 
const textfields = document.getElementsByClassName("textfield");

// 3. Knappen - ska återställa displaybox 
// 
const btn = document.getElementsByTagName("button")[0];

// 4. Div-elementet - rutan som ska uppdateras 
const outputDiv = document.getElementById("displayBox");


// --- UPPGIFT 5: Fördefinierad funktion ---
// Den här funktionen körs varje gång användaren skriver i textfälten
function handleTextInput(e) {
    
    console.log("Input triggad av:", e.target);

    // Namnet på fältet som triggar input (content eller color )
    const fieldName = e.target.name;

    // Om användaren skriver text uppdateras innehållet 
    if (fieldName === "content") {
        outputDiv.innerHTML = e.target.value;
    }
}


// --- UPPGIFT 6: Koppla eventlyssnare ---

// 1. Checkboxen - när den ändras ska färgen appliceras (om ett värde finns)
checkbox.addEventListener("change", function() {
    
    const colorField = textfields[0];
    
    // Sätter bakgrundsfärgen baserat på värdet i färg-fältet
    outputDiv.style.backgroundColor = colorField.value;
});

// 2. Textfälten - reagerar på input och på när man lämnar fältet 

for (let i = 0; i < textfields.length; i++) {

    // "Input" vrje tangenttryckning
    textfields[i].addEventListener("input", handleTextInput);
    // "Blur" när man klickar ut ur fältet 
    textfields[i].addEventListener("blur", handleTextInput);
}

// 3. Knappen - återställer displaybox till urpsrungsvärde 
btn.addEventListener("click", function() {
    //Visar standardtext igen 
    outputDiv.innerHTML = "Div som egentligen ska vara tom";
    // Återställer färgen
    outputDiv.style.backgroundColor = "white";
});