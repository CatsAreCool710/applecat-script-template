# My scripts for AppleCat

Scripts for [AppleCat](https://github.com/CatsAreCool710/applecat.windows), an accessible IRC client. Write here what yours do.

## Starting

1. Choose **Use this template** on GitHub, then **Create a new repository**. This makes a copy of your own.
2. Rename the folder `scripts/myscript` and the script in it, both to the same name. That is the name of the script, and has only small letters and digits, at most 64 of them. Begin with a letter: with a digit first, its variables would have an x before it, such as `$x2cats.greeted`. It can't be `data`, or a name that Windows keeps for itself: `con`, `prn`, `aux`, `nul`, or `com` or `lpt` with a digit. Change the first lines of the script: what it does, its version, your name, its license and its category (`@group`).
3. Change its `README.md` and `CHANGELOG.md` too. Every script that others get needs both.
4. Change this page to say what your scripts do.

## Writing one

[AppleCat's guide](https://github.com/CatsAreCool710/applecat.core/blob/dev/docs/scripting.md) has everything that a script can do. `/script new NAME` in AppleCat begins one, `/script edit NAME` opens it in the editor, `/script reload NAME` loads it again after a change, and `/script test NAME` tries it out in a pretend channel. For a game in a channel, read [Writing a game](https://github.com/CatsAreCool710/applecat.core/blob/dev/docs/games.md) first.

To try the one from here, copy `myscript.js` to the folder that `/script folder` names, and type `/script load myscript`, with the name that you gave it. Then `/greeting ann` greets ann.

Pictures, sounds and other files of a script go in a folder beside it with the same name, such as `scripts/myscript/myscript`.

- **Variables** have the name of the script in front, such as `$myscript.greeted`, so that no two scripts have the same.
- **Counts, times and units** come from `applecat.phrases`, `applecat.convert` and `applecat.unit`, which say them as AppleCat does. Many more functions are in [libraries](https://github.com/CatsAreCool710/applecat.core/blob/dev/docs/scripting.md#libraries), which come along with your script.
- **A key for a site** comes from `applecat.key`. `/greeting signin` would then ask for it. Never ask for a password.
- **`@apps gui cli`** says that it works in the desktop version of AppleCat, `gui`, and in the one for terminals, `cli`. Leave one out when it makes no sense there.
- **`@needs 0.1.0, API 2`** is the oldest AppleCat that it works with. The guide says what came with which number.

## Passing it on

A package is one file that ends in `.applecat`. Whoever opens it sees what the script does, who wrote it and its license, and is asked before it is installed.

- In AppleCat, `/script pack myscript` makes one.
- `tools/pack.sh` makes one of every script here, in `artifacts/packages`. It needs git and the .NET 11 SDK, and on Windows it runs in Git Bash.
- On GitHub, every push makes them too: they are under **Actions**. A tag such as `v1.0.0` puts them in a release:

  ```sh
  git tag v1.0.0
  git push origin v1.0.0
  ```

Raise `@version` with every change, and say what is new with `// @change 1.1.0 What is new` and in `CHANGELOG.md`.

Keep the names of settings, variables and commands: people have them saved, and an update doesn't change that. Try an update over the version that people have, with settings changed there. [Changes that break things](https://github.com/CatsAreCool710/applecat-scripts/blob/dev/CONTRIBUTING.md#changes-that-break-things) has more.

`tools/core.txt` names the commit of [AppleCat's core](https://github.com/CatsAreCool710/applecat.core) that makes the packages. Put a newer one there when you want something new from it.

## Sharing it with everyone

To have your script under **Get more** in AppleCat, send it to [applecat-scripts](https://github.com/CatsAreCool710/applecat-scripts/blob/dev/CONTRIBUTING.md), with one script in each pull request.

## License

Each script says its own license in its first lines. The rest is under the [GNU General Public License](LICENSE), version 3 or later.
