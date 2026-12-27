---
title: "{{ replace (cond (eq .File.ContentBaseName "index") (path.Base .File.Dir) .File.ContentBaseName) "-" " " | title }}"
description: "One or two sentences that make a stranger want to read on."
# A future date keeps the story hidden until that day.
date: {{ .Date }}
draft: true
# Choose exactly one: measuring-soil-water, seen-from-space, weather-and-climate, how-soil-works, ground-and-buildings, life-food-and-health
subjects: ["measuring-soil-water"]
tags: ["Soil moisture"]
# A photo in this story's own folder, or a drawing in assets/covers. For example cover: "my-story.svg"
cover: ""
# A drawing also needs a PNG copy in assets/covers for LinkedIn and WhatsApp. For example share: "my-story.png"
share: ""
cover_alt: "Say what the picture shows"
cover_caption: "Caption and credit"
linkedin_post: ""
---

Start with something the reader can see, hold or remember.

## How it works

Explain the cause step by step, in plain words.

## What was found

Name the people who did the work and link to it. Say where, when and in what soil.

## What it does not tell us

## What it means

Add your own thought here, and say that it is yours.

## Read the original

<div class="refs">

Authors (year). Title. Journal volume(issue), pages. Free to read: [doi.org/...](https://doi.org/...)

</div>
