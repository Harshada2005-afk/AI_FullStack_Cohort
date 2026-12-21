// const express=require('express')
// const app=express()

// app.get('/', (req , res) => {
//     //res.writeHead(200,{'content-type':'text'})


//     // u can call only once
//     res.send("<h1>Hello Welcome To Express JS Server</h1>")
// })

// const PORT = 3000;
// const HOST = "localhost";

// app.listen(PORT, HOST, () => {
//     console.log(`Server is running at http://${HOST}:${PORT}`);
// });





const express = require('express');
const app = express();

app.get('/', (req, res) => {

res.send(`

<!DOCTYPE html>
<html lang="en">
<head>

<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Harshada | Portfolio</title>

<style>

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: Arial, sans-serif;
    background: #090914;
    color: white;
}

/* NAVBAR */

nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 22px 8%;
    background: #11111f;
    position: sticky;
    top: 0;
    z-index: 100;
    border-bottom: 1px solid #30204d;
}

.logo {
    font-size: 28px;
    font-weight: bold;
    color: #c084fc;
}

nav ul {
    display: flex;
    gap: 28px;
    list-style: none;
}

nav ul a {
    color: white;
    text-decoration: none;
    transition: 0.3s;
}

nav ul a:hover {
    color: #c084fc;
}

/* HERO */

.hero {
    min-height: 85vh;
    padding: 70px 10%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;

    background:
    radial-gradient(circle at 80% 30%, #4c1d9566, transparent 30%),
    linear-gradient(135deg, #090914, #17102c);
}

.hero-content {
    max-width: 600px;
}

.hero-content h3 {
    color: #c084fc;
    font-size: 26px;
    margin-bottom: 15px;
}

.hero-content h1 {
    font-size: 58px;
    margin-bottom: 15px;
}

.hero-content h1 span {
    color: #c084fc;
}

.hero-content h2 {
    color: #a78bfa;
    margin-bottom: 20px;
}

.hero-content p {
    color: #cbd5e1;
    line-height: 1.8;
    font-size: 17px;
}

.btn {
    display: inline-block;
    margin-top: 30px;
    padding: 14px 28px;
    background: linear-gradient(45deg, #7c3aed, #c026d3);
    color: white;
    text-decoration: none;
    border-radius: 30px;
    box-shadow: 0 5px 25px #9333ea66;
    transition: 0.3s;
}

.btn:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 35px #c084fc;
}

/* PROFILE */

.profile {
    width: 280px;
    height: 280px;
    border-radius: 50%;
    padding: 6px;
    background: linear-gradient(45deg, #9333ea, #ec4899);
    box-shadow: 0 0 40px #9333ea88;
    animation: float 3s ease-in-out infinite;
}

.profile img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
}

@keyframes float {
    0%, 100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-15px);
    }
}

/* COMMON SECTION */

section:not(.hero) {
    padding: 75px 10%;
}

.heading {
    text-align: center;
    font-size: 36px;
    margin-bottom: 40px;
}

.heading span {
    color: #c084fc;
}

/* ABOUT */

.about {
    text-align: center;
    max-width: 850px;
    margin: auto;
    color: #cbd5e1;
    font-size: 17px;
    line-height: 1.9;
}

/* SKILLS */

.skills {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 20px;
}

.skill {
    padding: 18px 30px;
    background: #19152b;
    border: 1px solid #7134a8;
    border-radius: 12px;
    color: #d8b4fe;
    transition: 0.3s;
}

.skill:hover {
    background: #7c3aed;
    color: white;
    transform: translateY(-7px);
}

/* PROJECTS */

.projects {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
}

.card {
    padding: 30px;
    border-radius: 18px;
    background: linear-gradient(145deg, #211735, #11111f);
    border: 1px solid #392653;
    transition: 0.3s;
}

.card:hover {
    transform: translateY(-10px);
    border-color: #c084fc;
    box-shadow: 0 10px 30px #9333ea33;
}

.card h2 {
    color: #c084fc;
    margin-bottom: 15px;
}

.card p {
    color: #cbd5e1;
    line-height: 1.7;
}

/* CONTACT */

.contact-box {
    max-width: 650px;
    margin: auto;
    padding: 35px;
    background: #19152b;
    border: 1px solid #7134a8;
    border-radius: 18px;
    text-align: center;
}

.contact-box p {
    color: #cbd5e1;
    margin: 15px;
}

.contact-box a {
    color: #c084fc;
    text-decoration: none;
}

/* FOOTER */

footer {
    text-align: center;
    padding: 25px;
    background: #11111f;
    color: #cbd5e1;
    border-top: 1px solid #392653;
}

footer span {
    color: #c084fc;
}

/* RESPONSIVE */

@media(max-width: 850px) {

    nav {
        flex-direction: column;
        gap: 20px;
    }

    nav ul {
        flex-wrap: wrap;
        justify-content: center;
    }

    .hero {
        flex-direction: column-reverse;
        text-align: center;
    }

    .hero-content h1 {
        font-size: 40px;
    }

    .profile {
        width: 220px;
        height: 220px;
    }

    .projects {
        grid-template-columns: 1fr;
    }
}

</style>

</head>

<body>

<!-- NAVBAR -->

<nav>

    <div class="logo">✦ Harshada Magar</div>

    <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
    </ul>

</nav>


<!-- HOME -->

<section class="hero" id="home">

    <div class="hero-content">

        <h3>Hello, I'm</h3>

        <h1>Harshada <span>Magar</span></h1>

        <h2>Full Stack Developer | AI Enthusiast</h2>

        <p>
            Passionate about creating modern web applications,
            exploring Artificial Intelligence and transforming
            creative ideas into innovative digital solutions.
        </p>

        <a href="#projects" class="btn">
            Explore My Work →
        </a>

    </div>

    <div class="profile">

        <img
        src="https://placehold.co/400x400/211735/c084fc?text=Your+Photo"
        alt="Profile Photo">

    </div>

</section>


<!-- ABOUT -->

<section id="about">

    <h1 class="heading">About <span>Me</span></h1>

    <p class="about">
        I am a Computer Engineering student passionate about
        technology, software development and Artificial Intelligence.

        I enjoy working on creative projects, learning new
        technologies and developing applications that solve
        real-world problems.
    </p>

</section>


<!-- SKILLS -->

<section id="skills">

    <h1 class="heading">My <span>Skills</span></h1>

    <div class="skills">

        <div class="skill">HTML</div>
        <div class="skill">CSS</div>
        <div class="skill">JavaScript</div>
        <div class="skill">React.js</div>
        <div class="skill">Node.js</div>
        <div class="skill">Express.js</div>
        <div class="skill">MongoDB</div>
        <div class="skill">Python</div>
        <div class="skill">C++</div>

    </div>

</section>


<!-- PROJECTS -->

<section id="projects">

    <h1 class="heading">My <span>Projects</span></h1>

    <div class="projects">

        <div class="card">
            <h2>🏠 CasaCraft Interiors</h2>
            <p>
                A web application for interior design
                and home decoration services.
            </p>
        </div>

        <div class="card">
            <h2>🔐 AI Phishing Detection</h2>
            <p>
                An AI-based system designed to identify
                suspicious and fraudulent emails.
            </p>
        </div>

        <div class="card">
            <h2>🤖 AI Assistant</h2>
            <p>
                A multilingual AI assistant with voice
                interaction and intelligent responses.
            </p>
        </div>

    </div>

</section>


<!-- CONTACT -->

<section id="contact">

    <h1 class="heading">Get In <span>Touch</span></h1>

    <div class="contact-box">

        <h2>Let's Connect!</h2>

        <p>
            Have an interesting project or opportunity?
            Feel free to connect with me.
        </p>

        <p>
            GitHub:
            <a href="https://github.com/Harshada2005-afk"
            target="_blank">Visit My GitHub</a>
        </p>

        <p>Email: your-email@example.com</p>

        <a href="mailto:your-email@example.com" class="btn">
            Send Me an Email
        </a>

    </div>

</section>


<!-- FOOTER -->

<footer>

    © 2026 Harshada Magar |
    Designed with <span>♥</span> using Express.js

</footer>

</body>
</html>

`);

});

const PORT = 3000;
const HOST = "localhost";

app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
});

