
    const letterText = `I know it was you, because I made this file only for you. Idk where or how to even start. It's been a great 1 month of journey with you, baby, a journey that is nothing but filled with love, and enjoyable moments with you.
    I always say na never kong inexpect to have someone in my life whom will love me for who I am and what I am. Someone who's scared to lose me in their life. I know that things were not easy for us at first, because of our past experiences, but I'm glad we were able to overcome it. I know na hindi ako perfect, and I know na I have a lot of flaws, but I'm glad you still accept me for who I am. Thank you. Thank you for loving me, for accepting me, for being patient with me, for being there for me. I know na hindi madali ang lahat sa atin, but I believe na together, we'll be able to overcome it. I love you, baby. I love you more than words can express. I love you more than anything in this world. I love you more than myself. I love you more than life itself. I know hindi pa tayo sure sa future natin, but I'm willing to take the risk, as long as it's with you. I want to be with you, I want to spend the rest of my life with you. I want to grow old with you. I want to be there for you, through thick and thin. I want to be your everything, and I want you to be mine. I want to be your partner, your lover, your best friend. I want to be the one you can always count on, the one you can always trust. I love you, baby. I love you more than anything in this world. I love you more than myself. I love you more than life itself. Thank you for being in my life. Thank you for loving me. Thank you for being you. I love you, baby. Always and forever.`;

    function showPage(pageId) {
      const pages = document.querySelectorAll('.container');
      pages.forEach(page => page.classList.remove('active'));
      document.getElementById(pageId).classList.add('active');

      if (pageId === "page3") {
        typeLetter(letterText, "letter", 0);
      }
    }

    function typeLetter(text, elementId, index) {
      if (index < text.length) {
        document.getElementById(elementId).innerHTML += text.charAt(index);
        setTimeout(() => typeLetter(text, elementId, index + 1), 25);
      }
    }

    // Form submission
    document.getElementById("nameForm").addEventListener("submit", function(event) {
      event.preventDefault();
      const name = document.getElementById("name").value;
      document.getElementById("userName").innerText = name;
      showPage("page2");

      // Play background music on first interaction
      const music = document.getElementById("bgMusic");
      music.play().catch(err => {
        console.log("Browser blocked autoplay until interaction.");
      });
    });

    // Alert before showing the letter
    function alertBeforeLetter() {
      const music = document.getElementById("bgMusic");
      music.play().catch(() => {}); // just in case

      const messages = [
        "Just keep clicking the OK button please ",
        "medyo matagal or mahaba to",
        "I've been doing this for days now",
        "nilagnat pa ako kaya di agad natapos HAHHAHAHHA",
        "pero worth it naman di ba? HAHAHAHAH",
        "I love you, baby",
        "I'm sorry, baby",
        "for not having a gift for you physically",
        "I have no money left na e HAHAHAHAHAHA",
        "but I hope this will do",
      ];

      function showAlerts(index = 0) {
        if (index < messages.length) {
          alert(messages[index]);
          showAlerts(index + 1);
        } else {

             showPage("page3");

        }
      }
     
      
showAlerts(); 

}

const images = [
    "images/pic1.jpg",
    "images/pic2.jpg",
    "images/pic3.jpg",
    "images/pic4.jpg",
    "images/pic5.jpg",
    "images/pic6.jpg",
    "images/pic7.jpg",
    "images/pic8.jpg",
    "images/pic9.jpg",
    "images/pic10.jpg",
    "images/pic11.jpg",
    "images/pic12.jpg",
    "images/pic13.jpg",
];

function createFloatingThing() {
  let element;

  if (Math.random() < 0.5) {
    element = document.createElement("div");
    element.textContent = "❤️";
    element.className = "floating heart";
    element.style.fontSize = Math.random() * 30 + 20 + "px"; 
  } else {
    element = document.createElement("img");
    element.src = images[Math.floor(Math.random() * images.length)];
    element.className = "floating pic";

    const size = Math.random() * 50 + 50;
    element.style.width = size + "px";
    element.style.height = "auto";
  }

  element.style.left = Math.random() * window.innerWidth + "px";

  document.body.appendChild(element);

  setTimeout(() => {
    element.remove();
  }, 8000);
}

setInterval(createFloatingThing, 1000);