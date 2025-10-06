function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

// Escalas mapeadas
const escalas = {
    alto: {
        "C": "A B C# D E F# G# A",
        "C-": "A B C D E F G A",
        "C#": "A# C D D# F G A A#",
        "C#-": "A# C C# D# F F# G# A#",
        "D": "B C# D# E F# G# A# B",
        "D-": "B C# D E F# G A B",
        "D#": "C D E F G A B C",
        "D#-": "C D D# F G G# A# C",
        "E": "C# D# F F# G# A# C C#",
        "E-": "C# D# E F# G# A B C#",
        "F": "D E F# G A B C# D",
        "F-": "D E F G A A# C D",
        "F#": "D# F G G# A# C D D#",
        "F#-": "D# F F# G# A# B C# D#",
        "G": "E F# G# A B C# D# E",
        "G-": "E F# G A B C D E",
        "G#": "F G A A# C D E F",
        "G#-": "F G G# A# C C# D# F",
        "A": "F# G# A# C C# D# F F#",
        "A-": "F# G# A B C# D E F#",
        "A#": "G A B C# D E F# G",
        "A#-": "G A A# C D D# F G",
        "B": "G# A# C D D# F G G#",
        "B-": "A B C# D E F# G# A"
    },
    tenor: {
        "C": "D E F# G A B C# D",
        "C-": "D E F G A A# C D",
        "C#": "D# F G G# A# C D D#",
        "C#-": "D# F F# G# A# B C# D#",
        "D": "E F# G# A B C# D# E",
        "D-": "E F# G A B C D E",
        "D#": "F G A A# C D E F",
        "D#-": "F G G# A# C C# D# F",
        "E": "F# G# A# B C# D# F F#",
        "E-": "F# G# A B C# D E F#",
        "F": "G A B C D E F# G",
        "F-": "G A A# C D D# F G",
        "F#": "G# A# C C# D# F G G#",
        "F#-": "G# A# B C# D# E F# G#",
        "G": "A B C# D E F# G# A",
        "G-": "A B C D E F G A",
        "G#": "A# C D D# F G A A#",
        "G#-": "A# C C# D# F F# G# A#",
        "A": "B C# D# E F# G# A# B",
        "A-": "B C# D E F# G A B",
        "A#": "C D E F G A B C",
        "A#-": "C D D# F G G# A# C",
        "B": "C# D# F F# G# A# C C#",
        "B-": "C# D# E F# G# A B C#"
    }
};

function verificarTom() {
    const instrumento = document.querySelector("#instrumento").value;
    const tom = document.querySelector("#pergunta").value.trim();

    let resultado = escalas[instrumento][tom];

    if (resultado) {
        exibirTextoNaTela("#titulo", `Escala para ${instrumento === "alto" ? "Sax Alto" : "Trompete / Sax Tenor"}`);
        exibirTextoNaTela("#resultado", resultado);
    } else {
        exibirTextoNaTela("#titulo", "Tom não encontrado");
        exibirTextoNaTela("#resultado", "");
    }
}