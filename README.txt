DAILY LEETCODE PROBLEM SENDER - STUDENT PROJECT

FILES
1. index.html      - website structure
2. style.css       - website design and colours
3. script.js       - displays a daily sample problem and validates form
4. daily_sender.c  - C language program that creates an email preview

RUN THE WEBSITE
1. Extract the ZIP folder.
2. Open the folder.
3. Double-click index.html, or open it with Chrome.
4. Enter a student name and email, then click Send Daily Problem.
5. The page shows a DEMO confirmation. It does not send an actual email.

RUN THE C PROGRAM
Windows (GCC/MinGW):
  gcc daily_sender.c -o daily_sender.exe
  daily_sender.exe

Linux / macOS:
  gcc daily_sender.c -o daily_sender
  ./daily_sender

IMPORTANT PROJECT NOTE
The website demo and C console program demonstrate the project idea.
A real automatic email sender needs a server-side email service/API and secure credentials.
Never place an email password or API key inside HTML or JavaScript.
