# Web Development Project 4 - *Veni Vici!*

Submitted by: **Mohammed Esmael**

This web app: **A StumbleUpon-style discovery app that surfaces a random character from across the *Rick and Morty* multiverse on every click. Each result shows the character's portrait plus four attributes — species, status, gender, and origin. Any attribute can be clicked to add it to a Ban List, and banned attributes are filtered out of all future results. A running history of everyone you've seen this session is kept on the left.**

Time spent: **5.5** hours spent in total

## Required Features

The following **required** functionality is completed:

- [x] **Application features a button that creates a new API fetch request on click and displays at least three attributes and an image obtained from the returned JSON data**
  - The type of attribute displayed for each image is consistent across API calls (species, status, gender, and origin every time).
- [x] **Only one item/API call is viewable at a time and at least one image is displayed per API call**
  - A single result is displayed at a time.
  - Displayed attributes match the displayed image (all pulled from the same API object).
  - There is one image per API call.
- [x] **API call response results appear random to the user**
  - Clicking on the API call button should generate a seemingly random new result each time
  - Note: Repeat results are permitted but the API used should have a reasonably large amount of data and repeats should not be frequent
- [x] **Clicking on a displayed attribute adds it to a displayed ban list**
  - Every displayed attribute is clickable.
  - Clicking an attribute not on the ban list adds it immediately.
  - Clicking an attribute already on the ban list removes it immediately.
- [x] **Attributes on the ban list prevent further images/API results with that attribute from being displayed**
  - Clicking on the API call button should not result in any image/attributes with attribute values in the ban list being displayed (ex. Using a cat API, if the ban list includes the value 'Siberian' for the breed attribute, clicking on the Discover button should never result in a Siberian cat being displayed)
  - Note: More attribute values on the ban list may result in a higher frequency of repeat results
-  [x] _To ensure an accurate grade, your recording **must** show that when clicked, an attribute in the ban list is immediately removed from the list of banned attributes_


The following **optional** features are implemented:

- [x] Multiple types of attributes are clickable and can be added to the ban list
- [x] Users can see a stored history of their previously displayed  results from this session
  - A dedicated section of the application displays all the previous images/attributes seen before
  - Each time the API call button is clicked, the history updates with the newest API result

The following **additional** features are implemented:

- [x] Loading state on the Discover button while a fetch is in progress.
- [x] Friendly error message if the ban list blocks nearly everything, or if a request fails.
- [x] Responsive layout and keyboard focus styles.

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='' title='Video Walkthrough' width='' alt='Video Walkthrough' />

<!-- Replace this with your own GIF link! Record with Kap (Mac) or LICEcap, then drag the .gif into your repo and paste its path above. -->

GIF created with Loom

<div>
    <a href="https://www.loom.com/share/6d243e9a3070476e998f58f647427062">
      <p>veni-vici - 28 June 2026 - Watch Video</p>
    </a>
    <a href="https://www.loom.com/share/6d243e9a3070476e998f58f647427062">
      <img style="max-width:300px;" src="https://cdn.loom.com/sessions/thumbnails/6d243e9a3070476e998f58f647427062-809944fb2a3b26a4-full-play.gif#t=0.1">
    </a>
  </div>

## Notes

The Rick and Morty API nests `origin` and `location` as objects, so the origin name is read with `data.origin.name` rather than `data.origin`. The discovery loop re-rolls (up to 25 times) when a randomly chosen character matches a banned attribute, so a non-empty ban list raises the chance of repeats — expected behavior per the assignment notes.

## License

    Copyright 2025 Mohammed Esmael

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.