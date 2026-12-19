// Book data for the cover page.
// Edit title, author, description, link, and alt. Add or remove entries freely.
// position = where the cover sits on the background, in percent of the page
// (x = left edge, y = top edge, w = width, h = height). Leave these alone unless you move a cover.
window.BOOKS = [
  {
    "id": "book-01",
    "title": "Merlin and the Grail",
    "author": "Robert de Boron (translated by Nigel Bryant)",
    "description": "Our journey along the narrow and perilous path begins here",
    "link": "",
    "image": "images/cover-01.jpg",
    "alt": "Cover of Merlin and the Grail",
    "position": {
      "x": 1.81,
      "y": 4.01,
      "w": 18.51,
      "h": 20.64
    }
  },
  {
    "id": "book-02",
    "title": "The Acts of Pilate",
    "author": "Pseudo-Nicodemus",
    "description": "Acts of Pilate is an apocryphal text covering the trial, passion, and resurrection of Jesus from the perspective of Pontius Pilate. Extended addition features Joseph of Arimathea during the direct aftermath of the crucifxion. [Read here](https://en.wikisource.org/wiki/Acts_of_Pilate)",
    "link": "",
    "image": "images/cover-02.jpg",
    "alt": "Cover of The Acts of Pilate",
    "position": {
      "x": 51.81,
      "y": 1.49,
      "w": 8.11,
      "h": 9.59
    }
  },
  {
    "id": "book-03",
    "title": "The History of the Holy Grail",
    "author": "Norris J Lacy  (translated by Carol J. Chase)",
    "description": "Prequel to the [French Vulgate Cycle](https://en.wikipedia.org/wiki/Lancelot-Grail_Cycle). There are several free variants of this first text floating around but it may be easiest to just read it out of a completed Vulgate Cycle compilation [like here](https://archive.org/details/vulgateversionof01sommuoft/mode/2up)",
    "link": "",
    "image": "images/cover-03.jpg",
    "alt": "Cover of The History of the Holy Grail",
    "position": {
      "x": 31.28,
      "y": 0.64,
      "w": 11.51,
      "h": 12.83
    }
  },
  {
    "id": "book-04",
    "title": "Titurel",
    "author": "Wolfram von Eschenbach",
    "description": "German variant of Perceval with different/extended details. Charles E. Passage produced an English translation of the work. You may want to skip this one since Der Jüngere Titurel is effectively the more complete work, but this one is here for reference since it is an earlier version. TAKE NOTE of my boy [Kyot](https://en.wikipedia.org/wiki/Kyot) and his attribution in both of these works. He'll be relevant later.",
    "link": "",
    "image": "images/cover-04.jpg",
    "alt": "Cover of Titurel",
    "position": {
      "x": 61.76,
      "y": 9.76,
      "w": 8.17,
      "h": 9.13
    }
  },
  {
    "id": "book-05",
    "title": "Der Jüngere Titurel",
    "author": "Albrecht, von Scharfenberg",
    "description": "The German Perceval story extended even further. As already stated, It may be best to skip Titurel and read this in its place. [Read here](https://www.timefordemocracy.com/migrants/titurel.pdf)",
    "link": "",
    "image": "images/cover-05.jpg",
    "alt": "Cover of Der Jüngere Titurel",
    "position": {
      "x": 71.25,
      "y": 0.34,
      "w": 13.58,
      "h": 12.7
    }
  },
  {
    "id": "book-06",
    "title": "The Mystery of the Grail",
    "author": "Julius Evola",
    "description": "Evola is the first of several 'Perennialist' writers that appear on this chart. His work is primarily interested in addressing meaning behind the grail myths, why they spring up when they do in medieval history, and how they conceal deeper geopoltical spiritual intentions. [Read here](https://archive.org/details/the-mystery-of-the-grail-julius-evola)",
    "link": "",
    "image": "images/cover-06.jpg",
    "alt": "Cover of The Mystery of the Grail",
    "position": {
      "x": 1.27,
      "y": 30.96,
      "w": 12.84,
      "h": 14.76
    }
  },
  {
    "id": "book-07",
    "title": "Christ and Sophia",
    "author": "Valentin Tomberg",
    "description": "[Read here](https://christ-und-sopha.blogspot.com/)",
    "link": "",
    "image": "images/cover-07.jpg",
    "alt": "Cover of Christ and Sophia",
    "position": {
      "x": 62.02,
      "y": 79.14,
      "w": 14.75,
      "h": 15.75
    }
  },
  {
    "id": "book-08",
    "title": "Perspectives on Initiation",
    "author": "René Guénon",
    "description": "Guénon is the man who namely comes to mind when perennialism is brought up. One of the founding members of the movement, he wrote extensively on a variety of subjects. Most of his english translated corpus is located [here](https://archive.org/details/reneguenon/1946%20-%20Perspectives%20on%20Initiation%20/) but for this chart we're sticking to a handful of texts",
    "link": "",
    "image": "images/cover-08.jpg",
    "alt": "Cover of Perspectives on Initiation",
    "position": {
      "x": 14.11,
      "y": 54.09,
      "w": 14.75,
      "h": 15.75
    }
  },
  {
    "id": "book-09",
    "title": "The Hermetic Tradition",
    "author": "Julius Evola",
    "description": "Similar to Symbols of Sacred Science but for alchemical symbols. Broken down into 1-2 page sections, it's a great introduction to medieval alchemy. [Read here](https://dn721601.ca.archive.org/0/items/the-hermetic-tradition-symbols-and-teachings-of-the-royal-art-by-julius-evola/The%20Hermetic%20Tradition_%20Symbols%20and%20Teachings%20of%20the%20Royal%20Art%20by%20Julius%20Evola.pdf)",
    "link": "",
    "image": "images/cover-09.jpg",
    "alt": "Cover of The Hermetic Tradition",
    "position": {
      "x": 20.56,
      "y": 86.18,
      "w": 11.17,
      "h": 12.78
    }
  },
  {
    "id": "book-10",
    "title": "Alchemy: Science of the Cosmos, Science of the Soul",
    "author": "Titus Burckhardt",
    "description": "Having read Evola's Hermetic Tradition first, I personally would recommend reading or skimming this before trying to understand medieval alchemical symbols. [Read here](https://archive.org/details/alchemyscienceof0000burc)",
    "link": "",
    "image": "images/cover-10.jpg",
    "alt": "Cover of Alchemy",
    "position": {
      "x": 8.91,
      "y": 86.18,
      "w": 10.76,
      "h": 12.78
    }
  },
  {
    "id": "book-11",
    "title": "The Holy Grail and the Eucharist",
    "author": "Fr. Sergius Bulgakov",
    "description": "The only 'book' on the Holy Grail that I could find by an Orthodox author. As per usual, Fr. Sergius has some hot but discussion inducing takes.",
    "link": "",
    "image": "images/cover-11.jpg",
    "alt": "Cover of The Holy Grail and the Eucharist",
    "position": {
      "x": 78.73,
      "y": 79.14,
      "w": 13.72,
      "h": 15.75
    }
  },
  {
    "id": "book-12",
    "title": "Symbols of Sacred Science",
    "author": "René Guénon",
    "description": "Compilation of symbolic meanings with explanations broken down by chapter. [Read here](https://archive.org/details/reneguenon/1962%20-%20Symbols%20of%20Sacred%20Science%20-%20Fundamental%20Symbols%20-%20The%20universal%20language%20of%20sacred%20science/)",
    "link": "",
    "image": "images/cover-12.jpg",
    "alt": "Cover of Symbols of Sacred Science",
    "position": {
      "x": 1.81,
      "y": 73.16,
      "w": 10.76,
      "h": 11.97
    }
  },
  {
    "id": "book-13",
    "title": "The Fall of Arthur",
    "author": "J.R.R. Tolkien",
    "description": "Tolkien HATED The Grail myth NOT CLICKBAIT This is his attempt at a grail-free Arthurian poem.",
    "link": "",
    "image": "images/cover-13.jpg",
    "alt": "Cover of The Fall of Arthur",
    "position": {
      "x": 89.51,
      "y": 27.43,
      "w": 8.28,
      "h": 8.99
    }
  },
  {
    "id": "book-14",
    "title": "Le Morte d'Arthur",
    "author": "Sir Thomas Malory",
    "description": "You're a hardcore Arthurite by this point. Dense text. National Epic of Britain. not for the faint of heart. [Read here](https://archive.org/details/lemortedarthursi00malorich/mode/2up)",
    "link": "",
    "image": "images/cover-14.jpg",
    "alt": "Cover of Le Morte d'Arthur",
    "position": {
      "x": 63.02,
      "y": 27.43,
      "w": 11.29,
      "h": 11.84
    }
  },
  {
    "id": "book-15",
    "title": "The Vulgate Cycle of the Holy Grail",
    "author": "Arthur Edward Waite",
    "description": "Complete Edition with DLC included. This has it all [Read here](https://archive.org/details/vulgateversionof01sommuoft/mode/2up)",
    "link": "",
    "image": "images/cover-15.jpg",
    "alt": "Cover of The Vulgate Cycle of the Holy Grail",
    "position": {
      "x": 35.47,
      "y": 22.76,
      "w": 14.16,
      "h": 14.01
    }
  },
  {
    "id": "book-16",
    "title": "The Grail Legend",
    "author": "Emma Jung and Marie-Louise von Franz",
    "description": "Infamous psychoanalyst Carl Jung may not have directly discussed the grail, but his wife was all in. An examination of the psychological implications of the grail myth. [Read here](https://archive.org/details/graillegend0000jung/page/n5/mode/2up)",
    "link": "",
    "image": "images/cover-16.jpg",
    "alt": "Cover of The Grail Legend",
    "position": {
      "x": 80.53,
      "y": 41.34,
      "w": 16.47,
      "h": 17.31
    }
  },
  {
    "id": "book-17",
    "title": "Arthurian Torso",
    "author": "Charles Williams (with a commentary by C.S. Lewis)",
    "description": "A collection of unfinished writings and discussion featuring the Inklings Charles Williams and CS Lewis. [Read here](https://archive.org/details/arthuriantorsoco0000cwil/mode/2up)",
    "link": "",
    "image": "images/cover-17.jpg",
    "alt": "Cover of Arthurian Torso",
    "position": {
      "x": 39.15,
      "y": 40.76,
      "w": 11.48,
      "h": 13.38
    }
  },
  {
    "id": "book-18",
    "title": "The Discarded Image",
    "author": "C.S. Lewis",
    "description": "BEWARE! Lewis' forbidden text! Excellent read for entering into a medieval (and Orthodox imho) framework and a mind for this kind of literature. [Read here](https://classicalastrologer.com/wp-content/uploads/2017/12/c-s-lewis-the-discarded-image.pdf)",
    "link": "",
    "image": "images/cover-18.jpg",
    "alt": "Cover of The Discarded Image",
    "position": {
      "x": 19.02,
      "y": 27.43,
      "w": 12.81,
      "h": 14.76
    }
  },
  {
    "id": "book-19",
    "title": "Foucault's Pendulum",
    "author": "Umberto Eco",
    "description": "A satirical work an elaborate conspiracy including the Knights Templar, the Holy Grail and other esoteric mysteries. Rumor is that it helped inspire the Da Vinci Code, which I've not bothered to include in this reading chart since it's so far off the beaten path. [Read here](https://thephilosopher.net/eco/wp-content/uploads/sites/100/2025/08/Foucaults-Pendulum-Umberto-Eco.pdf)",
    "link": "",
    "image": "images/cover-19.jpg",
    "alt": "Cover of Foucault's Pendulum",
    "position": {
      "x": 0.59,
      "y": 54.83,
      "w": 9.25,
      "h": 10.35
    }
  },
  {
    "id": "book-20",
    "title": "Orders of the Quest: The Holy Grail",
    "author": "Manly P. Hall",
    "description": "[Read here](https://archive.org/details/halladeptscompletea/mode/2up)",
    "link": "",
    "image": "images/cover-20.jpg",
    "alt": "Cover of Orders of the Quest",
    "position": {
      "x": 67.76,
      "y": 63.92,
      "w": 12.32,
      "h": 13.95
    }
  },
  {
    "id": "book-21",
    "title": "Christ and the Spiritual World",
    "author": "Rudolf Steiner",
    "description": "A compilation of grail related lectures given by Theosophy's top guy, Rudolf Steiner. Very relevant in that he had a major infuence on 19th-20th century elite thought and education practices, most notable Waldorf. [Read here](https://rsarchive.org/Lectures/GA149/English/RSP1963/ChrWld_index.html)",
    "link": "",
    "image": "images/cover-21.jpg",
    "alt": "Cover of Christ and the Spiritual World",
    "position": {
      "x": 40.96,
      "y": 58.81,
      "w": 14.91,
      "h": 18.52
    }
  },
  {
    "id": "book-22",
    "title": "The Initiates of the Flame",
    "author": "Manly P. Hall",
    "description": "[Read here](https://archive.org/details/initiatesofflame00hall/page/n7/mode/2up)",
    "link": "",
    "image": "images/cover-22.jpg",
    "alt": "Cover of The Initiates of the Flame",
    "position": {
      "x": 80.34,
      "y": 63.92,
      "w": 12.11,
      "h": 13.95
    }
  },
  {
    "id": "book-23",
    "title": "The Inklings and King Arthur",
    "author": "Sorina Higgins",
    "description": "Further examination of the Inkling obsession with Arthurian legend",
    "link": "",
    "image": "images/cover-23.jpg",
    "alt": "Cover of The Inklings and King Arthur",
    "position": {
      "x": 55.85,
      "y": 44.02,
      "w": 13.06,
      "h": 11.96
    }
  },
  {
    "id": "book-24",
    "title": "The History of the Kings of Britain",
    "author": "Geoffrey of Monmouth",
    "description": "OG chronicles alongside Venerable Bede's Ecclesiastical History of the English People. See the 'Three Matters' for the full context of medieval people's historical context. [Read here](https://www.yorku.ca/inpar/geoffrey_thompson.pdf)",
    "link": "",
    "image": "images/cover-24.jpg",
    "alt": "Cover of The History of the Kings of Britain",
    "position": {
      "x": 89.17,
      "y": 7.49,
      "w": 8.96,
      "h": 10.32
    }
  },
  {
    "id": "book-25",
    "title": "Glastonbury - The Novel of Christian England",
    "author": "Donna Fletcher Crow",
    "description": "Slow down the pace and take in English history with this adaptation. I'd compare it to Black Ships Before Troy for the Greek Epic Cycle as far as digestability. [Read here](https://archive.org/details/glastonburynovel00crow)",
    "link": "",
    "image": "images/cover-25.jpg",
    "alt": "Cover of Glastonbury",
    "position": {
      "x": 51.81,
      "y": 17.57,
      "w": 9.33,
      "h": 10.39
    }
  },
  {
    "id": "book-26",
    "title": "Christ: The Original Mystery",
    "author": "Jean Borella",
    "description": "A Christian Catholic breakdown of the perennial tradition. Guenon's life work weighed critically in the context of the Christian faith.",
    "link": "",
    "image": "images/cover-26.jpg",
    "alt": "Cover of Christ: The Original Mystery",
    "position": {
      "x": 45.4,
      "y": 89.09,
      "w": 9.48,
      "h": 10.55
    }
  }
];
