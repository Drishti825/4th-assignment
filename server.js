class QAItem {
    constructor(question, answer) {
        this.question = question;
        this.answer = answer;
    }

    render() {
        let container = document.createElement("div");
        container.className = "qa";

        let q = document.createElement("div");
        q.className = "question";
        q.innerText = this.question + " +";

        let a = document.createElement("div");
        a.className = "answer";
        a.innerText = this.answer;

        q.onclick = function () {
            container.classList.toggle("active");

            if (container.classList.contains("active")) {
                q.innerText = q.innerText.replace("+", "-");
            } else {
                q.innerText = q.innerText.replace("-", "+");
            }
        };

        container.appendChild(q);
        container.appendChild(a);

        return container;
    }
}

let data = [
    new QAItem("What is JavaScript?", "JavaScript is a programming language for web."),
    new QAItem("What is HTML?", "HTML is used to structure web pages."),
    new QAItem("What is CSS?", "CSS is used to style web pages.")
];

let main = document.getElementById("qaContainer");

for (let i = 0; i < data.length; i++) {
    main.appendChild(data[i].render());
}