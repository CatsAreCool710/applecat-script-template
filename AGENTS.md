# Notes for coding agents

Read [the guide](https://github.com/CatsAreCool710/applecat.core/blob/dev/docs/scripting.md) before you write a script, and [Writing a game](https://github.com/CatsAreCool710/applecat.core/blob/dev/docs/games.md) before a game, a vote or a count in a channel.

- See what the libraries `common_functions` and `game_functions` have before you write it again.
- `/script check NAME` and `/script test NAME` in AppleCat find most mistakes. Ask the user to run them if you can't.
- Have a game play itself many times before you say that it ends, or that it is fair.
- Write a failing test, or find a way to see the mistake, before you fix it.
- Try what people do and nobody expects: wrong words, two things at once, a lost connection, unloading.
- A `catch` around everything hides mistakes. Catch what you expect, and see that the good case works too.
- Never say that something was tried when it wasn't. Say what a person still has to try, such as how it sounds with a screen reader.
- Settings, variables, commands and choices keep their names once others have them.
- It says nothing to others unless the user asks, and never shows a key or password.
- Commit and push only when you are asked to.
