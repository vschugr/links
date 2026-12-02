---
title: "Lakhta Center skyscraper shell"
description: "В 2017 году мой друг и коллега Альберт Сумин выступил на Autodesk University с докладом о том, как они совместно с GORPROEKT создали в Grasshopper оболочку Лахта-центра."
date: "2021-09-06"
dateDisplay: "September 6, 2021"
tags:
  - ProtoGeometry
  - geometry
  - nodes
category: "Geometry"
slug: "lakhta-center-skyscraper-shell"
language: "ru"
sourceUrl: "https://app.notion.com/p/Lakhta-Center-skyscraper-shell-2a61bd295f3a4344be81c6abadd96d67?pvs=21"
sourceFields:
  Column: "September 6, 2021"
  N: "18"
  Tags: "ProtoGeometry, geometry, nodes"
links:
  - label: "Страница в Notion"
    url: "https://app.notion.com/p/Lakhta-Center-skyscraper-shell-2a61bd295f3a4344be81c6abadd96d67?pvs=21"
    kind: "source"
  - label: "Autodesk University talk"
    url: "https://www.youtube.com/watch?v=K0n4swRxZQ4&ab_channel=%D0%90%D0%BA%D0%B0%D0%B4%D0%B5%D0%BC%D0%B8%D1%8FBIM"
    kind: "external"
attachments:
  - label: "Обложка статьи"
    url: "media/lakhta/cover.jpg"
    kind: "image"
    sizeBytes: 2971623
  - label: "Lakhta_001.rar"
    url: "media/lakhta/Lakhta_001.rar"
    kind: "download"
    sizeBytes: 42993
  - label: "lacht2.gif"
    url: "media/lakhta/lacht2.gif"
    kind: "animation"
    sizeBytes: 1174096
  - label: "lach.gif"
    url: "media/lakhta/lach.gif"
    kind: "animation"
    sizeBytes: 1645901
  - label: "lak-4.gif"
    url: "media/lakhta/lak-4.gif"
    kind: "animation"
    sizeBytes: 3277307
  - label: "lach3.gif"
    url: "media/lakhta/lach3.gif"
    kind: "animation"
    sizeBytes: 3767976
---

<figure class="article-cover">
  <img src="../../../media/lakhta/cover.jpg" alt="Wireframe surface model of the Lakhta Center shell" />
</figure>

### Script:

<div class="download-callout">
  <span class="download-kicker">Dynamo script attachment</span>
  <a href="../../../media/lakhta/Lakhta_001.rar" download>
    <span class="download-name">Lakhta_001.rar</span>
    <span class="download-meta">RAR · 43 KB</span>
  </a>
</div>

### История

В 2017 году мой друг и коллега Альберт Сумин [выступил](https://www.youtube.com/watch?v=K0n4swRxZQ4&ab_channel=%D0%90%D0%BA%D0%B0%D0%B4%D0%B5%D0%BC%D0%B8%D1%8FBIM) на Autodesk University с докладом о том, как они совместно с GORPROEKT создали в Grasshopper оболочку Лахта-центра.

Из презентации следовало, что в попытке как можно точнее повторить форму башни от архитекторов RMJM, проектировщики компании ГОРПРОЕКТ соединили между собой три дуги. Это очень разочаровало моего внутреннего перфекциониста, поэтому я попытался сделать то же самое в Dynamo, оставив только сам принцип и ничего лишнего. В результате получился довольно короткий, но очень мощный скрипт, которым мне не стыдно поделиться. На каждом этапе можно включить видимость графики и увидеть шаг за шагом, как создается форма самого северного небоскреба в мире.

### P.S.

Как житель Санкт-Петербурга могу сказать, что я бы сделал Лахту чуть более закрученной. И чуть менее высокой =)

### И немного гифок

<div class="media-gallery">
  <figure><img src="../../../media/lakhta/lacht2.gif" alt="Анимация 1 из исходной статьи" loading="lazy" /></figure>
  <figure><img src="../../../media/lakhta/lach.gif" alt="Анимация 2 из исходной статьи" loading="lazy" /></figure>
  <figure><img src="../../../media/lakhta/lak-4.gif" alt="Анимация 3 из исходной статьи" loading="lazy" /></figure>
  <figure><img src="../../../media/lakhta/lach3.gif" alt="Анимация 4 из исходной статьи" loading="lazy" /></figure>
</div>
