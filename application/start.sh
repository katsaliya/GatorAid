#!/bin/bash

if command -v ts > /dev/null
then
	TS=ts
else
	TS=cat
fi

if [ "$1" != "production" ] && [ "$1" != "develop" ]
then
	echo "Usage: $0 <production|develop> [...]"
	exit 1
fi

(
	cd "$(dirname "$0")"

	if [ -f current.log ]
	then
		mv current.log last.log
	fi

	nohup node server.js $@ | "$TS" > current.log 2>&1 &
)
