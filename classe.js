class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  // Método atacar
  atacar() {
    let ataque = "";

    // Determina o tipo de ataque de acordo com o tipo do herói
    if (this.tipo === "mago") {
      ataque = "magia";
    } else if (this.tipo === "guerreiro") {
      ataque = "espada";
    } else if (this.tipo === "monge") {
      ataque = "artes marciais";
    } else if (this.tipo === "ninja") {
      ataque = "shuriken";
    } else {
      ataque = "ataque desconhecido";
    }

    console.log(`${this.tipo} atacou usando ${ataque}`);
  }
}

// Exemplo de uso da classe
let heroi1 = new Heroi("Merlin", 100, "mago");
let heroi2 = new Heroi("Conan", 30, "guerreiro");
let heroi3 = new Heroi("Liang", 25, "monge");
let heroi4 = new Heroi("Ryu", 20, "ninja");

heroi1.atacar(); 
heroi2.atacar(); 
heroi3.atacar(); 
heroi4.atacar();