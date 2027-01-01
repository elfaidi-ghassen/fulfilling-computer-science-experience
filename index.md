---
layout: layout.njk
title: FCSE
---

# FCSE



I don't recommend thinking of this as a strict roadmap. Instead, think of it as a curated list of resources and tips from someone who loves computer science and wants to share what actually worked for them. I tried my best to explain how I felt *while* learning and the moments things started to click.

I've been following curricula like [OSSU](https://cs.ossu.dev/#curriculum) or [Teach Yourself Computer Science](https://teachyourselfcs.com/). My goal with FCSE is to complement those courses and show students what lies ahead.

🚧 NB: Some sections are incomplete. Your feedback is welcome!

## Table of Contents

- [FCSE](#fcse)
  - [Table of Contents](#table-of-contents)
  - [Reading and Writing](#reading-and-writing)
  - [Learning and Metacognition](#learning-and-metacognition)
  - [Critical Thinking and Reasoning](#critical-thinking-and-reasoning)
  - [Programming](#programming)
    - [Systematic Program Design](#systematic-program-design)
    - [Programming Languages: Part A, B and C](#programming-languages-part-a-b-and-c)
  - [Teaching](#teaching)
    - [Uncommon Sense Teaching](#uncommon-sense-teaching)
    - [JavaScript: The Hard Parts](#javascript-the-hard-parts)
  - [Design Patterns](#design-patterns)
  - [Computer Architecture](#computer-architecture)
    - [The Elements of Computing Systems](#the-elements-of-computing-systems)
    - [Powers of 2](#powers-of-2)
  - [Operating Systems](#operating-systems)
    - [Virtualization](#virtualization)
    - [Concurrency](#concurrency)
    - [Persistence](#persistence)
  - [Computer Networking](#computer-networking)
    - [Projects](#projects)
      - [Multithreaded HTTP Server](#multithreaded-http-server)
    - [Further Recommendations](#further-recommendations)
  - [Mathematics](#mathematics)
    - [FAQ](#faq)
  - [Algorithms and Data Structures](#algorithms-and-data-structures)
  - [CS Tools](#cs-tools)
    - [The Missing Semester Course](#the-missing-semester-course)
    - [Head First Git](#head-first-git)
    - [Unix Power Tools](#unix-power-tools)
  - [CS Ethics](#cs-ethics)
  - [Communication Skills](#communication-skills)
  - [Accounting and Personal Finance](#accounting-and-personal-finance)
  - [Final Notes](#final-notes)



<!-- add photos of instructors.. -->

<!-- from CS journal...
- Basic Online Communication Skills
- use a REPL
- Basic IT skills for everyone -->

<!-- > "Malik was asked, 'What do you say about seeking knowledge?' He said: 'It is good and beautiful — but look first to the knowledge you need from the moment you wake up until evening, and commit to that". -->

<!-- programming concepts often neglected
- (Some Useful Programming Concepts section)
- PLABC/HtC
- Computer Networking: A Top Down Approach
The Missing Semester
?Learning How to Learn

Machine Learning
Head First Git

UML Distilled -->

<!-- 
## Summary...

This is a very opinionated CS curriculum.
core values
- learning isn't always fun
- importance of language and attention to linguistic nuance



**Programming and building software** is important. You need a good introduction to computer science.
After that a deeper introduction to programming => SPD.
After that we recommend two courses:-
- Programming Languages / it will give you a deeper understanding of programming and you'll make some really deep connections.


after that, Software Engineering.
we recommend that you learn modern web development, it's very rewarding and can expose you to a lot of experiences.
- We recommend reading Pragmatic Programmer along the way
- Hard Parts of JavaScript
- Fullstaclopen
- ...

Learning theory is important


Computer Networks.
Build a web server
Build an SMTP client

Operating Systems.
Build a shell.


CS Theory
- discrete math and algorithms...


AI/ML...



> Learning is not always fun

Our goal is to create a fulfilling curriculum, a journey to become a well-rounded software engineer. -->

<!-- ### Human Languages -->
<!-- - The more you invest in language learning, the better.
- The English language is *extremely valuable* for studying computer science. The more you spend studying it, the better.
- Some of the best resources in the field are in English.
- Learning English just through video games and TV series is almost always not enough; I've seen some people claiming that it was enough, but in reality they struggled at reading and writing well. You need a *good instructor*, whether in person or online, and complement it with a lot of exposure to content from that language. Both are important.
- Being able to write well and read complex subjects doesn't automatically translate into being a good communicator. You need to communicate a lot in your own language and in other languages you're learning. This needs a lot of practice.
  - I recommend trying **Episoden** — it's a free (at least for now) website where you can talk in English with random people at the same level as you for just 7-minute meetings. They also provide topics to be discussed. It's a pretty good community.
- Improving your English accent might be useful.
- You don't have to wait until you improve your English skills to a certain level before diving into CS; you can study English in parallel. -->


<!-- ## Engineering Daybook -->

## Reading and Writing
Some people say that nowadays, with AI tools, all you need is English. But as one CS professor once put it, "*I wish you could read!*".
<!-- First, if you can read and write, be grateful. Maybe you've never seen the eyes of a person who is illiterate.  yourself is a gift. -->

Reading and writing (and thinking) *well* is not easy. These skills must be developed.

While I firmly believe that reading books is not the only path to knowledge, I strongly recommend that learners develop the skill of reading. It can be challenging when we're not used to it: the act of reading itself can be difficult, and it requires persistence and time until our eyes get used to it. But once that happens, we'll often start to enjoy the process.

Andy Hunt and Dave Thomas, in The Pragmatic Programmer, recommend reading at least one technical book every month. This won't be easy at the start of your journey, but at some point after you've learned the fundamentals of computer science and built a strong arsenal of terms and concepts, it gets easier.

[Remzi Arpaci-Dusseau](https://pages.cs.wisc.edu/~remzi/), the co-author of OSTEP, in his so-called *words of wisdom*, highly recommends that students get into the habit of *reflecting* on their learning and experiences. We often talk about the importance of having experiences, but "experience is not the same as wisdom": to have wisdom, you need *both* experience and reflection.
It's so easy to forget about reflection in the rapid world we live in; sometimes it feels we've never been this distant from ourselves. Heck, sometimes we even forget to enjoy the small wins and achievements and just keep focusing on the next book or course. Don't do that.

We have two recommendations:
- **Create a personal blog** where you share what you're learning and your insights. Write about the books you're reading and your experiences, try to make connections to other works and find nuance.
- The Pragmatic Programmer recommends **keeping an Engineering Daybook**. This is inspired by logbooks that electrical and mechanical engineers often keep. It's a physical notebook where you record things related to your work: a place where you sketch ideas or plans, take notes in meetings, record variable data when debugging, note issues you find in a codebase, write down lessons you've learned, doodle, and more.

<!-- #todo: picture of my notebooks -->



<!-- - (?) The Elements of Style. It's not clear whether this books should be recommended or not. -->

<!-- > we recommend reading a technical book every month. -->

## Learning and Metacognition

<figure class="book-image"><img src="/assets/images/books/mind-for-numbers.png" alt="Cover of A Mind for Numbers" width="321"><figcaption></figcaption></figure>

Learning well itself is a skill worth investing your time in. Imagine that you could improve your learning rate by just 10%; consider the impact that could have over a lifetime!
Our recommended resource is [Learning How to Learn](https://www.coursera.org/learn/learning-how-to-learn).
Understanding how we learn gives you empathy for yourself and your learning challenges. What I mean is the state in which I can observe my struggles from above, then ask good questions about why I struggle with something and how to solve it, all while being kind to myself and my struggles. That's the power of metacognition.
The course is based on the book *A Mind for Numbers*, so you can read it instead.


## Critical Thinking and Reasoning

<figure class="book-image"><img src="/assets/images/books/50-great-myths.png" alt="Cover of 50 Great Myths of Popular Psychology" width="321"><figcaption></figcaption></figure>


- **[50 Great Myths of Popular Psychology](https://www.amazon.co.uk/dp/1405131128?lv=shuf&channelId=415&plpRedirect=mhFallback)**: Using common myths in pop psychology, the book teaches critical thinking and how to evaluate claims. This is one of my favorite books.


- **[Critical Thinking](https://www.coursera.org/specializations/critical-thinking)**, by Barbara Oakley et al: This course covers essential topics like logical fallacies, deductive reasoning, and cognitive biases. It explores how our brains can trick us and provides tools to recognize when we’re falling into those traps. Full of interesting insights.

<!-- - **Speak Freely, Think Critically**, By Barbara Oakley, via Coursera -->

- [**Understanding Medical Research**](https://www.coursera.org/learn/medical-research): The course will teach you how to read a medical paper and how to know if it's a good one.


## Programming
### Systematic Program Design
Most courses teach a programming language, but few are like this one.
This course attempts to teach students how to think and solve problems like experienced programmers such as *Peter Norvig*. You may have heard about Peter: he's a great programmer whose solutions tend to be beautiful and elegant. He also has a very interesting approach to solving problems. This course, based on the amazing book How to Design Programs, teaches subtle programming skills in a way that's extremely direct and explicit. The idea is brilliant: using *Design Recipes*, a step-by-step process for solving problems, inspired by how great programmers work. If you've taken courses on pedagogy and learning, you'll immediately notice that this course is doing something truly amazing and different.

But allow me to go off on a tangent: when we tell a beginner, "you should think like a programmer" or "focus on problem-solving and critical thinking, not syntax," we're not helping them! It sounds like good advice, but it's not useful. I still remember how it feels to hear such advice, and it's very frustrating.

I didn't realize how important it was immediately. I used to hear that "you should learn functional programming because it will change the way you think about programming" and so on, but I never found someone who explained how that works. If you feel the same, then I hope that after taking this course you'll have some realizations. Yeah, functional programming, and especially this course, might rewire your brain forever!

Studying FP also helps students internalize fundamental concepts such as what *evaluation* is about and what *values* and *expressions* are.

Functional programming also teaches you how to see everything as a function. Combined with the previous point about evaluation, it completely changed my perspective on many things.


Here's an example: when I was learning about promises in JavaScript, a very challenging concept, I would see code like this:
```
let p = fetch(URL).then(f1).then(f2);
```
It didn't click; most tutorials didn't explain what was going on. I didn't even blame myself for not understanding. I thought that those tutorials were doing something wrong: they didn't explain how things evaluate!

What I was seeing was the following:

```
let p = dot(dot(fetch(URL), then(f1)), then(f2))
```

I kept asking myself: what does fetch(URL) evaluate to? And what happens when I call then(f1) on whatever that evaluates to, and so on? After some time, and thanks to some good resources, it clicked. Once I understood how things evaluate, everything made sense and became really simple. I was even able to write [my own version](https://gist.github.com/elfaidi-ghassen/afcbe60ca9039d74be93d568c01bc19e) of `Promise.all`, which is considered a fairly advanced promise challenge.

A year after taking SPD, I noticed that it had even changed the way I see math. For example, when I studied linear programming problems in mathematical optimization or when I faced a homework problem or an exam, I found myself spending time trying to understand the shape of the data (a key idea in SPD).

Here's a very simple example: let's say we have a graph G=(V, E). I start to think, what do V and E evaluate to? I see it as `G=({1, 2, 3, 4}, {{1, 2}, {2, 3}})`. When someone introduces a new symbol, I immediately try to reason about its *shape*: its data representation.

And then writing the following seems obvious:

`for all e in V, for all i, j in E, ...`

Understanding the shape of data actually helps in problem solving.

I also believe my math skills in general improved a bit thanks to that course. I remember being stuck on a problem in a probability exam. It was hard, and then I started making examples (another key concept in SPD), imagining the "data," the shape of the input, and suddenly it clicked. At that moment, SPD immediately crossed my mind, and I felt so happy.

Finally, at the very least, I think studying that course will help you get the most out of Dan Grossman's *Programming Languages* course, which is by far one of the best and most useful courses I have ever taken.

Gregor Kiczales isn't the kind of professor who says, "this course will change how you think forever"; it seems he is way too nice! He's not a marketing guy. But you should trust the teacher: learning is a relationship, and you're not "self-taught." If you can't trust the teacher and the material, it's harder to learn well.

I still remember taking this course during the summer of my first year at university. I would see some of my friends and classmates studying React and talking about fancy new technologies. Honestly, it was painful, and sometimes I felt I was wasting my time. I think I could have learned even more, or at the very least, had more fun while learning, if I had trusted the material more.

### Programming Languages: Part A, B and C
> "but if you have big ideas, you have to use big words to express them, haven't you?" - Anne of Green Gables

This course will take the foundation and intuitions you built in Systematic Program Design and offer you a mesmerizing experience through the realm of programming languages. This is probably the most useful programming course out there. Dan Grossman is such a great teacher, his love for programming and programming languages is contagious!

The course uses three languages: ML, Racket, and Ruby, to teach many important ideas and concepts in programming languages. By the end of the course, you'll start to see programming languages very differently.

The course starts off with some really important definitions, such as what an expression or a value is.

> A value is an expression that evaluates to itself

That is one of my favorite definitions in computer science, it's so beautiful and elegant.

Also, the first time I heard the term *binding* was in this course, and I didn't understand it at first. For example, consider a statement like `x = 10`. I'm used to hearing terms like assignment or "we assign the value 10 to x," but Professor Dan used the term binding: "to bind x to the value 10" or "x is bound to 10."

Basically, a binding is a mapping (which is also a very useful term in CS and math: think of a hash map or dictionary, where you map keys to values), that is, "to map x to the value 10." This is important because we can bind names to values; it's a more general concept than assignment.

For example, when you define a function, you're also creating a binding. The same applies when you import a function in Python, for instance, `from math import sqrt`. That statement creates a binding; that is, it maps the name `sqrt` to the function object.

This will become even clearer when the concept of an environment is explained. (It's often called "context" instead in the JavaScript world.)

One benefit of the course is that it helps you build a powerful vocabulary of terms and concepts for discussing programming languages and programming problems with high precision. I felt like a more mature programmer after the course. For instance, I wrote this [question](https://stackoverflow.com/questions/79537353/how-does-the-left-hand-side-lhs-of-an-assignment-evaluate-in-c) on Stack Overflow to discuss a problem I encountered while trying to understand how pointers evaluate in C (I used to think C was a normal language :D). I used to be unable to articulate my thoughts about programs like that!


> The purpose of software is to take simple language constructs and combine them with human ingenuity to create complex systems. - Dan Grossman

A final note: unlike what the course suggests, I actually recommend studying OOP in a statically typed language like Java or C# first. I think it would improve your learning experience.

## Teaching
### Uncommon Sense Teaching

> "Learning isn't always fun"

> "The art of teaching is making learning seem worth the effort, even when it's difficult."


I really believe improving one's teaching skills is a great idea because we're all teachers in one way or another, whether at work explaining something to colleagues or at home understanding why our children are struggling with something.

In Uncommon Sense Teaching, an engineer, a neuroscientist, and a teacher teamed up to create one of the coolest learning experiences I've ever had the pleasure of seeing.


### JavaScript: The Hard Parts
This course is only available on Masters.dev (previously, FrontendMasters).
You may wonder why a JavaScript course is here. Simply put, Will Sentance, the instructor, is such a talented teacher. He's so effective that watching him explain programming concepts itself is a learning experience.
The course also explains JavaScript well, including asynchronous programming, closures, and so on. If you've taken Programming Languages, you'll notice how he explains deep concepts like evaluation in a way that's accessible to everyone.

## Design Patterns
Prerequisite: basic UML knowledge. I *highly* recommend reading the first couple of chapters of UML Distilled by Martin Fowler.

Design patterns are considered a somewhat advanced topic because they require experience building large programs and having to modify them over time.

I have built a couple of medium-sized programs before with a couple of thousands of lines of code, but I only fully grasped what it means for software to be easy or hard to maintain and update on my first internship. The first thing I noticed was that there were too many files, so using VS Code's sidebar to search for files was useless; which also gave me an aha moment on why good file names are important. And then I started to build the intuition: if a change in spec makes me change 30 parts of the code over 20 files, then probably something is wrong about that code area, and probably a refactoring is needed. Again, what I'm saying is that real friction trying to work with a large codebase written by someone else is very important experience.

It is highly recommended that you build some large projects before starting. They need to be large enough that you don't get them right from the start and need to make tons of *changes*.

Before studying *design patterns*, I highly recommend reading the following sections of ***The Pragmatic Programmer***, second edition, chapter 2, topics 8, 9, 10 and 11. They beautifully explain how everything we do is all about change.

<!-- <aside class="sidenote">
  <span class="sidenote-label">Reading note</span>
  Second edition, chapter 2: topics 8–11.
</aside> -->

Finally, the recommended resource for learning design patterns is ***Head First Design Patterns***. It's the best book to get into design patterns.

It's important to deeply understand why and how each pattern can help make your software *easier to change*. That's why patterns matter.

If you've taken Dan's Programming Languages course, you already have a very good understanding of this idea: FP versus OOP and how each paradigm can make software easier or harder to maintain.


## Computer Architecture
### The Elements of Computing Systems
The recommended resource for studying computer architecture is the book *The Elements of Computing Systems*. There is also a course, Nand to Tetris, based on the book.
The first part of the book and all the learning material are freely available on the [course website](https://www.nand2tetris.org/course).

The course teaches the main concepts in computer architecture. It is not comprehensive by any means, but that's not the goal. It seeks to help students see the big picture and understand how computers work by giving them a taste of each abstraction layer. If you don't know what an *abstraction layer* means, don't worry: this is the first topic the course covers.
**Abstraction** is one of the most foundational concepts in computer science, and once you understand it, you'll suddenly start seeing things very differently. The course also teaches what we like to call "API thinking": thinking in terms of the provided operations and what they do, rather than how they work. Building each layer of abstraction on your own will help you internalize these concepts, and when you take other courses, you'll start to see abstractions everywhere.

At some point in your journey, you'll probably notice that you're feeling more comfortable dealing with new abstractions and are no longer irritated when you don't understand how something works. By that point, you've built and used many abstraction layers on your own, so they no longer seem magical.

<!-- leaky abstractions ? -->
<img src="/assets/images/courses/nand.png" alt="" width="100%"/>

I suggest that you document your journey, either in your blog or in your engineering daybook. We also recommend counting the total number of transistors needed to build your CPU. You can use the fact that a NAND gate requires 4 transistors. For example, the final CPU I built had 15,912 transistors! I found this experience quite fulfilling. It's really satisfying, and you'll feel you can build anything!


### Powers of 2

We recommend that you memorize powers of two at least up to 2¹⁰. Here are some memory tricks:

2**⁶** = **6**4 (starts with 6)

2**¹⁰** = **10**24 (starts with 10)

<!-- We recommend using flashcards -->

They can be helpful for converting from binary to decimal, knowing how many numbers you can make with n bits, etc. But there is a more interesting use case, **approximating large powers**:
First you need to commit those numbers to memory:
- 2¹⁰ = 10³ (1 thousand)
- 2²⁰ = 10⁶ (1 million)
- 2³⁰ = 10⁹ (1 billion)

Now let's say you want to approximate 2¹⁶ for a quick *back-of-the-envelope calculation*:
Then, we know that 2¹⁶ = 2¹⁰ × 2⁶ ≈ 10³ × 64 = 64K
<!-- TODO: practice sheet -->
<!-- https://srtate.github.io/classes/481.s25/rand_estimation.html -->

<!-- - memorize ASCII codes for 0, A and a. -->
This recommendation is based on the observation that many great software engineers memorize these powers. It is also considered common wisdom in computer architecture and system design to learn how to do these calculations. It is especially helpful when doing back-of-the-envelope calculations. We believe that being able to estimate well and having a sense of magnitude are part of being a great engineer.
For more readings:
- Pragmatic Programmer, Second Edition, Chapter 2, Topic 15: Estimation
- [Estimation with Powers of Two](https://srtate.github.io/classes/481.s25/rand_estimation.html)



<!-- connection between math and OOP -->

<!-- explan how the website works -->

## Operating Systems

**Resource:** *Operating Systems: Three Easy Pieces* (OSTEP) by Remzi Arpaci-Dusseau and Andrea Arpaci-Dusseau.
[Book Website](https://pages.cs.wisc.edu/~remzi/OSTEP/), [Lecture Videos.](https://www.youtube.com/playlist?list=PLBZBJbE_rGRV8D7XZ08LK6z-4zPoWzu5H)

<figure class="book-image"><img src="/assets/images/books/ostep.png" alt="Cover of 50 Great Myths of Popular Psychology" width="321"><figcaption></figcaption></figure>


The OS is such a fascinating piece of software. It is very complex and full of engineering wisdom. That is why studying Operating Systems is an extremely important part of CS education.

I will give you an example of why studying OS is helpful. At some point in other courses you might learn the definition of a compiler:

> a compiler is software that translates the source code into a different representation (target code).



That is an absolutely correct and beautiful definition in my opinion, but it is very *abstract*.

I found that studying OS gave me a new lens through which to think about other concepts. For example, you will clearly see that a compiler is just a program (that is, a file in the filesystem that contains instructions) that you can run using the APIs provided by the OS. The program becomes a process (a running program), and that running program reads the source-code file, transforms it, and writes it back to another file. It takes time to build this understanding, but at some point it becomes automatic. Whenever you encounter a new piece of software or an idea, you start using the concepts you learned in operating systems to reason about it.

OSTEP is a great book. It is very lighthearted and made me laugh out loud so many times. It has succeeded in turning a topic that is often considered boring into a very fun experience.

The book is divided into three parts.


### Virtualization
You will learn about two really important concepts: the process and memory abstractions.

After completing this part, **I HIGHLY recommend building a shell** (e.g., in Python). Building a shell is a very rewarding experience. You will start to see processes differently!

### Concurrency

> It is a wonderful and hard problem, and should make your mind hurt (a bit). If it doesn’t, then you don’t understand! Keep working until your head hurts; you then know you’re headed in the right direction. At that point, take a break; we don’t want your head hurting too much. - OSTEP

<!-- I took a more advanced OS class in college and it focused a lot on concurrency and sadly I didn't understand much from it. I really needed to pass that class, so I decided to focus on reading the concurrency chapter. It was challenging but really fun to read. I remember spending an entire week reading it like crazy. Each time someone knocked on the door and asked me what I was doing - "I'm studying OSTEP!" I remember even skipping class a couple of times. I would tell my roommate "You go understand what's going on there, I'll keep reading OSTEP", then we would meet and try to understand this puzzle. It was really fun, and OSTEP is actually very accessible and down to earth. -->

I absolutely think you should read this chapter. It contains some very important concepts and terms (e.g., thread-safe and atomic operations) that you should know. The book starts with a great example (incrementing a global counter) that has a special place in my heart. It connects beautifully with what you learned in computer architecture. That example made everything fit together and made me realize what a wicked problem we are dealing with.

### Persistence
It is all about I/O: how we store data persistently (e.g., on an HDD) and the software in the OS that handles this. It also explains the file-system API, which I found pretty neat.

I especially loved the first sections on how I/O devices actually work. I really liked the mental model, that is, seeing how devices like hard disks or a mouse actually contain registers, and how the CPU will read and write to those registers to issue operations. (Similar to how keyboard and screen work in Nand2Tetris).

Overall, OSTEP does an amazing job at building intuitions and making intimidating OS concepts feel really straightforward. You see it everywhere in the book, and I think that is what good teaching is about.



## Computer Networking

Studying computer networks is instantly rewarding: you start to understand the networking jargon you keep hearing everywhere. At some point, it'll be hard to imagine life before you learned those concepts and terms.

I recommend *[Computer Networking: A Top-Down Approach](https://gaia.cs.umass.edu/kurose_ross/)*. If you prefer videos you can also find [video lectures](https://gaia.cs.umass.edu/kurose_ross/lectures.php) by Jim Kurose, one of the authors of the book.

 The book is accompanied by a lot of extra content available for free on the [course website](https://gaia.cs.umass.edu/kurose_ross/index.php). **The Wireshark labs** are amazing and worth doing. I *highly* recommend printing the labs and packet traces, then annotate them and take notes. That would make the experience much more fun and memorable.

  <!-- (In general, I think a printer is a great investment for learners!) -->

<figure class="book-image">
  <img src="/assets/images/books/networks.png" alt="" width="400" height="">
  <figcaption></figcaption>
</figure>

The first two chapters *alone* are more than enough to reach a pretty good understanding of networks, that's enough for most software developers. In fact, by the end of chapter 2, if you do the **projects**, you will have built an *HTTP server*, *SMTP server*, *UDP ping*, and a *proxy server* from scratch.

The third chapter is about the transport layer and goes into detail about the principles of reliable data transfer. Chapters 4 and 5 focus on the network layer. You'll learn all about IP addresses, how routers work, and even the algorithms behind routing (it turns out Dijkstra's and Bellman's algorithms are actually used in practice!)
In chapter six, you'll study the link layer and Ethernet. At this point, you understand everything that happens when you type `google.com` in the browser and hit Enter. This is a great achievement in your career.

Chapter 7 is all about *wireless networks*, a very interesting and useful topic. At the end of the chapter, you'll have a solid understanding of how WiFi works. Understanding how access points (APs) work will help you understand how large wireless networks (e.g., in universities and coffee shops) work. There is also a cool section about the concept of *mobility*: what happens when you switch from one AP to another? How is the connection preserved?

Chapter 8 is about security in computer networks, a very important topic. The book starts by explaining the principles of cryptography, discussing topics like symmetric/asymmetric encryption, hash functions, and signatures. It then explains how they're used in computer networks: securing emails, PGP, TLS, and much more.


### Projects

#### Multithreaded HTTP Server
- Building an HTTP server can teach you a lot about how the web works. I found the experience very helpful later on when I studied web development.
- Start with a very simple server that just receives the request and prints it. Send requests to your server from a browser and study the received string.
- After that, try to turn that request into a data structure, e.g., a dictionary or object. This process is called *parsing*: turning a string into a structure in memory. Organize parsing into its own module. Then work on the response side.
- Using a browser, try requesting an HTML file that has a link to CSS file. Observe what happens. How many requests did the browser make? You can start the browser's *devtools* using F12 and observe the *network tab*. It's a great learning and debugging tool.
- Try to implement *gzip compression* to reduce traffic.
- Implement logging, write information about each request in a log text file.
- *Separate the configuration from the code*. This is a good practice in software development, and there are many benefits to it. You can read The Pragmatic Programmer, Chapter 5, Topic 32, for more details on the advantages of this approach. You can use JSON, XML, or whatever you prefer for configuration.

```json
{
  "port": 8080,
  "root": "C:/user/pc/mywebsite",
  "gzip": true,
  "index": "index.html",
  "log_file": "C:/user/pc/logs/http.log",
  ...
}
```

- One main advantage is the ability to change the server's configuration without having to restart the server. One approach is to use *signals* to make the running process execute code for certain events.
- Implement this API:
```
myserver serve
myserver reload
```
- Implement *graceful shutdown*: when you use `Ctrl-C` to stop the server, it will first finish serving the current requests, then release resources.

```
$ server.py
server is running on port 8080...
^C
shutting down gracefully...
please wait...
the server is down.

```

- Challenge: Add *multithreading* to your server using a *threadpool*. 
- Advanced: If you've read OSTEP, try to implement the thread pool pattern on your own.
- Advanced: try using different concurrency models, for instance, an event loop with `asyncio`.
- Reading: [Architecture of Open Source Applications, Nginx](https://aosabook.org/en/v2/nginx.html)
- Challenge: allow your server to serve multiple websites at the same time. Each website's files should be stored in a separate folder. Here is a proposed configuration format. You can edit the `/etc/hosts` file to point the domain "blog.com" or "blog.test" to localhost. Now you can use it in the browser. Your server should distinguish which website to serve based on the `Host` field that the browser adds to the request.

```json
{
  "port": 8080,
  "root": "C:/user/pc/mywebsite",
  "gzip": true,
  "index": "index.html",
  "log_file": "C:/user/pc/logs/http.log",
  "servers": {
    "myblog": {
      "host": "blog.local",
      "path": "C:/user/pc/blog"
    },
    "shop": {
      "host": "www.shop.local",
      "path": "C:/user/pc/shop"
    }
  }
}
```

 
<!-- #### SMTP Client -->

### Further Recommendations
<!-- - Search "OSI model" and understand what's it about. -->



<!-- Here are some things you will learn:

*   When you type google.com and press enter, you will know exactly what happens behind the scenes.
*   You will understand those terms you keep hearing everywhere: Router, MAC, IP, DNS, etc.
*   You will deeply understand what a server is. You will even implement your own servers and understand what it means for an application to be on the internet.
*   You will understand what the internet is and how it works.
*   You will learn about protocols and realize they are just a bunch of standardized text files (called RFCs), and that people implement them (e.g. a browser implements the HTTP protocol).
*   It is very useful to have some idea about how wireless networks work because they are everywhere! Especially WiFi. The book covers it well. -->

<!-- ### Some Tips

When you read the DNS section in chapter 2, buy a domain name from a registrar (e.g., Namecheap). It is around $10 per year, but what you learn will stick with you forever! If you are a student, try getting a domain from the GitHub Student Developer Pack for free.

For instance, you can host a static website on GitHub Pages or Cloudflare Pages for free. They will give you something like `yourusername.github.io`. You can easily change this to the domain you bought, effectively pointing your domain to the default domain GitHub gave you.

Remember, if you buy a domain like `yourname.com`, you can add as many prefixes as you want. You can create subdomains like `blog.yourname.com` or basically `ANYTHING.yourname.com`, and even an email address like `pm@yourname.com`.

Also, at some point later it might be worth getting a VPS (basically a server you can SSH into) where you can practice even more. [Landchad](https://landchad.net/) is a nice little resource that explains how to do it and the basics of managing a VPS and hosting whatever you want. -->

<!-- ## Teaching -->
<!-- We th -->
<!-- (work in progress) -->
<!-- - How to Lie with Statistics -->
<!-- - When you quote someone, make sure you quote them as accurately as possible. Don't make up quotes. It builds trust. -->
<!-- - Learn the basics of scientific writing, and learn how to read a scientific paper. -->
  <!-- - The use of em dashes and semi-colons is not necessarily a sign of AI writing. Writers have been using them for ages. -->
  <!-- - Recommended papers you can start with — I recommend ***printing them*** and annotating them with a pen. -->
<!-- - When you quote a book or something and want to add context, use `[]`. Never change someone's quote. It also builds trust with the reader. -->
<!-- - TODO: How to argue well with someone, based on the *Fiqh al-Nafs* school of psychology. -->
<!-- - A book about logical fallacies. (Note: thinking too much about logical fallacies might be bad.) -->
<!-- - Reading books is important. -->


## Mathematics
(this section is under review)

Why the heck do I need this math for? In our curriculum, it's for *Algorithms*.
We do believe that studying algorithms well can be a very beautiful and rewarding experience, and studying well requires some math skill.
Calculus is a beautiful subject (though some people's experience with it is unpleasant), linear algebra is awesome and can be helpful when studying machine learning and computer graphics. Probability and statistics are great topics too. But if you have to choose one subset of math with the greatest ROI, it is **Discrete Mathematics**.
<figure class="book-image">
    <img src="/assets/images/books/discrete.png" alt="Cover of DM">
    <!-- <figcaption>DM</figcaption> -->
</figure>

When you study discrete math well and then study algorithms from a good source, it will feel great. It may even make you fall in love with computer science.
Again, one of the main ideas in our curriculum is that effective learning does not necessarily mean enjoyable learning. Studying math (and algorithms, for that matter) isn't necessarily fun at every moment, but we believe it's worthwhile.
The recommended resource is [Discrete Mathematics with Applications, 5th Edition by Susanna S. Epp](https://www.amazon.com/Discrete-Mathematics-Applications-Susanna-Epp/dp/1337694193). It is a very gentle introduction to discrete mathematics and covers pretty much everything you'll need to prepare for an algorithms course. Even if you have no idea what ∀ or ∃ mean, that's totally fine; the book will explain everything you need. In fact, if your relationship with math hasn't been going well, this book might change that.


The first chapter, named *Speaking Mathematically*, is extremely important, especially if English isn't your native language and you haven't studied math in English in high school. The chapter will teach you how to speak the language of math. I highly recommend doing all the exercises, speaking out loud, and discussing mathematical expressions.
One of the goals of our curriculum is to teach attention to nuance in language. You should pay attention to how specific terms and language is used. You need to be able to read mathematical expressions on your own. This also helps you communicate with others.
After that, chapters 2 to 5 will teach you *mathematical logic* and *proof writing*. Being able to write proofs can be empowering. It's very important to be able to write direct proofs, proofs by contradiction and contraposition, and proofs by induction (both regular and strong induction). When it comes to proofs, **you should drill the skill**. After understanding how they work, write lots of proofs on your own and complete the problem sets until it becomes natural.
At the start, we recommend that you pay attention to the definitions and commit them to memory. For example, when the book defines what a mathematical *statement* means, you should commit it to memory and seek to understand how the following concepts build on top of it.

That feeling when you're finally able to write proofs on your own is empowering. We definitely recommend spending good time on this, it is really one of the best experiences in CS. It's like when you start a new sport and you see yourself getting better at it day after day. If you don't run we recommend that you start running and observe how you can improve. It's a feeling we don't appreciate enough.

At the end of this part, you'll have an arsenal of mathematical terms: you'll know what *vacuous truth, lemmas, corollaries, theorems, propositions, statements, deduction, abduction, axioms, modus ponens, modus tollens, inference, arguments, soundness, validity*, and much more mean.
There is a lot of wisdom pieces thrown here and there in the book, including that even in math, we actually have a set of axioms that we just assume true without proofs. This is related to very fun epistemological discussion. But it's important to realize that after the first five chapters, you have unlocked *a new way of seeking knowledge: deductive reasoning*. **This is the heart of mathematics**.

The next areas of interest are chapters 6 and 9. Working knowledge of set theory is pretty useful, and it's a prerequisite for studying chapter 9: discrete probability and counting. This will be especially important later for the analysis of randomized algorithms. Study it well now for a very rewarding experience when you finally understand the runtime analysis of the Quicksort algorithm. We recommend completing all the chapters of the book.

#todo diagram showing the chapter dependencies
#solutions link

It may be worth noting that what you study won't just help you with algorithms; you'll use it in other areas too! For example, if you take CS50 AI, you'll build an AI to solve the Knights and Knaves puzzle that appears in the book. You can even use this knowledge of deductive inference to build an AI for playing Minesweeper!

### FAQ
- what about calculus? isn't it important?
  - I like to believe that calculus is added to CS curricula to toughen students a little. It's actually a beautiful area of mathematics. I cried twice because of calculus: once after my first calculus midterm, and once when I finally understood the concept of distance while studying metric spaces in Calculus 3 and suddenly the idea of mathematical abstraction clicked. It can probably help students reach the so-called "mathematical maturity." Even if you plan to study it, I highly recommend studying proofs first; it will make the experience more valuable. You'll learn how to solve complicated integrals, apply the chain rule, and use cool tricks that change the coordinate system to make problems easier. That's good stuff, but in our curriculum it's not a priority for studying computer science. If you know the fundamentals, such as what taking a derivative actually means, that's good enough to get started.
- Ok, but what about *machine learning*? Of course I need lots of *linear algebra* right?
  - You can get really good at building practical AI and machine learning systems without a lot of mathematical knowledge. In fact, many resources teach just enough linear algebra and calculus to understand how machine learning algorithms work. We recommend using such resources. If you fall in love with the field and decide you want to dig deeper, you might want to pick up a linear algebra textbook.


<!-- 

head first data analysis....

"There are no assumptions when you do math" is not true. you have to start with a set of axioms.

example of axiom: a = b and b = c then a = c


There are a couple of benefits of studying algorithms; the main purpose is learning about the greatest hits in CS. You will also learn a couple of super cool data structures like heaps (aka priority queues), Bloom filters, etc.

This is a math class by the way. It's not supposed to be a fun class. Remember, the most important rule in learning: *learning is not always fun*.

I recommend taking notes in a notebook. In fact, if you can get a notebook specifically for this course, it would be better. It will make the overall experience easier and more memorable, and it will help you make connections faster.

You should not go into an *algorithms course* without programming experience. Please note that an algorithms course is not a programming course that happens to be teaching algorithms... that's cool, but an algorithms course is a different kind of experience. Even without taking an algorithms course, in the HtDP course, learners are able to program from scratch a solution to a graph problem using backtracking. I learned about hashmaps long before an algorithms course and I was using them extremely well. An algorithms course is not about all that. It's a deep dive into the best hits in CS. In fact, programming experience is a prerequisite to algorithms courses; it's much harder to enjoy such a course without knowing how to program well.

The Pragmatic Programmer.

<figure class="book-image">
  <img src="/assets/images/books/pragmatic-programmer.jpg" alt="Cover of The Pragmatic Programmer, 20th Anniversary Edition" width="2080" height="2720">
  <figcaption>David Thomas and Andrew Hunt</figcaption>
</figure>

Correctness of algorithms. Design of algorithms. Running time.

A couple of surprises: DP is actually easy. D&C is f**** hard.

This is also an opportunity to learn a lot of new vocabulary. Big O notation. It will start with defining big theta, etc. That part is not that important. Big O is more than enough. But try to remember the difference between o and theta; it might come in handy. It's a cool concept.

Links to how programmers use Bloom filters.

It can help you with interviews. It can help you when you take courses in other parts of CS, e.g. in AI.

> Programs boil down to transformations applied to data. -->



## Algorithms and Data Structures
The recommended resource is the book series *Algorithms Illuminated* by Tim Roughgarden.
There is also a course by Tim on edX and Coursera. It's a great course and worth taking alongside the books.

<img width="100%" src="/assets/images/books/algo.png" alt=""/>

But we have a lot of prerequisites! Before starting, you need to take a discrete math course, be comfortable writing and understanding proofs, have some programming experience, and be comfortable writing recursive functions. Knowing something about Big O notation and some graph theory is recommended. Basic knowledge of data structures, including stacks and queues, could also help.

All of this is needed because the material you're going to study is *hardcore*. This is serious computer science, and trust me, you're going to love it. Just be patient and take it slow.

The reason for taking this course is not to become a better programmer, though it will certainly help (for example, through data structures)
What makes this course worthwhile is that you'll see so many *beautiful* algorithms. You'll learn about *the greatest hits in computer science*, as Tim calls them. More importantly, you'll learn how to *prove the correctness* of those algorithms. You'll have fireworks in your brain whenever you finally understand *why* an algorithm is correct. You've got to experience this feeling.

The book's coverage of data structures is particularly beautiful; it doesn't focus on implementation details. Tim is very rigorous, but he's *down-to-earth* and will teach you how to use data structures effectively to solve real problems. I still remember how happy I felt when I finally understood that a binary search tree is actually useful. I used to think it was only for LeetCode problems! You'll also learn about heaps (also known as priority queues), and one of my favorite data structures of all time: Bloom filters, which are like hash maps... except sometimes they don't work correctly... well, I won't spoil it for you!


## CS Tools
<!-- ### Mastering Git and GitHub (work in progress) -->
### The Missing Semester Course
Three MIT graduates, Anish, Jon, and Jose, teamed up to create what they consider The Missing Semester of Your CS Education. They teach how to use the terminal effectively, along with SSH, AI agents, version control fundamentals, debugging and profiling, Vim, Docker, CI/CD basics, and much more.
I have no idea how they managed to compress so much knowledge into such short lectures. They did an excellent job.

Many CS students I've seen really hated the command line and found it slow and clunky. I don't blame them, I felt like that before because I simply never saw an actual *workflow*. We need to reduce the friction and help ourselves start loving the terminal.

**If you are a Windows user**, you have some work to do. It is recommended that you install Linux alongside Windows (a setup called *dual boot*) so you can choose which OS to run when you start your computer. Or, at the very least, install WSL. Seriously, you should do this at minimum. Make it the default shell in the terminal so that it opens whenever you start the terminal app. You should also install AutoHotKey (or something similar) and create a shortcut, such as `Ctrl + Shift + Enter`, to open the terminal. One of the best things I did was bind the Caps Lock key to function as Ctrl. It's very convenient.

<!-- ```
^+Enter::
    Run, wt.exe ; windows terminal
``` -->

You probably should also install `zoxide` (I can't count the number of people I know who started to love the command line just by trying zoxide). If you use VS Code, you can open it in the current folder using `code .`.
You'll slowly start to pick new commands, it's totally okay to find it overwhelming at first. But keep at it. It's worth it. 
I

<figure class="book-image">
    <img src="/assets/images/books/hfg.png" alt="Cover of Head First Git">
    <!-- <figcaption>DM</figcaption> -->
</figure>


### Head First Git
I believe mastering *git* is one of the most instantly rewarding skills.

I recommend reading *Head First Git*. I love the Head First series, even though it's full of silly drawings that I don't really care for. The content itself is often superb! *Head First Git* contains some of the best explanations and analogies for Git I've ever seen. The book focuses on Git's data model, branching, conflicts, fixing mistakes, collaborating with others using different branches, and even collaborating within the same branch. It also covers some best practices and has pretty good coverage of GitHub, although GitHub isn't the main focus of the book. After reading the book, I was able to carry out what I like to call "Git surgery": moving commits around and fixing disasters.

The bottom line: if you want to learn how Git works and immediately start working with others and contributing to open source, this is a great option.

<figure class="book-image">
    <img src="/assets/images/books/power.png" alt="Cover of Unix Power Tools">
    <!-- <figcaption>DM</figcaption> -->
</figure>

### Unix Power Tools
We recommend building this simple habit: every day, spend a couple of minutes reading a page or two of this book. It's full of command-line concepts, history, tips, and tricks. You won't get bored.



<!-- - Practical Vim -->

<!-- 
- Mastering Git and GitHub / Head First Git
  - after that you should start using git within a team / understand the more advanced topics
  - I think there was some idea the book didn't explain, the idea of the "inverted merge" ?
  - when you work with a team / maybe not all of them know git / define the workflow / I also recommend defining a step by step guide.
  - you'll should absolutely learn *rebase*, even if you don't use it.
  - It took me a month to finish the book...
  - it's great


- The Missing Semester
  - watch the security lecture, it's a MUST.
- Unix Power Tools
  - read a couple of pages every day
- learn how to use a man page
  - using n and N, u and d
- learn SSH well, how to set up keys
- learn `curl`, seriously, it's pretty cool
- learn grep, sed, awk / Pragmatic Programmer recommends so.
- absolutely learn tmux
- I highly recommend that you manage a server. If you have an old laptop or computer, you can turn it into a server by just installing Ubuntu Server, and you'll be all set. You can set up a Cloudflare tunnel to access it from anywhere. -->


## CS Ethics

> "**Engineering is all about making the world worse so that engineers can find work making it better**" - A. Abderahim, language engineer (half-joking)

You may be thinking, "why does a computer science degree involve taking an ethics class?", and you'd be right to ask that.
Educators often claim that ethics is essential for STEM because it helps students *think more critically* about ethical issues. This is why they like to teach this subject. The experience often depends entirely on the kind of instructor you'll have. If the instructor has deep knowledge and relevant work experience, you can learn from their life experiences. But sometimes such classes are a waste of time; a watered-down philosophy class.
Often, you'll find ethics courses noting that *ethics is not an afterthought, but an essential part of engineering*.
Yet ethics is often *taught as an afterthought*; it's not an essential part of the program. It's often a very unfulfilling experience.
I also question whether teaching a STEM ethics course can actually help engineers become better human beings and do the right thing. Sometimes well-meaning programs simply fail. Here are some good resources about this topic:
- Pathological Altruism, Barbara Oakley: explores how well-intentioned efforts can worsen a situation.
- Why Doesn't Diversity Training Work? The Challenge for Industry and Academia, Anthropology Now 10, issue 2.
 

The FCSE curriculum does not say that studying CS ethics is useless. In fact, there are two things that all learners could gain from such material:
- **Stories**: In algorithms courses, Tim Roughgarden, the instructor, often says he's going to teach you *computer science's greatest hits*. The same idea applies here, except we'll learn this field's dark side. It's harder to understand how we got here without good knowledge of history. We need to study what happened in the past to understand the present.
- **Vocabulary**: There are many terms and concepts that one could learn from such material that are good to know.

**Recommended resources:**
- **Enshittification, Cory Doctorow**. This book is full of case studies and examples of corruption in the tech world. It shows how tech can be used to exploit or harm people for profit. It even suggests a mental framework that can help us understand this kind of corruption works.
- **Knowledge: A Very Short Introduction**: One of the most fulfilling and *useful* parts of philosophy is **epistemology**: What is knowledge, and what does it mean to *know* something?
- **Justice**: This is a very popular Harvard course, taught by professor Michael Sandel. It's far better than most ethics courses out there and at the very least it's fun to watch.

I also recommend watching documentaries that discuss important ethical and social problems:
- **The 13th**, 2016
- **Schooling The World**, 2010
- **The True Cost**, 2015




## Communication Skills

No matter what you end up doing, being good at communicating is extremely important.
The FCSE Curriculum takes the view that meaningful communication and connections with others start with inner work.

<figure class="book-image"><img src="/assets/images/books/leadership.png" alt="Cover of Leadership and Self-Deception: Getting Out of the Box" width="321" height="500"><figcaption></figcaption></figure> 

- <strong>Leadership and Self Deception, Arbinger Institute</strong>: A story of a man facing challenges at his job and with his family. The book explains how we can sometimes deceive ourselves so much that we don't see that we're the problem. The book explains why the focus on "communication skills" and tips and tricks is useless unless we dig deeper and understand the real problems that hinder our lives and work.
- <strong>The Myth of Normal, Gabor Maté</strong>: This book also explains how the toxic society we live in and have normalized has made many of us neglect ourselves and lose our authenticity, making us strangers within ourselves. The book describes ways to heal. This can help us understand ourselves better and become more empathetic toward others.

<!-- <figure class="book-image"><img src="/assets/images/books/myth-of-normal.jpg" alt="Cover of The Myth of Normal: Trauma, Illness, and Healing in a Toxic Culture" width="663" height="1000"><figcaption>Gabor Maté with Daniel Maté</figcaption></figure>  -->

- **Communicate a lot**: It's important to do the inner work, but it's also important not to shy away from it. It may seem you can just focus on technical aspects and that would be enough. But you need to communicate the stuff you know. Keep practicing and get used to talking in front of others.


<!-- - Any effort you put in improving your language is helpful. If you want to learn the American accent I recommend these Youtube [videos by Amy Walker](https://youtube.com/playlist?list=PL60484A55256C1D58&si=n1sbFswIVzu3Ujpn). -->



## Accounting and Personal Finance

We recommend that you learn the basics of accounting. It can help you understand financial discussions and the language of business. With these fundamentals, you'll be able to grasp new concepts faster.

<figure class="book-image">
    <img src="/assets/images/books/accounting.png" alt="Cover of The Accounting Game">
    <figcaption></figcaption>
</figure>

- The book we recommend is **The Accounting Game** by Darrell Mullis and Judith Orloff.
Concepts that you'll learn: assets, liabilities, equity, balance sheets, inventory, earnings, expenses, gross profit, net profit, income statement, cash flow, retained earnings, loans, credit, accounts payable, notes payable, interest, prepaid expenses, accrual method, capitalization, depreciation, liquidation, and more.


- [Accounting for Computer Scientists](https://martin.kleppmann.com/2011/03/07/accounting-for-computer-scientists.html), a blog post by Martin Kleppmann
<!-- - IFRS vs. GAAP -->


<!-- ## Software Development Process

You need to have some terms. You can learn many of them at work, but having some knowledge can be helpful, and it can also help you understand what others are talking about. -->

<!-- ## Artificial Intelligence
This section is a work in progress
<!-- - CS50AI
- Machine Learning Specialization -->

<!-- ## Databases
This section is a work in progress -->
<!-- Recommended resource: SQL Antipatterns -->
<!-- 
## Web Development
This section is a work in progress
Recommended resource: Fullstackopen -->


## Final Notes

If you have any feedback please do contact me at `ghassen@faidi.tech`.

New sections that are a work in progress:
- Web Development
- Databases
- Artificial Intelligence


<!-- ### Project Idea: building a JSON Parser, and using the Visitor Pattern

*(work in progress)* -->

<!-- ## Footer
[^assume]: Scientists too have such assumptions, for instance the idea of causation is taken for granted. -->



<!-- ## IT SKILLS

## OSTEP -->