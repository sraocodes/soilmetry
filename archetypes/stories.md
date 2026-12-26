---
title: "{{ replace (cond (eq .File.ContentBaseName "index") (path.Base .File.Dir) .File.ContentBaseName) "-" " " | title }}"
description: "One or two sentences that make a stranger want to read on."
date: {{ .Date }}
draft: true
# Choose exactly one: measuring-soil-water, seen-from-space, weather-and-climate, how-soil-works, ground-and-buildings, life-food-and-health
subjects: ["measuring-soil-water"]
tags: ["Soil moisture"]
# A picture in this story's own folder. For example cover: "field.jpg"
cover: ""
cover_alt: "Say what the picture shows"
cover_caption: "Caption and credit"
linkedin_post: ""
---

Start with something the reader can see, hold or remember.

## What was done

## What they found

## What it means in a field

## What we still don't know

End with a real question to the reader.

## Read the original

Authors (year). Title. Journal. Link.
