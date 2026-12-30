#!/bin/sh
#
# Give the example its own name, including the help for its settings.
set -eu
cd "$(dirname "$0")/.."

if [ "$#" -ne 1 ]; then
    echo "Usage: tools/rename.sh NAME" >&2
    exit 1
fi

name=$1
export LC_ALL=C
case "$name" in
    "" | [!a-z]* | *[!a-z0-9]* | data | con | prn | aux | nul | com[0-9] | lpt[0-9])
        echo "A script can't be called $name. README.md says which names it can have." >&2
        exit 1
        ;;
esac
if [ "${#name}" -gt 64 ]; then
    echo "That name is too long. It can have 64 characters." >&2
    exit 1
fi
if [ ! -f scripts/myscript/myscript.js ] || [ -e "scripts/$name" ] || [ -e "scripts/myscript/$name.js" ]; then
    echo "There is no example to rename, or scripts/$name is there already." >&2
    exit 1
fi

for file in README.md scripts/myscript/README.md scripts/myscript/myscript.js scripts/myscript/CHANGELOG.md; do
    if [ ! -f "$file" ] || [ -e "$file.new" ]; then
        echo "Check $file and $file.new before renaming the example." >&2
        exit 1
    fi
done

for file in README.md scripts/myscript/README.md scripts/myscript/myscript.js scripts/myscript/CHANGELOG.md; do
    sed "s/myscript/$name/g" "$file" >"$file.new"
    mv "$file.new" "$file"
done
mv scripts/myscript/myscript.js "scripts/myscript/$name.js"
mv scripts/myscript "scripts/$name"
echo "It is $name now. Change the first lines of the script and both README files."
