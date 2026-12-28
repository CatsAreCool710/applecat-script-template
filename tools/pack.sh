#!/bin/sh
#
# Makes a package of every script, in artifacts/packages. It needs git and the .NET 11 SDK, and gets
# the version of AppleCat's core that tools/core.txt names.
set -eu
cd "$(dirname "$0")/.."

for script in scripts/*/*.js; do
    name=$(basename "$script" .js)
    case "$(printf %s "$name" | tr '[:upper:]' '[:lower:]')" in
        data | con | prn | aux | nul | com[0-9] | lpt[0-9] | [!a-z0-9]* | *[!a-z0-9_-]*)
            echo "A script can't be called $name. README.md says which names it can have." >&2
            exit 1
            ;;
    esac
done

core=$(cat tools/core.txt)

# The same core every time, so that a version of yours always gives the same package.
if [ ! -d applecat.core ]; then
    git init --quiet applecat.core
fi
# Its library is found from where the core comes from.
git -C applecat.core remote get-url origin >/dev/null 2>&1 || git -C applecat.core remote add origin https://github.com/CatsAreCool710/applecat.core
if [ "$(git -C applecat.core rev-parse HEAD 2>/dev/null)" != "$core" ]; then
    if [ -n "$(git -C applecat.core status --porcelain)" ]; then
        echo "applecat.core has changes of yours. Undo them, or put its commit in tools/core.txt." >&2
        exit 1
    fi
    git -C applecat.core fetch --quiet --depth 1 origin "$core"
    git -C applecat.core checkout --quiet --detach FETCH_HEAD
fi
# Every time, for when it was stopped halfway before. It asks for nothing when all is there.
git -C applecat.core submodule update --quiet --init --recursive --depth 1

rm -rf artifacts
dotnet run --project applecat.core/tools/AppleCat.Pack --configuration Release -- artifacts/packages scripts/*/*.js
