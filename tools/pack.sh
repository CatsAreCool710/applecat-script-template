#!/bin/sh
#
# Makes a package of every script, in artifacts/packages. It needs git and the .NET 11 SDK, and gets
# AppleCat's core the first time.
set -eu
cd "$(dirname "$0")/.."

if [ ! -d applecat.core ]; then
    git clone --quiet --depth 1 --recurse-submodules --shallow-submodules https://github.com/CatsAreCool710/applecat.core
fi

rm -rf artifacts
dotnet run --project applecat.core/tools/AppleCat.Pack --configuration Release -- artifacts/packages scripts/*.js
