---
layout: layout.njk
title: FSCE Curriculum
---
# FCSE
## Table of Content

- [FCSE](#fcse)
  - [Table of Content](#table-of-content)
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
    - [Some Tips](#some-tips)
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


I don't recommend thinking of this as a strict roadmap. Instead, think of it as a curated list of resources and tips from someone who loves computer science and wants to share what actually worked for them. I tried my best to explain how I felt *while* learning and the moments things started to click. I think this is what most curriculums like [OSSU](https://cs.ossu.dev/#curriculum) or [Teach Yourself Computer Science](https://teachyourselfcs.com/) miss: The human element.

🚧 NB: Currently in Beta. Some sections are incomplete. Your feedback is welcome!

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

This is a very opinioned CS curriculum.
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
Some people say that nowadays, with AI tools, all you need is English. But as one CS professor once put it: "*I wish you could read!*". 
<!-- First, if you can read and write, be grateful. Maybe you've never seen the eyes of a person who is illiterate.  yourself is a gift. -->

Reading and writing (and thinking) *well* is not easy. These skills must be developed.

While I firmly believe that reading books is not the only path for knowledge, I strongly recommend that learners should develop the skill of reading. It can be challenging when we're not used to it, simply the act of reading itself can be difficult, it requires persistence and some time until our eyes get used to it. But once that happens we'll often start to enjoy the process.

Andy Hunt and Dave Thomas, in The Pragmatic Programmer, recommend reading at least one technical book every month. This won't be easy in the start of your journey, but at some point after you've learned the fundamentals of computer science and built a strong arsenal of terms and concepts, it gets easier.

[Remzi Arpaci-Dusseau](https://pages.cs.wisc.edu/~remzi/), The co-author of OSTEP, in his so-called *words of wisdom*, highly recommended that students should get into the habit of *reflecting* on their learning and experiences. We often talk about the importance of having experiences, but "experience is not the same as wisdom", to have wisdom you need *both* experience and reflection.
And it's so easy to forget about reflection in this rapid world we live in, sometimes it feels we've never been this distant from ourselves. Heck, sometimes we even forget to enjoy the small wins and achievements and just keep focusing on the next book or course. Don't do that.

We have two recommendations:
- **Create a personal blog** where you share what you're learning and your insights. Write about the books you're reading and your experiences, try to make connections to other works and find nuance.
- The Pragmatic Programmer book recommends **keeping an Engineering Daybook**. This inspired by log books electric and mechanical engineers often keep. It's a physical notebook where you record stuff related to your work. A place where you sketch ideas or plans, you can use it to take notes in meetings, to note down variable data when debugging, issues you found in codebase, lessons you learned, doodling, and pretty much anything.

<!-- #todo: picture of my notebooks -->



<!-- - (?) The Elements of Style. It's not clear whether this books should be recommended or not. -->

<!-- > we recommmend reading a technical book every month. -->

## Learning and Metacognition

<figure class="book-image"><img src="/assets/images/books/mind-for-numbers.png" alt="Cover A Mind for Numbers" width="321"><figcaption></figcaption></figure>

Learning well iteslf is a skill woth investing your time on. Think of it this way, imagine you could improve your learning rate by just 10%, imagine the impact of that in a lifetime!
Our recommended resource is [Learning How to Learn](https://www.coursera.org/learn/learning-how-to-learn).
Understanding how we learn gives you EMPATHY for yourself and your learning challenges. What I mean is that state where I can see my struggles from above, then ask good questions about why I struggle at something and how to solve it, all while having mercy on myself and struggles. That's the power of metacognition.
The course is based on the book *A Mind For Numbers*, so you can read it instead.


## Critical Thinking and Reasoning

<figure class="book-image"><img src="/assets/images/books/50-great-myths.png" alt="Cover of 50 Great Myths of Popular Psychology" width="321"><figcaption></figcaption></figure>


- **[50 Great Myths of Popular Psychology](https://www.amazon.co.uk/dp/1405131128?lv=shuf&channelId=415&plpRedirect=mhFallback)**: Using common myths in pop psychology, the book teaches critical thinking and how to evaluate claims. This is one of my favorite books.


- **[Critical Thinking](https://www.coursera.org/specializations/critical-thinking)**, by Barbara Oakley et al: This course covers essential topics like logical fallacies, deductive reasoning, and cognitive biases. It explores how our brains can trick us and provides tools to recognize when we’re falling into those traps. Full of interesting insights.

<!-- - **Speak Freely, Think Critically**, By Barbara Oakley, via Coursera -->

- [**Understanding Medical Research**](https://www.coursera.org/learn/medical-research): The course will teach you how to read a medical paper and how to know if it's a good one.


## Programming
### Systematic Program Design
Most courses teach a programming language, but there so few like this one.
This course is an attempt to teach student how to think and solve problems like experienced programmers, people like *Peter Norvig*. You might have heard about Peter, he's great programmer and his solutions tend to be so beautiful and elegant. And he has a very interesting approach to solving problems. This course, based on the amazing book How to Design Programs, teaches you subtle programming skills in a way that's extremely direct and explicit. The idea is brilliant: using *Design Recipes*, a step by step solution to solve a problem, inspired from how great programmers solve problems. If you've taken courses on pedgaogy and learning you'll immediately notice that this course is doing something really amazing and different.

But allow me go off a tengent a little bit: when we tell a beginner "you should think like a programmer" or "focus on problem solving and critical thinking and not the syntax", we're not helping them! It sounds like a good advice but it's not useful! I still remember how it feels to hear such advice and it's very frsustrating.

I didn't realize how important it was immediately. I used to hear that "you should learn functional programming because it will change the way you think about programming" and so on, but I never found someone explains how that works. If you feel the same, then I hope that after taking this course you'll have some realizations. Yeah, functional programming - and especially this course - might rewire your brain forever!

Studying FP also helps students internalize very fundamental concepts like what *evaluation* is about and what are *values* and *expressions*.

Functional programming also teaches you how to see everything as function. Combined with the previous point about evaluation, it completely changed my perspective about many things.


Here's an example: when I was learning about promises in JavaScript - a very challenging concept. I would see some code like this:
```
let p = fetch(URL).then(f1).then(f2);
```
It didn't click; most tutorials didn't explain what was going on. and I didn't even blame myself for not understanding, I felt, man those tutorials are doing something wrong! they don't explain how things evaluate!

what I was seeing is the following:

```
let p = dot(dot(fetch(URL), then(f1)), then(f2))
```

I kept asking myself: what does fetch(URL) evaluate to? And what happens when I call then(f1) on whatever that evaluates to, and so on? After some time and thanks to some good resources, it clicked. And once I understood how things evaluate, everything made sense, it became really simple: I was even capable of writing [my own version](https://gist.github.com/elfaidi-ghassen/afcbe60ca9039d74be93d568c01bc19e) of `Promise.all` function, which is considered a quite advanced promise challenge.

A year after taking SPD, I noticed that it even changed the way I see math. For example when I studied Linear Programming problems in mathematical optimization, when I'm faced with a homework problem or in exam, I found myself spending some time trying to understand the shape of data (a key idea in SPD)

Here a very simple example, let's say we have a graph G=(V, E) I start to think, what does V and E evaluate to? I see it as `G=({1, 2, 3, 4}, {{1, 2}, {2, 3}})`. When someone introduces some new symbol I immediately try to reason about its *shape* - its data representation.

And then writing the following seems obvious:

`for all e in V, for all i, j in E, ...`

Understanding the shape of data actually helps in problem solving.

I also believe my math skills in general improved a bit thanks to that course. I remember I was stuck in a problem in a probability exam, it was hard, then I started making examples (another key concept in SPD), imagining the "data", the shape of input, and suddenly it clicked - at that moment SPD immediately crossed my mind and I felt so happy.

Finally, at the very least, I think studying that course will help you get the most out of the Dan Grossman's *Programming Languages* course, which is by far the one of the best and most useful course I have ever taken.

Gregor Kiczales isn't that kind of professor who says "this course will change how you think forever", it seems he is way too nice! he's not a marketing guy. But you should trust the teacher! learning is a relationship, you're not "self-taught", if you can't trust the teacher and material, it's harder to learn well.

I still remember when I was taking this course in the summer of first year at university, I would see some of my friends and classmates studying React and talking about fancy new technologies. Honestly it was painful and sometimes I'd feel I'm wasting my time. I think I could have learned even more, or at the very least, had more fun while learning, if I trusted the material more.

### Programming Languages: Part A, B and C
> "but if you have big ideas, you have to use big words to express them, haven't you?" - Anne of Green Gables

This course will take the foundation and intuitions you built in Systematic Program Design and offer you a mesmerizing experience through the realm of programming languages. This is probably the most useful programming course out there. Dan Grossman is such a great teacher, his love for programming and programming languages is contagious!

The course uses three languages ML, Racket and Ruby to teach so many important ideas and concepts in programming languages. By the end of the course you'd start to see programming languages very differently.

The course starts off with some really important definition like what's an expression, a value.

> A value is an expression that evaluates to itself

That is one of my favorite definitions in computer science, it's so beautiful and elegant.

Also, the first time I hear the term *binding* was in this course, and I didn't get it at first. For example a statement like `x = 10`. I'm used to hear terms like assignment or "we assign the value 10 to x", but professor Dan used the term binding or "to bind x to the value 10" or "x is bound to 10".

Basically a binding is a mapping (which is also a very useful term in CS and Math, think of a hash map or dictionary, you map keys to values), i.e. "to map x the value 10", this is important because we can bind names to value, it's a more general concept than assignment.

For example, when you define a function, you're also creating a binding. Same when you import a function in python for instance, `from math import sqrt`. That statement creates a binding, i.e. it maps the name sqrt to the function (object).

This will become even clearer when the concept of environment is explained. (It's often called "context" instead in the JavaScript world)

One of benefits of the course is that it helps you build a powerful vocabulary of terms and concepts to discuss programming languages and programming problems with high precision, I felt like I'm a more mature programmer after the course. For instance I wrote this [question](https://stackoverflow.com/questions/79537353/how-does-the-left-hand-side-lhs-of-an-assignment-evaluate-in-c) on StackOverflow trying to discuss a problem I found when trying to understand how pointers evaluate in C (I used to think C is a normal language :D), I didn't use to be able to articulate my thoughts about programs like that before!


> The purpose of software is to take simple language constructs and combine them with human ingenuity to create complex systems. - Dan Grossman

A final note, unlike what the course suggest, I actually recommend studying OOP in some statically typed language like Java or C# first, I think it would improve you learning experience.

## Teaching
### Uncommon Sense Teaching

> "Learning isn't always fun"

> "The art of teaching is making learning seem worth the effort, even when it's difficult."


I really believe improving one's teaching skill is a great idea because we're all teachers in a way or another, be it at work explaining something to a colleagues or at home understanding why your children are stuggling at something.

In Uncommon Sense Teaching, an engineer, a neuroscientist and a teacher teamed up to create one of the coolest learning experiences I've ever had the pleasure to see.


### JavaScript: The Hard Parts
This course is only available on Masters.dev (previously, FrontendMasters).
You may wonder why is a JavaScript course is here. Simply put, Will Sentance, the instructor, is such a talented teacher. So much that I think watching him explain programming concepts iteslf is a learning experience.
The course also explains JavaScript well, including asyncronous programming, closures, and so on. If you've taken Progaramming Languages, you'll notice how he's actually explaining deep concepts like evaluation in a way that's accessible to everyone.

## Design Patterns
Pre-requiste: Basic UML knowledge. I *highly* recommend reading the first couple of chapters of UML Distilled, by Martin Fowler.

Design patterns are considered a somewhat advanced topic because they require experience building large programs and having to modify them over time.

I have built a couple of medium-sized programs before with a couple of thousands of lines of code, but I only fully grasped what it means for software to be easy or hard to maintain and update on my first internship. The first thing I noticed was that there were too many files, so using VS Code's sidebar to search for files was useless; which also gave me an aha moment on why good file names are important. And then I started to build the intuition: if a change in spec makes me change 30 parts of the code over 20 files, then probably something is wrong about that code area, and probably a refactoring is needed. Again, what I'm saying is that real friction trying to work with a large codebase written by someone else is very important experience.

So, it is very recommended that you build some large projects before starting out. It has to be big enough that you don't get it right from the start and you would need to make tons of *changes*.

Before studying *design patterns*, I highly recommend reading the following sections of ***The Pragmatic Programmer***, second edition, chapter 2, topics 8, 9, 10 and 11. They beautifully explain how everything we do is all about change.

<!-- <aside class="sidenote">
  <span class="sidenote-label">Reading note</span>
  Second edition, chapter 2: topics 8–11.
</aside> -->

Finally, the recommended resource for learning design patterns is ***Head First Design Patterns***. It's the best book to get into design patterns.

It's important to deeply understand why and how each pattern can help make your software *easier to change*. That's why patterns matter.

If you've taken Dan's Programming Languages course, you already have a very good understanding of this idea: FP vs OOP and how each paradigm can help make software easier and harder to maintain.


## Computer Architecture
### The Elements of Computing Systems
The recommend resource for studying Computer Architecture is the book *The Elements of Computing Systems*. There is also a course Nand to Tetris based on the book.
The first part of the book and all the learning material are freely available on the [course website](https://www.nand2tetris.org/course).

The course teaches the main concepts in computer architecture. It is not comprehensive by any means but that's not the goal. The seeks to help students see the big picture and understand how computers work by having a taste of each abstraction layer. If you don't know what an *abstraction layer* means, worry not! This is the first topic the course covers.
**Abstraction** is one of the most  foundational concepts in computer science and once you get it, you'll suddenly start seeing things very differently. The course also teaches what we like to call "API thinking", that is, thinking in terms of the provided operations and what they do, and not how they work. Building each layer of abstraction on your own will help you internalize these concepts, and when you take other courses, you'll start to see abstractions everywhere. 

At some point in your journey you'll probably notice that you're feeling more comfortable dealing with new abstractions, you're not irritated anymore that you don't understand how something works, because at that point you've build many abstraction layers on your own, and used them, it's no magic anymore.

<!-- leaky abstractions ? -->
<img src="/assets/images/courses/nand.png" alt="" width="100%"/>

I suggest that you document your journey, either in your blog or in your engineering daybook. We also recommend counting the total number of transistors needed to build your CPU. You can use the fact that a nand gate requires 4 transistors. For example, the final CPU I built had 15912 transistors! I found this experience quite fulfilling. It's really satisfying and you'll feel you can build anything!


### Powers of 2

We recommend that you memorize power of two at least up to 2¹⁰, here are some memory tricks:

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
This recommendation is based on observation that many great software engineers memorize these powers. And it is considered common wisdom in many computer architecture and system design to learn how to do these calculations. It is especially helpful when doing back-of-the-envelope calculations. We believe that being able to do good estimations and having a sense of the magnitude of things is part of being a great engineer.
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

I found that studying OS gave me a new lens to look through when it comes to thinking about other concepts. For example, you will start to see clearly that a compiler is just a program (i.e. a file in the filesystem that contains instructions) that you can run using the APIs provided by the OS. So the program becomes a process (a running program), and that running program will simply read the source code file, do some transformations to it, then write it back to another file. It takes time to build this understanding but at some point it becomes automatic. Whenever you see a new piece of software or idea, you start using the concepts you learned in Operating Systems to reason about it.

OSTEP is a great book. It is very lighthearted and made me laugh out loud so many times. It has succeeded in turning a topic that is often considered boring into a very fun experience.

The book is divided into three parts.


### Virtualization
You will learn about two really important concepts: the process and memory abstractions.

After completing this part, **I HIGHLY recommend building a shell** (e.g. in Python). Building a shell is a very rewarding experience. You will start to see processes differently!

### Concurrency

> It is a wonderful and hard problem, and should make your mind hurt (a bit). If it doesn’t, then you don’t understand! Keep working until your head hurts; you then know you’re headed in the right direction. At that point, take a break; we don’t want your head hurting too much. - OSTEP

<!-- I took a more advanced OS class in college and it focused a lot on concurrency and sadly I didn't understand much from it. I really needed to pass that class, so I decided to focus on reading the concurrency chapter. It was challenging but really fun to read. I remember spending an entire week reading it like crazy. Each time someone knocked on the door and asked me what I was doing - "I'm studying OSTEP!" I remember even skipping class a couple of times. I would tell my roommate "You go understand what's going on there, I'll keep reading OSTEP", then we would meet and try to understand this puzzle. It was really fun, and OSTEP is actually very accessible and down to earth. -->

I absolutely think you should read this chapter. It contains some very important concepts and terms (e.g. thread-safe, atomic operations, etc) that you should know. The book starts with a great example (incrementing a global counter) that has a special place in my heart. It connetcs beautifully with what you learned in computer architecture. That example made everything fit together and made me realize what a wicked problem we are dealing with.

### Persistence
It is all about I/O: how we store data persistently (e.g. in HDD) and the software part in OS that handles all that. It also explains the file system API, which I found pretty neat.

I especially loved the first sections on how I/O devices actually work. I really liked the mental model, that is, seeing how devices like hard disks or a mouse actually contain registers, and how the CPU will read and write to those registers to issue operations. (Similar to how keyboard and screen work in Nand2Tetris).

Overall, OSTEP does an amazing job at building intuitions and making intimidating OS concepts feel really straightforward. You see it everywhere in the book, and I think that is what good teaching is about.



## Computer Networking

Computer networking is one of the most rewarding topics to study in computer science. You get the benefits instantly! You suddenly start to understand those networking terms you hear everywhere. It is almost hard for me now to remember life before I knew those terms and concepts.

I highly recommend *Computer Networking: A Top-Down Approach*. It is one of the best learning experiences I have had in computer science. The book is accompanied by a lot of extra content. The Wireshark labs in particular are a must. I highly recommend that you print the labs and annotate them. It is much more fun! (I actually think a printer is a great investment for learners!)

<figure class="book-image"><img src="/assets/images/books/networks.png" alt="" width="400" height=""><figcaption></figcaption></figure>

I think the first two chapters alone are more than enough to have a very good understanding of networks. In fact, by chapter 2, if you do the projects, you will have built an HTTP server, SMTP server, UDP ping, and a proxy server from scratch using socket programming. This book has a special place in my heart. When I was reading it I realized I love computer science.

Here are some things you will learn:

*   When you type google.com and press enter, you will know exactly what happens behind the scenes.
*   You will understand those terms you keep hearing everywhere: Router, MAC, IP, DNS, etc.
*   You will deeply understand what a server is. You will even implement your own servers and understand what it means for an application to be on the internet.
*   You will understand what the internet is and how it works.
*   You will learn about protocols and realize they are just a bunch of standardized text files (called RFCs), and that people implement them (e.g. a browser implements the HTTP protocol).
*   It is very useful to have some idea about how wireless networks work because they are everywhere! Especially WiFi. The book covers it well.

### Some Tips

When you read the DNS section in chapter 2, buy a domain name from a registrar (e.g. Namecheap). It is around $10 per year, but what you learn will stick with you forever! If you are a student try getting a domain in Github Education Pack for free.

You can for instance host a static website on Github Pages or Cloudflare Pages (for free!). They will give you something like `yourusername.github.io`. You can easily change it to the domain you bought. You can think of it as pointing your domain to that default domain github gave you.

Remember, if you buy a domain like `yourname.com`, you can add as many prefixes as you want. You can create sub domains like `blog.yourname.com` or basically `ANYTHING.yourname.com`, and even an email address like `pm@yourname.com`.

Also, at some point later it might be worth getting a VPS (basically a server you can SSH into) where you can practice even more. [Landchad](https://landchad.net/) is a nice little resource that explains how to do it and the basics of managing a VPS and hosting whatever you want.

<!-- ## Teaching -->
<!-- We th -->
<!-- (work in progress) -->
<!-- - How to Lie with Statiscifs -->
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

Why the heck do I need this math for? In our curriculum, it's for *Algorithms.*
We do believe that studying algorithms well can be a very beautiful and rewarding experience, and studying well requires some math skill.
Calculus is a beautiful subject (though some people's experience with is a bit unpleasant), Linear Algebra is awesome and can be a bit helpful when studying machine learning and computer graphics. Probablity and Statics are great topics too. But if you only have to choose on subset of math that has the greatest ROI is **Discrete Mathematics**.
<figure class="book-image">
    <img src="/assets/images/books/discrete.png" alt="Cover of DM">
    <!-- <figcaption>DM</figcaption> -->
</figure>

When you study discrete math well, and then you study algorithms from a good source, it will feel so good. So good it can make you fall in love with computer science.
Again, one of the main ideas in our curriculum is that good learning does not equate fun learning. Studying math (and algorthims for the matter) isn't necessarily always fun at every moment, but we believe it's worthwhile.
The recommended resource is [Discrete Mathematics with Applications, 5th Edition by Susanna S. Epp](https://www.amazon.com/Discrete-Mathematics-Applications-Susanna-Epp/dp/1337694193). It is a very gentle introduction to discrete mathematics and has pretty much you'll need to prepare for an algorithms course. Even if you have no idea what ∀ or ∃ that's totally fine, the book will explain everything you need. In fact, in case your relationship with math hasn't been going well, this book might just change that.


The first chapter, named *Speaking Mathematically*, is extremely important especially if English isn't you native language and you haven't studied math in English in high school. The chapter will teach you how to speak the language of math, I highly recommend doing all the exercices and trying to speak out loud and talk about math expressions.
One of the goals of our curriculum is to teach attention to nuance in language. You should pay attention to how specific terms and language is used. You need to be able to read mathematical expressions on your own. This also helps you communicate with others.
After that chapters 2 to 5 will teach you *mathematical logic* and *proof writing*. Being able to write proofs can be empowering. It's of great importance to be able to write direct proofs, proof by contradiction and contraposition, and proofs by induction (both regular and strong induction). When it comes to proofs, **you should drill to skill**. After understanding how they work you should write tons of proofs on your own and do the problem sets until it's natural to you.
In the start we recommend that you pay attention to the definitions and commit them to memory, for example when the book what a mathematical *statement* means you should commit it to memory and seek to understand how the following concepts build on top of it.

That feeling when you're finally able to write proofs on your own is empowering. We definitely recommend spending good time on this, it is really one of the best experiences in CS. It's like when you start a new sport and you see yourself getting better at it day after day. If you don't run we recommend that you start running and observe how you can improve. It's a feeling we don't appreciate enough.

At the end of this part you'll have an arsenal of mathy terms, you'll know what *vacuous truth, lemmas, corollaries, theorems, propsitions, statements, deduction, abduction, axioms, modus ponens, modus tollens, inference, arguments, soundness, validity*, and much more.
There is a lot of wisdom pieces thrown here and there in the book, including that even in math, we actually have a set of axioms that we just assume true without proofs. This is related to very fun epistemological discussion. But it's important to realize that after the first five chapters, you have unlocked *a new way of seeking knowledge: deductive reasoning*. **This is the heart of mathematics**.

After the next area of interest are chapter 6 and 9. Working knowledge of set theory is pretty useful, and it's a pre-requiste to studying the 9th chapter: discrete probablity anc counting. This will be especially important later for the analysis of randomized algorithms. Study it now well for a very rewarding experience when you finally understand the runtime analysis of QuickSort algorithm. We recommend completing all the chapters of the book.

#todo diagram showing the chapter dependencies
#solutions link

It's may be worth noting that what you study won't just help you with algorithms, don't worry, you'll use it in other places! For example if you take CS50 AI, you'll build an AI to solve the Knights and Knaves puzzle you'll see in the book. You can even use this knowledge about deductive inference to build an AI for playing Minesweeper!

### FAQ
- what about calculus? isn't it important?
  - I like to believe that calculus is added to CS curriculums to toughen students a little bit. It's actually a beautiful area of mathematics. I cried twice because of calculus, once when I after my first calculus midterm, and once when I finally understood the concept of distance when studying metric spaces in calcluls 3 and suddenly the idea of mathematical abstraction clicked. It can probably help students reach the so-called "mathematical maturity". Even if you plan to study it for some reason, I highly recommend that you study proofs first, it will make the exerience more valuable. You'd learn how to take complicated integrals, chain rule, and some cool tricks where you change the coordinate system to make problems easier. Good stuff, but in our curriculum it's not a priority for studying computer science. If you know the fundamentals, like what the taking derivative actually means, that's good enough to get started. 
- Ok, but what about *machine learning*? Of course I need lots of *linear algebra* right?
  - You can get really good at building practical AI and machine learning systems without lots of math knowledge. In fact many resources will teach just-enough linear algebra and calculus to understand how machine learning algorithms work. We recommend using such resources. If you fall in love with the field and you figure you want to dig deeper, then you might want to grab that linear algebra textbook.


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
The recommended resources is the book series: *Algorithms Illuminated* by Tim Roughgarden.
There is also a course by Tim on EdX and Coursera. It's a great course and it's worth taking alongside the books.

<img width="100%" src="/assets/images/books/algo.png" alt=""/>

But we have a lot prerequistes! Before starting you need to take a discrete math course, you should be comfortable writing and understanding proofs, you should have some programming experience and comfortable writing recursive functions. Knowing something about Big Oh notation and some knowledge about graphs is recommended. And basic knowledge in data structures, including stacks and queues, could helps.

All that is needed because this stuff you're going to study is *hardcore*. This is some serious computer science stuff, and trust you're gonna love it, just be patient and take it slow.

The reason for taking this course is not to become a better programmer, though it will certainly help (for example, through data structures)
But what makes this course worthwhile is that you'll see so many *beautiful* algorithms. You'll learn about *the greatest hits in computer science*, as Tim calls them. And more importantly, you'll learn how to *prove the correctness* of those algorithms. You'll have fireworks in your brain whenver you finally get *why* an algorithm is correct. You've got to experience this feeling.

The books coverage of data structure is particularly beautiful, it doesn't focus on implementation details. Tim is very rigorous but he's *down-to-earth*, he'll teach you how to use data structures really well to solve real problems. I still remember how happy I felt when I finally understood that Binary Search Tree is actually useful, I used to think it's just for leetcode problems!. You'll also learn about heaps (also know as, PriorityQueue), and one of my favorite data sturctures of all time: bloom filters, which are like hashmaps... except sometimes they don't work correctly... well I won't spoil it for you!


## CS Tools
<!-- ### Mastering Git and Github (work in progress) -->
### The Missing Semester Course
Three MIT graduates: Anish, Jon, and Jose, teamed up to create what they consider The Missing Semester of Your CS Education. They teach how to use the terminal really well, SSH, using AI agents, version control fundamentals, debugging and profiling, Vim, docker and CI/CD basics and much more.
I have no idea how they managed to compress so much knowledge in such short lecures. But they did so well.

Many CS students I've seen really hated the command line and found it slow and clunky. I don't blame them, I felt like that before because I simply never saw an actual *workflow*. We need to reduce the friction and help ourselves start loving the terminal.

**If you are a Windows user**, you have some work to do, it's recommend that you install linux alongside Windows (it's called *dual boot*), you'd be able to choose which OS to run when you start your computer. Or at the very least, install WSL. (like seriously, you must do that at the very least). Make it the default shell in the terminal so that when you open the terminal app it's there. You should also install AutoHotKey (or something similar) and create a shortcut e.g. `Ctrl + Shift + Enter` to open the terminal. One of the best things I did is to bind the Caps Lock key to work as Ctrl. it's very convenient.

<!-- ```
^+Enter::
    Run, wt.exe ; windows terminal
``` -->

You probably should also install `zoxide` (I can't count the number of people I know who started to love the command line just by trying zoxide). If you use VS code, be aware that you can open vscode in the current folder using `code .`
You'll slowly start to pick new commands, it's totally okay to find it overwhelming at first. But keep at it. It's worth it. 
I

<figure class="book-image">
    <img src="/assets/images/books/hfg.png" alt="Cover of Head First Git">
    <!-- <figcaption>DM</figcaption> -->
</figure>


### Head First Git
I believe mastering *git* is one of the most instantly rewarding skills.

I recommend reading *Head First Git*. I love the Head First series, even though it's full of silly drawings that I don't really care for. The content itself is often superb! Head First Git contains some of the best explanations and analogies for Git I've ever seen. The book focuses on git's data model, branching, conflicts and fixing mistakes, collaborating with others using different branches, and even how to collaborate within the same branch, It also covers some of best practices and also has a pretty good coverage Github - although it's not the main focus of the book. After reading the book I was able to carry out what I like call "git surgery", moving commits around and fixing disasters.

The Bottom Line: If you want to learn how git works and immediately start to work with others and contribute to open source, this is a great option.

<figure class="book-image">
    <img src="/assets/images/books/power.png" alt="Cover of Unix Power Tools">
    <!-- <figcaption>DM</figcaption> -->
</figure>

### Unix Power Tools
We recommend that you build this simple habit, every day spend a couple of minutes read a page or two of this book. It's full of command line concepts, history, tips and tricks. You won't get bored.



<!-- - Practical Vim -->

<!-- 
- Mastering Git and Github / Head First Git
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
- learn SSH well, how to set up kesy
- learn `curl`, seriously, it's pretty cool
- learn grep, sed, awk / Pragmatic Programmer recommends so.
- absolutely learn tmux
- I highly recommend that you manage a server.... if you have an old laptop or computer, you can turn it into a server, just install Ububto Server and you'll all set. You can set up a cloudflare tunnel to access it from anywhere. -->


## CS Ethics

> "**Engineering is all about making the world worse so that engineers can find work making it better**" - A. Abderahim, language engineer (half-joking)

You may be thinking, "why does a computer science degree involves taking an ethic classe?", and you'd be right to ask that.
Educators often claim that ethics is essential for STEM, because it helps students *think more critically* about ethical issues. This is why they like to teach this stuff. The experience often fully depends on the kind of instructor you'll have. If the instructor has deep knowledge and a work experience you can learn from their life experiences. But sometimes such classes a waste of time. Just a watered-down philosophy class.
Often, you'll find ethics courses noting that *ethics is not an afterthought, but an essential part of engineering*.
Yet ethics is often *taught in afterthough*, it's not an essential part of the program. It's often a very unfulfilling experience.
I also question whether teaching a STEM ethics course can actually help engineers become better human beings and do the right thing. Sometimes well-meaning programs simply fail. Here are some good resources about this topic:
- Pathological Altruism, Barbara Oakley: explores how well intentioned efforts than worsen the situation.
- Why Doesn't Diversity Training Work? The Challenge for Industry and Academia, Anthropology Now 10, issue 2.
 

The FSCE curriculum does not say that studying CS ethics is useless. In fact there are two things that we all learners could gain from such material:
- **Stories**: In Algorithms courses, Tim Roughgarden, the instructor, often says he's going to teach your *computer science's greatest hits*. Same idea here, except we'll learn this field's dark side. And it's harder to understand how we got here without a good knowledge on history. We need to study what happened in the past to understand the present.
- **Vocabulary**: There are many terms and concepts that one could learn from such material that are good to know.

**Recommended resources:**
- **Enshittification, Cory Doctorow**. This book is full of case studies and examples of corruption in the tech world. It shows how tech can be used to exploit or harm people for profit. It even suggests a mental framework that can help us understand this kind of corruption works.
- **Knowledge: A Very Short Introduction**: On of the most fulfilling and *useful* parts of philosophy is **epistemology**: What is knowledge, and what does it mean to *know* something?
- **Justice**: This is a very popular Harvard course, taught by professor Michael Sandel. It's far better than most ethics courses out there and at the very least it's fun to watch.

I also recommend watching documentaries that discuss important ethical and social problems:
- **The 13th**, 2016
- **Schooling The World**, 2010
- **The True Cost**, 2015




## Communication Skills

No matter what you'll end up doing, being good at communicating is of extreme importance.
The FCSE Curriculum takes the view is that meaninful communication and connections with others starts with inner work.

<figure class="book-image"><img src="/assets/images/books/leadership.png" alt="Cover of Leadership and Self-Deception: Getting Out of the Box" width="321" height="500"><figcaption></figcaption></figure> 

- <strong>Leadership and Self Deception, Arbinger Institute</strong>: A story of a man facing challenges on his job and family. The book explains how we can sometimes deceive ourselves so much that we don't see that we're the problem. The book explains how the focus on "communication skills" and those tips and tricks are useless, unless we dig deeper and understand the real problems that hinders our lives and work.
- <strong>The Myth of Normal, Gabor Maté</strong>: This book also explains how the toxic society society we live in and which we all normalized has made many of us neglect ourselves and lose our authenticity. Making us strangers within ourselves. The book the ways for healing. This can help us understand ourselves better and help us become more empathetic towards others.

<!-- <figure class="book-image"><img src="/assets/images/books/myth-of-normal.jpg" alt="Cover of The Myth of Normal: Trauma, Illness, and Healing in a Toxic Culture" width="663" height="1000"><figcaption>Gabor Maté with Daniel Maté</figcaption></figure>  -->

- **Communicate a lot**: It's important to do the inner work, but it's also important not to shy away from it. It may seem you can just focus on technical aspects and that would be enough. But you need to communicate the stuff you know. Keep practicing and get used to talking in front of others.


<!-- - Any effort you put in improving your language is helpful. If you want to learn the American accent I recommend these Youtube [videos by Amy Walker](https://youtube.com/playlist?list=PL60484A55256C1D58&si=n1sbFswIVzu3Ujpn). -->



## Accounting and Personal Finance

We recommend that you learn the basics of accounting. It's can help you understand financial discussions and the language of business. With these fundamentals you'll be able to grasp newer concepts faster.

<figure class="book-image">
    <img src="/assets/images/books/accounting.png" alt="Cover of The Accounting Game">
    <figcaption></figcaption>
</figure>

- The books we recommend is **The Accounting Game**, Darrell Mullis and Judith Orloff.
Concepts that you'll learn: assets, liabilities, equity, balance sheets, inventory, earnings, expenses, gross profit, net profit, income statement, cash flow, retained earnings, loans, credit, accounts payable, notes payable, interest, prepaid expenses, accrual method, capitalization, depreciation, liquidation, and more.


- [Accounting for Computer Scientists](https://martin.kleppmann.com/2011/03/07/accounting-for-computer-scientists.html) blog post, by Martin Kleppmann
<!-- - IFRS vs. GAAP -->


<!-- ## Software Development Process

You need to have some terms. You can learn many of them at work, but having some knowledge can be helpful, and it can also help you understand what others are talking about. -->

<!-- ## Artifical Intelligence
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
- Artifical Intelligence


<!-- ### Project Idea: building a JSON Parser, and using the Visitor Pattern

*(work in progress)* -->

<!-- ## Footer
[^assume]: Scientists too have such assumptions, for instance the idea of causation is taken for granted. -->



<!-- ## IT SKILLS

## OSTEP -->