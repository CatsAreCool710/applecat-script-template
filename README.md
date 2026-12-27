# My scripts for AppleCat

Scripts for [AppleCat](https://github.com/CatsAreCool710/applecat.windows), an accessible IRC client. Write here what yours do.

## Starting

1. Choose **Use this template** on GitHub, then **Create a new repository**. This makes a copy of your own.
2. Rename `scripts/myscript.js`, and change its first lines: what it does, its version, your name, its license and its group. The name of the file is the name of the script, and has only small letters and digits.
3. Change this page to say what your scripts do.

## Writing one

[AppleCat's guide](https://github.com/CatsAreCool710/applecat.core/blob/dev/docs/scripting.md) has everything that a script can do. `/script new NAME` in AppleCat begins one, `/script edit NAME` opens it in the editor, and `/script reload NAME` loads it again after a change.

To try the one from here, put it in the folder that `/script folder` opens, and type `/script load myscript`. Then `/greeting ann` greets ann.

Pictures, sounds and other files of a script go in a folder beside it with the same name, such as `scripts/myscript`.

## Passing it on

A package is one file that ends in `.applecat`. Whoever opens it sees what the script does, who wrote it and its license, and is asked before it is installed.

- In AppleCat, `/script pack myscript` makes one.
- `tools/pack.sh` makes one of every script here, in `artifacts/packages`. It needs git and the .NET 11 SDK, and on Windows it runs in Git Bash.
- On GitHub, every push makes them too: they are under **Actions**. A tag such as `v1.0.0` puts them in a release:

  ```sh
  git tag v1.0.0
  git push origin v1.0.0
  ```

Raise `@version` with every change, and say what is new with `// @change 1.1.0 What is new`.

## Sharing it with everyone

To have your script under **Get more** in AppleCat, send it to [applecat-scripts](https://github.com/CatsAreCool710/applecat-scripts/blob/dev/CONTRIBUTING.md), with one script in each pull request.

## License

Each script says its own license in its first lines. The rest is under the [GNU General Public License](LICENSE), version 3 or later.
