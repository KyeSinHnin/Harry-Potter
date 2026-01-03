const characterData = {
    /*gryffindor Characters*/
    Harry: {
        name: "Harry Potter",
        subtitle: "The Chosen One",
        heroTitle: "The Boy Who Lived",
        heroText: [
            "Harry James Potter, born July 31, 1980, is widely regarded as one of the most significant wizards of the modern era. Known for his defeat of Lord Voldemort and his exceptional magical abilities, Harry's story continues to inspire generations of witches and wizards worldwide.",
            "From his humble beginnings to becoming a legendary figure in the wizarding world, Harry's journey represents courage, friendship, and the triumph of good over evil."
        ],
        heroImage: "https://i.pinimg.com/736x/ae/a8/f4/aea8f4606b271f8dfe2a101e58e9341d.jpg",
        stats: [
            {
                icon: "https://1000logos.net/wp-content/uploads/2021/11/Gryffindor-Logo.png",
                title: "Gryffindor House",
                description: "Sorted into the house of the brave, where courage and determination define its members."
            },
            {
                icon: "https://centervilletx.org/wp-content/uploads/2024/12/Deer-blue.png",
                title: "Stag Patronus",
                description: "A powerful corporeal Patronus in the form of a stag, same as his father James Potter."
            },
            {
                icon: "https://www.pngarts.com/files/5/Harry-Potter-Quidditch-Transparent-Image.png",
                title: "Quidditch Seeker",
                description: "Youngest Seeker in a century at Hogwarts, known for exceptional flying skills."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/1200x/fb/da/8c/fbda8c72bcaf36697ed130f39d974fdd.jpg",
            title: "Early Life & Education",
            text: [
                "Harry Potter was born to James and Lily Potter on July 31, 1980. Tragically orphaned at just 15 months old when his parents were murdered by Lord Voldemort, Harry survived the killing curse, earning him the title 'The Boy Who Lived.'",
                "Raised by his aunt and uncle, the Dursleys, Harry remained unaware of his magical heritage until his 11th birthday when he received his Hogwarts letter. At Hogwarts School of Witchcraft and Wizardry, he was sorted into Gryffindor House and quickly became known for his bravery and loyalty.",
                "Throughout his seven years at Hogwarts, Harry faced numerous challenges, formed lifelong friendships with Ron Weasley and Hermione Granger, and ultimately fulfilled his destiny by defeating Lord Voldemort."
            ]
        },
        abilities: [
            {
                icon: "🛡️",
                title: "Defense Against Dark Arts",
                description: "Exceptional skill in defensive magic, including the ability to produce a corporeal Patronus at age 13 and mastery of various protective spells."
            },
            {
                icon: "🐍",
                title: "Parseltongue",
                description: "Rare ability to communicate with serpents, inherited through his connection to Voldemort. This skill proved crucial in several dangerous situations."
            },
            {
                icon: "👥",
                title: "Leadership",
                description: "Natural leader who founded and led Dumbledore's Army, teaching fellow students defensive magic during Dolores Umbridge's tenure."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #813838 0%, #3b201e 25%, #553333 50%, #5a2f2e 75%, #3b1616 100%)",
            accent: "#ea3636c8",
            headerBg: "rgba(59, 8, 5, 0.87)",
            cardBg: "rgba(55, 24, 15, 0.85)",
            imageBg: "rgba(59, 8, 5, 0.87)"
        },

    },

    Hermione: {
        name: "Hermione Granger",
        subtitle: "The Brightest Witch of Her Age",
        heroTitle: "The Loyal Friend",
        heroText: [
            "Hermione Jean Granger, born September 19, 1979, is a Muggle-born witch who became one of the most brilliant students Hogwarts has ever seen. Known for her sharp mind, hard work, and courage, she stood by Harry Potter through every danger.",
            "From her first year to the final battle against Voldemort, Hermione’s knowledge, bravery, and loyalty proved to be some of the strongest weapons the trio possessed."
        ],
        heroImage: "https://i.pinimg.com/736x/e0/49/80/e04980ecd2914a1a9dc29628e43fbab3.jpg",
        stats: [
            {
                icon: "https://1000logos.net/wp-content/uploads/2021/11/Gryffindor-Logo.png",
                title: "Gryffindor House",
                description: "Sorted into Gryffindor, showing bravery, determination, and loyalty."
            },
            {
                icon: "https://png.pngtree.com/png-vector/20231213/ourmid/pngtree-best-student-png-image_11331062.png",
                title: "Top Student",
                description: "Always at the top of her class, admired for her magical knowledge and study habits."
            },
            {
                icon: "https://png.pngtree.com/png-clipart/20230211/original/pngtree-warrior-illustration-png-image_8951996.png",
                title: "Warrior",
                description: "Fought bravely alongside Harry and Ron in the war against Voldemort."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/736x/24/5b/ac/245bac687089932499ce87a364667294.jpg",
            title: "Early Life & Education",
            text: [
                "Hermione was born to two Muggle dentists. Though she had no magical family, she showed powerful magical ability from a young age.",
                "At Hogwarts, she was quickly known for her intelligence and love of books. Her quick thinking and preparation often saved her friends from danger.",
                "She was a founding member of Dumbledore’s Army and played a vital role in finding and destroying Voldemort’s Horcruxes."
            ]
        },
        abilities: [
            {
                icon: "📖",
                title: "Brilliant Mind",
                description: "Known for her intelligence, she mastered spells quickly and often found solutions others missed."
            },
            {
                icon: "✨",
                title: "Advanced Spellwork",
                description: "Expert in charms and defensive magic, capable of complex spells at a young age."
            },
            {
                icon: "🧭",
                title: "Loyalty & Leadership",
                description: "Guided Harry and Ron through challenges, never abandoning her friends."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #813838 0%, #3b201e 25%, #553333 50%, #5a2f2e 75%, #3b1616 100%)",
            accent: "#ea3636c8",
            headerBg: "rgba(59, 8, 5, 0.87)",
            cardBg: "rgba(55, 24, 15, 0.85)",
            imageBg: "rgba(59, 8, 5, 0.87)"
        },

    },

    Ron: {
        name: "Ron Weasley",
        subtitle: "The Heart of the Trio",
        heroTitle: "The Loyal Companion",
        heroText: [
            "Ronald Bilius Weasley, born March 1, 1980, is the sixth child of the large Weasley family. Though often overshadowed by his siblings, Ron proved himself a brave and loyal friend.",
            "Through humor, courage, and loyalty, Ron stood beside Harry and Hermione in the fight against Voldemort, showing that true friendship can overcome fear."
        ],
        heroImage: "https://i.pinimg.com/1200x/07/c4/db/07c4db96e64054020aa11947fdb6fba0.jpg",
        stats: [
            {
                icon: "https://1000logos.net/wp-content/uploads/2021/11/Gryffindor-Logo.png",
                title: "Gryffindor House",
                description: "Sorted into Gryffindor, representing bravery and loyalty."
            },
            {
                icon: "https://www.pngarts.com/files/5/Harry-Potter-Quidditch-Transparent-Image.png",
                title: "Quidditch Keeper",
                description: "Played as Keeper for the Gryffindor Quidditch team, showing determination and team spirit."
            },
            {
                icon: "https://png.pngtree.com/png-clipart/20241119/original/pngtree-gold-color-chess-pieces-png-image_17239433.png",
                title: "Chess Master",
                description: "Famously won a life-sized wizard chess match during his first year at Hogwarts."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/736x/e7/47/c0/e747c0105d4fef891d792423c7435d5e.jpg",
            title: "Early Life & Education",
            text: [
                "Ron was raised in the warm but poor Weasley family. Though he sometimes felt overshadowed by his siblings, he was loved deeply by his family.",
                "At Hogwarts, he quickly became Harry Potter’s best friend, later joined by Hermione to form the famous trio.",
                "Ron often provided courage and humor, and when it mattered most, he stood up and fought bravely in the Battle of Hogwarts."
            ]
        },
        abilities: [
            {
                icon: "♟️",
                title: "Strategic Thinking",
                description: "Showed great skill in wizard chess and battle planning."
            },
            {
                icon: "⚔️",
                title: "Bravery",
                description: "Never left Harry’s side, standing up to danger even when afraid."
            },
            {
                icon: "😂",
                title: "Humor & Heart",
                description: "Brought laughter and warmth to his friends even in the darkest times."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #813838 0%, #3b201e 25%, #553333 50%, #5a2f2e 75%, #3b1616 100%)",
            accent: "#ea3636c8",
            headerBg: "rgba(59, 8, 5, 0.87)",
            cardBg: "rgba(55, 24, 15, 0.85)",
            imageBg: "rgba(59, 8, 5, 0.87)"
        },

    },

    Dumbledore: {
        name: "Albus Dumbledore",
        subtitle: "Greatest Headmaster",
        heroTitle: "The Wise Leader",
        heroText: [
            "Albus Percival Wulfric Brian Dumbledore, born July or August 1881, was one of the most powerful and respected wizards in history. He served as Headmaster of Hogwarts and was admired for his wisdom, kindness, and unmatched magical ability.",
            "Dumbledore played the key role in guiding Harry Potter and leading the fight against Voldemort."
        ],
        heroImage: "https://i.pinimg.com/1200x/15/bd/4f/15bd4fee2627427aa75503dfac91a7e5.jpg",
        stats: [
            {
                icon: "https://1000logos.net/wp-content/uploads/2021/11/Gryffindor-Logo.png",
                title: "Gryffindor House",
                description: "Once a Gryffindor student, later one of the greatest headmasters Hogwarts ever had."
            },
            {
                icon: "https://png.pngtree.com/png-clipart/20240625/original/pngtree-a-transparent-clipart-image-of-the-wizard-legend-showcasing-his-magical-png-image_15407631.png",
                title: "Legendary Wizard",
                description: "Defeated the dark wizard Grindelwald and guided the wizarding world through dark times."
            },
            {
                icon: "https://static.vecteezy.com/system/resources/thumbnails/049/678/881/small_2x/a-vibrant-phoenix-soaring-majestically-amidst-fiery-hues-cut-out-transparent-png.png",
                title: "Order of the Phoenix",
                description: "Founder and leader of the Order, dedicated to fighting Voldemort."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/1200x/bd/99/e0/bd99e0083a7bf7892e0df366f9d877f2.jpg",
            title: "Life & Legacy",
            text: [
                "Dumbledore was born in the late 19th century and quickly showed great magical power.",
                "He became famous for defeating Grindelwald, one of the darkest wizards before Voldemort.",
                "As Headmaster of Hogwarts, he mentored Harry Potter and many others, leaving behind a legacy of wisdom and hope."
            ]
        },
        abilities: [
            {
                icon: "✨",
                title: "Powerful Magic",
                description: "Master of nearly every field of magic, respected worldwide."
            },
            {
                icon: "🧠",
                title: "Wisdom",
                description: "Known for his intelligence, guidance, and compassion."
            },
            {
                icon: "🛡️",
                title: "Protector",
                description: "Defended Hogwarts and led the fight against Voldemort."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #813838 0%, #3b201e 25%, #553333 50%, #5a2f2e 75%, #3b1616 100%)",
            accent: "#ea3636c8",
            headerBg: "rgba(59, 8, 5, 0.87)",
            cardBg: "rgba(55, 24, 15, 0.85)",
            imageBg: "rgba(59, 8, 5, 0.87)"
        },

    },

    McGonagall: {
        name: "Minerva McGonagall",
        subtitle: "Head of Gryffindor",
        heroTitle: "The Wise Professor",
        heroText: [
            "Professor Minerva McGonagall, born October 4, is one of the most respected witches of her time. Known for her strict discipline and deep care for her students, she was the Head of Gryffindor House and later Headmistress of Hogwarts.",
            "She was a master of Transfiguration and a fearless defender of the school in its darkest times."
        ],
        heroImage: "https://i.pinimg.com/736x/9a/ba/90/9aba906728b7ed8af66d1d9728602b43.jpg",
        stats: [
            {
                icon: "https://1000logos.net/wp-content/uploads/2021/11/Gryffindor-Logo.png",
                title: "Gryffindor House",
                description: "Guided generations of Gryffindor students with fairness and care."
            },
            {
                icon: "https://png.pngtree.com/png-clipart/20220124/original/pngtree-lovely-teacher-vector-design-elements-png-image_7175952.png",
                title: "Beloved Teacher",
                description: "Respected professor who guided generations of young witches and wizards."
            },
            {
                icon: "https://static.wikia.nocookie.net/harrypotter/images/8/83/Mrs_Norris_-_PAS.png/revision/latest?cb=20201211185847",
                title: "Cat Patronus",
                description: "A large tabby cat, the same as her Animagus form, showing her strong will and sharp mind."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/736x/67/93/d3/6793d33d29c2011c76343ccc324d59bf.jpg",
            title: "Life & Career",
            text: [
                "McGonagall was a brilliant student, sorted into Gryffindor and excelling in Transfiguration.",
                "She returned to Hogwarts as a professor, becoming Head of Gryffindor House and Deputy Headmistress.",
                "Her loyalty and courage shone in the Battle of Hogwarts, where she defended the school and its students."
            ]
        },
        abilities: [
            {
                icon: "🐱",
                title: "Animagus",
                description: "Could change into a cat form without the use of a spell."
            },
            {
                icon: "📚",
                title: "Transfiguration",
                description: "Expert in one of the most difficult branches of magic."
            },
            {
                icon: "🛡️",
                title: "Bravery",
                description: "Protected her students and fought against Voldemort without fear."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #813838 0%, #3b201e 25%, #553333 50%, #5a2f2e 75%, #3b1616 100%)",
            accent: "#ea3636c8",
            headerBg: "rgba(59, 8, 5, 0.87)",
            cardBg: "rgba(55, 24, 15, 0.85)",
            imageBg: "rgba(59, 8, 5, 0.87)"
        },

    },

    Neville: {
        name: "Neville Longbottom",
        subtitle: "The Unexpected Hero",
        heroTitle: "The Brave Gryffindor",
        heroText: [
            "Neville Longbottom, born July 30, 1980, started as a shy and clumsy boy, often doubting himself. Yet, through patience and courage, he grew into one of the bravest heroes of Hogwarts.",
            "From struggling in classes to standing up against Voldemort, Neville’s story shows that true bravery comes from never giving up."
        ],
        heroImage: "https://i.pinimg.com/1200x/a4/91/f0/a491f017082580101748e7615c5b664a.jpg",
        stats: [
            {
                icon: "https://1000logos.net/wp-content/uploads/2021/11/Gryffindor-Logo.png",
                title: "Gryffindor House",
                description: "Always loyal to Gryffindor, proving courage even when afraid."
            },
            {
                icon: "https://static.vecteezy.com/system/resources/thumbnails/046/828/220/small_2x/decorative-banana-plant-isolated-on-transparent-background-png.png",
                title: "Herbology Expert",
                description: "Talented in Herbology, later becoming a professor at Hogwarts."
            },
            {
                icon: "https://static.wikia.nocookie.net/harrypotter/images/1/15/NaginiWU.png/revision/latest?cb=20210208160004",
                title: "Nagini’s Slayer",
                description: "Killed Voldemort’s snake Horcrux, playing a key role in the final victory."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/736x/67/37/56/673756be709c43cdb73f7b6abd098d8c.jpg",
            title: "Early Life & Education",
            text: [
                "Neville was raised by his grandmother, who worried about his magical skills when he was young.",
                "At Hogwarts, he was often clumsy and unsure, but he showed loyalty and courage again and again.",
                "By the Battle of Hogwarts, Neville had become a true leader, inspiring others and proving himself as a hero."
            ]
        },
        abilities: [
            {
                icon: "🌱",
                title: "Herbology",
                description: "Strong talent with magical plants and their uses."
            },
            {
                icon: "💪",
                title: "Courage",
                description: "Learned to face fear, growing into one of Gryffindor’s bravest students."
            },
            {
                icon: "⚔️",
                title: "Leadership",
                description: "Led the resistance inside Hogwarts during Voldemort’s control."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #813838 0%, #3b201e 25%, #553333 50%, #5a2f2e 75%, #3b1616 100%)",
            accent: "#ea3636c8",
            headerBg: "rgba(59, 8, 5, 0.87)",
            cardBg: "rgba(55, 24, 15, 0.85)",
            imageBg: "rgba(59, 8, 5, 0.87)"
        },

    },
    /*slytherin Characters*/
    Draco: {
        name: "Draco Malfoy",
        subtitle: "Slytherin's Pride",
        heroTitle: "The Silver Slytherin",
        heroText: [
            "Draco Lucius Malfoy, born June 5, 1980, is a pure-blood wizard and the son of Lucius and Narcissa Malfoy. Known for his rivalry with Harry Potter, Draco’s story is tied closely with ambition, pride, and the legacy of his family name.",
            "From his upbringing in wealth and tradition to his reluctant role in Voldemort’s plans, Draco’s journey reflects the conflict between inherited beliefs and personal choice."
        ],
        heroImage: "https://i.pinimg.com/736x/76/57/a1/7657a131288b135b218fe18ebc646e05.jpg",
        stats: [
            {
                icon: "https://logos-world.net/wp-content/uploads/2022/02/Slytherin-Symbol.png",
                width: "320px",
                title: "Slytherin House",
                description: "Sorted into the house of ambition and cunning, embodying the traits of resourcefulness and pride."
            },
            {
                icon: "https://png.pngtree.com/png-vector/20240921/ourmid/pngtree-black-footed-ferret-cartoon-vector-png-image_13867541.png",
                width: "150px",
                title: "Infamous Ferret",
                description: "Transfigured into a ferret by Professor Moody in fourth year, a moment that defined his rivalry with Harry."
            },
            {
                icon: "https://www.pngarts.com/files/5/Harry-Potter-Quidditch-Transparent-Image.png",
                width: "300px",
                title: "Quidditch Seeker",
                description: "Played Seeker for Slytherin’s Quidditch team, admired for his determination to win."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/1200x/fa/ac/ad/faacad10c0377cbf0dacdf7cfe03eafa.jpg",
            title: "Early Life & Education",
            text: [
                "Draco Malfoy was born into the wealthy Malfoy family, raised with strong beliefs in blood purity and wizarding supremacy.",
                "At Hogwarts, he was sorted into Slytherin House and became Harry Potter’s rival, often accompanied by Crabbe and Goyle.",
                "Though arrogant in youth, Draco faced a dangerous mission during his sixth year, struggling with fear and conflicting loyalties."
            ]
        },
        abilities: [
            {
                icon: "✨",
                title: "Dueling Skills",
                description: "Skilled in dueling, trained in both offensive and defensive spells despite often being outmatched."
            },
            {
                icon: "🧬",
                title: "Pure-Blood Pride",
                description: "Raised to value his pure-blood heritage and uphold his family traditions."
            },
            {
                icon: "😶",
                title: "Inner Conflict",
                description: "Torn between his family’s expectations and his own sense of morality."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #1a3c2b 0%, #2e4d3a 25%, #3b5c47 50%, #1e2f23 75%, #16321b 100%)",
            accent: "#1ed760",
            headerBg: "rgba(20, 40, 24, 0.98)",
            cardBg: "rgba(34, 68, 52, 0.85)",
            imageBg: "rgba(20, 40, 24, 0.98)"
        }
    },

    Snape: {
        name: "Severus Snape",
        subtitle: "The Half-Blood Prince",
        heroTitle: "The Double Agent",
        heroText: [
            "Severus Snape, born January 9, 1960, was a gifted wizard known for his mastery of potions and his deep knowledge of the Dark Arts. He served as Potions Master, Head of Slytherin, and later Headmaster of Hogwarts.",
            "Behind his cold exterior lay a man driven by love and regret, whose loyalty shaped the fate of the wizarding world."
        ],
        heroImage: "https://i.pinimg.com/1200x/43/c1/d1/43c1d1113b72b08966d26b33b81e6b6b.jpg",
        stats: [
            {
                icon: "https://logos-world.net/wp-content/uploads/2022/02/Slytherin-Symbol.png",
                width: "320px",
                title: "Slytherin House",
                description: "Served as Head of Slytherin, guiding students with strict discipline and high expectations."
            },
            {
                icon: "https://png.pngtree.com/png-vector/20240805/ourmid/pngtree-fury-in-a-bottle-the-art-of-crafting-perfect-fire-potion-png-image_13389806.png",
                width: "150px",
                title: "Potion Mastery",
                description: "Renowned for his unique talent in potion-making and spell creation."
            },
            {
                icon: "https://static.vecteezy.com/system/resources/thumbnails/065/761/437/small/dark-doe-standing-isolated-on-transparent-background-free-png.png",
                width: "300px",
                title: "Doe Patronus",
                description: "His Patronus is a doe, showing his eternal love for Lily Potter."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/736x/a0/07/ec/a007ec93ea815f480607729f41c763ad.jpg",
            title: "Early Life & Education",
            text: [
                "Severus grew up in a troubled household, the son of a witch and a Muggle.",
                "At Hogwarts, he was sorted into Slytherin, where his passion for potions and the Dark Arts grew.",
                "His enduring love for Lily Evans defined his life, driving him to protect her son, Harry Potter, at all costs."
            ]
        },
        abilities: [
            {
                icon: "🧪",
                title: "Potion Making",
                description: "Created spells such as Sectumsempra and perfected advanced potions."
            },
            {
                icon: "🕵️",
                title: "Double Agent",
                description: "Balanced his role as Death Eater and secret ally of Dumbledore."
            },
            {
                icon: "🔮",
                title: "Occlumency",
                description: "Expert in protecting his mind from intrusion and reading others’ thoughts."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #1a3c2b 0%, #2e4d3a 25%, #3b5c47 50%, #1e2f23 75%, #16321b 100%)",
            accent: "#1ed760",
            headerBg: "rgba(20, 40, 24, 0.98)",
            cardBg: "rgba(34, 68, 52, 0.85)",
            imageBg: "rgba(20, 40, 24, 0.98)"
        }
    },

    TomRiddle: {
        name: "Tom Marvolo Riddle",
        subtitle: "Lord Voldemort",
        heroTitle: "The Dark Lord",
        heroText: [
            "Tom Marvolo Riddle, born December 31, 1926, rose from an orphanage to become the most feared dark wizard in history. Brilliant, charming, and ruthless, he transformed himself into Lord Voldemort.",
            "Obsessed with power and immortality, he created Horcruxes and sought to reshape the wizarding world in his image."
        ],
        heroImage: "https://i.pinimg.com/736x/4b/e1/cf/4be1cfcbef2761ae8433a7aa34510d46.jpg",
        stats: [
            {
                icon: "https://logos-world.net/wp-content/uploads/2022/02/Slytherin-Symbol.png",
                width: "320px",
                title: "Slytherin House",
                description: "Excelled as a model Slytherin, marked by ambition and cunning."
            },
            {
                icon: "https://static.vecteezy.com/system/resources/thumbnails/040/533/566/small_2x/ai-generated-snake-isolated-on-transparent-background-generative-ai-png.png",
                width: "150px",
                title: "Serpent",
                description: "Spoke the language of serpents, a rare ability inherited from Salazar Slytherin."
            },
            {
                icon: "https://harrypottershop.co.uk/cdn/shop/products/1254677_2A_0ab634e3-16ea-4794-9912-c4fdc345c92d.png?v=1679956200&width=416",
                width: "300px",
                title: "Horcrux Creator",
                description: "Split his soul into seven pieces to defy death."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/736x/6f/95/46/6f9546d665c3856a2091893e49a2cb14.jpg",
            title: "Early Life & Education",
            text: [
                "Born to Merope Gaunt and Tom Riddle Sr., he grew up in a Muggle orphanage.",
                "At Hogwarts, he excelled in every subject, hiding his darker ambitions.",
                "After graduation, he embraced the title Lord Voldemort, gathering followers and plunging the world into fear."
            ]
        },
        abilities: [
            {
                icon: "☠️",
                title: "Dark Arts Mastery",
                description: "Unmatched in curses, hexes, and the Killing Curse."
            },
            {
                icon: "🐍",
                title: "Parseltongue",
                description: "Used his rare gift to control snakes and terrify enemies."
            },
            {
                icon: "∞",
                title: "Immortality",
                description: "Achieved partial immortality through Horcruxes."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #1a3c2b 0%, #2e4d3a 25%, #3b5c47 50%, #1e2f23 75%, #16321b 100%)",
            accent: "#1ed760",
            headerBg: "rgba(20, 40, 24, 0.98)",
            cardBg: "rgba(34, 68, 52, 0.85)",
            imageBg: "rgba(20, 40, 24, 0.98)"
        }
    },

    Bellatrix: {
        name: "Bellatrix Lestrange",
        subtitle: "The Dark Lord’s Most Loyal",
        heroTitle: "The Fanatical Follower",
        heroText: [
            "Bellatrix Lestrange, born into the noble House of Black, became one of Voldemort’s most fanatical and dangerous followers.",
            "Known for her cruelty, loyalty, and brilliance in the Dark Arts, she was both feared and infamous in the wizarding world."
        ],
        heroImage: "https://i.pinimg.com/736x/0a/81/ae/0a81ae9013f181d9dad897cc0b6ff65d.jpg",
        stats: [
            {
                icon: "https://logos-world.net/wp-content/uploads/2022/02/Slytherin-Symbol.png",
                width: "320px",
                title: "Slytherin House",
                description: "Carried the ambition and pride of Slytherin to her extreme loyalty."
            },
            {
                icon: "https://images.seeklogo.com/logo-png/3/2/death-eater-dark-mark-logo-png_seeklogo-39273.png",
                width: "150px",
                title: "Death Eater",
                description: "One of Voldemort’s most trusted and ruthless lieutenants."
            },
            {
                icon: "https://static.wikia.nocookie.net/pathfinderkingmaker_gamepedia_en/images/5/53/DuelingSwordAldoriMasterwork3.png/revision/latest/thumbnail/width/360/height/360?cb=20230902130004",
                width: "300px",
                title: "Dueling Master",
                description: "Responsible for the death of Sirius Black and feared in battle."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/736x/95/fe/44/95fe44705488e8f5d128030e604ca786.jpg",
            title: "Early Life & Education",
            text: [
                "Bellatrix was born into the prestigious Black family, sharing its beliefs in blood purity.",
                "At Hogwarts, she was sorted into Slytherin and developed her devotion to dark magic.",
                "Her life became fully consumed by her loyalty to Voldemort, leading to her infamy and eventual downfall."
            ]
        },
        abilities: [
            {
                icon: "☠️",
                title: "Unforgivable Curses",
                description: "Mastered the Cruciatus Curse to inflict suffering."
            },
            {
                icon: "⚔️",
                title: "Dueling Prowess",
                description: "Considered one of the fiercest duelists of her era."
            },
            {
                icon: "🔥",
                title: "Fanatical Loyalty",
                description: "Followed Voldemort with unwavering devotion."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #1a3c2b 0%, #2e4d3a 25%, #3b5c47 50%, #1e2f23 75%, #16321b 100%)",
            accent: "#1ed760",
            headerBg: "rgba(20, 40, 24, 0.98)",
            cardBg: "rgba(34, 68, 52, 0.85)",
            imageBg: "rgba(20, 40, 24, 0.98)"
        }
    },

    Lucius: {
        name: "Lucius Malfoy",
        subtitle: "The Aristocrat",
        heroTitle: "The Influential Death Eater",
        heroText: [
            "Lucius Malfoy, father of Draco, was a wealthy pure-blood wizard with strong influence in both the Ministry and society.",
            "A devoted Death Eater in Voldemort’s first rise, his later years reflected a struggle between power and family loyalty."
        ],
        heroImage: "https://i.pinimg.com/736x/db/5b/19/db5b19bbaa866e622c915f14a406a82e.jpg",
        stats: [
            {
                icon: "https://logos-world.net/wp-content/uploads/2022/02/Slytherin-Symbol.png",
                width: "320px",
                title: "Slytherin House",
                description: "A proud Slytherin, upholding ambition and pure-blood tradition."
            },
            {
                icon: "https://png.pngtree.com/png-clipart/20240727/original/pngtree-a-white-peacock-with-feathers-png-image_15642254.png",
                width: "150px",
                title: "White Peacock Patronus",
                description: "Linked to his family symbol, the white peacock, representing pride."
            },
            {
                icon: "https://images.seeklogo.com/logo-png/3/2/death-eater-dark-mark-logo-png_seeklogo-39273.png",
                width: "300px",
                title: "Death Eater",
                description: "Served Voldemort, though fear and family led him to falter."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/1200x/69/7b/7f/697b7f304cc818c9c1d15b006838bcac.jpg",
            title: "Early Life & Education",
            text: [
                "Lucius was born into the affluent Malfoy family, inheriting great wealth and status.",
                "At Hogwarts, he was sorted into Slytherin, where he built connections with influential classmates.",
                "Although he supported Voldemort, his devotion to Narcissa and Draco eventually outweighed his ambitions."
            ]
        },
        abilities: [
            {
                icon: "🧠",
                title: "Manipulation",
                description: "Skilled in persuasion and political maneuvering."
            },
            {
                icon: "☠️",
                title: "Dark Arts",
                description: "Practiced curses in service of Voldemort."
            },
            {
                icon: "💰",
                title: "Wealth & Status",
                description: "Used fortune and aristocracy to maintain power."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #1a3c2b 0%, #2e4d3a 25%, #3b5c47 50%, #1e2f23 75%, #16321b 100%)",
            accent: "#1ed760",
            headerBg: "rgba(20, 40, 24, 0.98)",
            cardBg: "rgba(34, 68, 52, 0.85)",
            imageBg: "rgba(20, 40, 24, 0.98)"
        }
    },

    Slughorn: {
        name: "Horace Slughorn",
        subtitle: "The Master of Connections",
        heroTitle: "The Potion Professor",
        heroText: [
            "Horace Slughorn, born April 28, is a pure-blood wizard and one of the most influential professors in Hogwarts history. Known for his skill in potion-making and his ability to see talent in students, he served as Head of Slytherin House for many years.",
            "Though cautious by nature, Slughorn was never truly evil. His love for comfort and safety often guided his choices, but deep inside he had a good heart and the courage to return and stand against Voldemort."
        ],
        heroImage: "https://i.pinimg.com/1200x/a9/59/40/a95940e6f5690c1f0ff2aa674ffb7c35.jpg",
        stats: [
            {
                icon: "https://logos-world.net/wp-content/uploads/2022/02/Slytherin-Symbol.png",
                width: "320px",
                title: "Slytherin House",
                description: "Served as Head of Slytherin, guiding students with pride and teaching them ambition can be used for good."
            },
            {
                icon: "https://png.pngtree.com/png-vector/20240805/ourmid/pngtree-fury-in-a-bottle-the-art-of-crafting-perfect-fire-potion-png-image_13389806.png",
                width: "150px",
                title: "Potion Master",
                description: "Famous for his advanced knowledge of potions, including discovering new methods and recipes."
            },
            {
                icon: "https://png.pngtree.com/png-vector/20240228/ourmid/pngtree-beautiful-peacock-isolated-on-a-transparent-background-png-image_11882674.png",
                width: "300px",
                title: "Peacock Patronus",
                description: "His Patronus is believed to be a peacock, showing his pride and elegance."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/736x/9c/f4/77/9cf4773a80c36626e9bc103b737b93cb.jpg",
            title: "Life & Career",
            text: [
                "Horace Slughorn grew up in a pure-blood family but never shared the same extreme beliefs as others of his time. He valued talent, charm, and connections more than blood status.",
                "At Hogwarts, he became a Potions Master and later Head of Slytherin House. His teaching inspired many well-known witches and wizards, including Tom Riddle and Lily Evans.",
                "Though he once hid away in fear of Voldemort, he eventually returned to Hogwarts, joining the fight and proving his loyalty to the side of good."
            ]
        },
        abilities: [
            {
                icon: "🧪",
                title: "Advanced Potion-Making",
                description: "Created, improved, and mastered many complex potions, admired by students and colleagues alike."
            },
            {
                icon: "🤝",
                title: "Networking",
                description: "Skilled in making powerful connections, guiding talented students and keeping strong allies."
            },
            {
                icon: "🛡️",
                title: "Courage in the End",
                description: "Though fearful by nature, he showed bravery when it truly mattered, fighting in the Battle of Hogwarts."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #1a3c2b 0%, #2e4d3a 25%, #3b5c47 50%, #1e2f23 75%, #16321b 100%)",
            accent: "#1ed760",
            headerBg: "rgba(20, 40, 24, 0.98)",
            cardBg: "rgba(34, 68, 52, 0.85)",
            imageBg: "rgba(20, 40, 24, 0.98)"
        }
    },
    /*Hufflepuff Characters*/
    Cedric: {
        name: "Cedric Diggory",
        subtitle: "Hufflepuff Champion",
        heroTitle: "The True Hogwarts Champion",
        heroText: [
            "Cedric Diggory, born in 1977, was an exceptionally talented and kind-hearted wizard. A proud member of Hufflepuff House, he was admired for his fairness, loyalty, and humility.",
            "Best known as Hogwarts' Triwizard Champion, Cedric represented the values of courage, integrity, and teamwork until his tragic death during the final task of the tournament."
        ],
        heroImage: "https://i.pinimg.com/736x/14/e2/eb/14e2eb7ed1b21e8655b38b8e53697bf7.jpg",
        stats: [
            {
                icon: "https://contentful.harrypotter.com/usf1vwtuqyxm/6sANCCupOlmaeD1XcWhaD/b5250d0f73e04bc8679d3c9f1b36f85e/hufflepuff-logo-small-transparent.png",
                width: "320px",
                title: "Hufflepuff House",
                description: "A loyal and hardworking student, Cedric was a true embodiment of Hufflepuff values."
            },
            {
                icon: "https://cdn2.iconfinder.com/data/icons/harry-potter-colour-collection/60/27_-_Harry_Potter_-_Colour_-_Triwizard_Cup-512.png",
                width: "150px",
                title: "Triwizard Champion",
                description: "Chosen as Hogwarts' representative in the Triwizard Tournament, competing with honor and bravery."
            },
            {
                icon: "https://www.pngarts.com/files/5/Harry-Potter-Quidditch-Free-PNG-Image.png",
                width: "300px",
                title: "Quidditch Captain",
                description: "Captain and Seeker of the Hufflepuff Quidditch team, known for his excellent flying skills."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/736x/60/bb/07/60bb070de140c0cf673c410b9a787fe0.jpg",
            title: "Early Life & Education",
            text: [
                "Cedric Diggory was born to a loving and respectable family, instilled with values of fairness, diligence, and responsibility from an early age. His upbringing emphasized integrity and respect for others, laying a solid moral foundation.",
                "He attended Hogwarts, sorted into Hufflepuff, where he quickly distinguished himself in both academics and Quidditch. Cedric’s natural talent for leadership and his calm, balanced personality earned him respect from classmates and teachers alike.",
                "Throughout his Hogwarts years, Cedric cultivated excellence in magic and sportsmanship, with his education nurturing a strong sense of honor, perseverance, and commitment to helping others. These qualities would make him a celebrated Triwizard Champion and a remembered hero."
            ]
        },
        abilities: [
            {
                icon: "⚡",
                title: "Skilled Duelist",
                description: "Proved himself in the Triwizard Tournament with advanced spellwork and quick thinking."
            },
            {
                icon: "🧭",
                title: "Leadership & Fairness",
                description: "Respected leader who valued fairness above all, treating even rivals with kindness."
            },
            {
                icon: "✨",
                title: "Transfiguration & Charms",
                description: "Excelled in Transfiguration and Charms, showcasing strong magical versatility."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #271e09ff 0%, #745508ff 25%, #5e4c02ff 50%,  75%, #7A5C00 100%)",
            accent: "#f5f11bdf",
            headerBg: "rgba(87, 64, 1, 0.98)",
            cardBg: "rgba(134, 100, 5, 0.98)",
            imageBg: "rgba(78, 58, 2, 0.98)"
        },
    },

    Newt: {
        name: "Newt Scamander",
        subtitle: "Hufflepuff Wizard and Magizoologist",
        heroTitle: "Hogwarts Alumnus and Magical Creature Enthusiast",
        heroText: [
            "Newton Scamander, born in 1897, was a Hufflepuff student at Hogwarts known for his fascination with magical creatures.",
            "He dedicated his life to the study and protection of magical beasts, traveling extensively to learn about them and ensure their safety in the wizarding world."

        ],
        heroImage: "https://i.pinimg.com/1200x/9d/bf/f7/9dbff7ac1a8c76597e981bbec009e90e.jpg",
        stats: [
            {
                icon: "https://contentful.harrypotter.com/usf1vwtuqyxm/6sANCCupOlmaeD1XcWhaD/b5250d0f73e04bc8679d3c9f1b36f85e/hufflepuff-logo-small-transparent.png",
                width: "320px",
                title: "Hufflepuff House",
                description: "Sorted into Hufflepuff during his years at Hogwarts, embodying loyalty, patience, and kindness."
            },
            {
                icon: "https://i.ibb.co/k6QHwSxT/harry-potter-prequel-ginny-weasley-james-potter-magical-creatures-in-harry-potter-png-favpng-4-X7-LG.png",
                width: "150px",
                title: "Magical Creature Explorer",
                description: "Dedicated his life to studying, protecting, and educating others about magical creatures."
            },
            {
                icon: "https://c1-ebgames.eb-cdn.com.au/merchandising/images/packshots/35ddaccc49b343d0bcb1ab82f925c80e_Large.png",
                width: "300px",
                title: "Innovative Wizard",
                description: "Used his knowledge of magical creatures and spells creatively to solve problems and protect both humans and beasts."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/736x/5f/b0/07/5fb0076ec27ec6916d532b1c6cde4558.jpg",
            title: "Early Life & Education",
            text: [
                "Newt Scamander was born in 1897 in England. From a young age, he showed fascination with magical creatures, encouraged by his family’s interest in magical beasts.",
                "At Hogwarts, Newt was sorted into Hufflepuff House. His passion for magical creatures sometimes caused trouble, but he always demonstrated care and responsibility.",
                "After Hogwarts, Newt traveled extensively to study and protect magical creatures, becoming a respected figure in the wizarding world for his dedication and knowledge."
            ]
        },
        abilities: [
            {
                icon: "🦉",
                title: "Magical Creature Expertise",
                description: "Possesses extensive knowledge of magical species, their habitats, and behaviors."
            },
            {
                icon: "🌍",
                title: "World Traveler",
                description: "Explored the wizarding world to observe and safeguard magical creatures in their natural habitats."
            },
            {
                icon: "🧩",
                title: "Problem Solver",
                description: "Uses creative magic and quick thinking to protect magical creatures and humans alike."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #271e09ff 0%, #745508ff 25%, #5e4c02ff 50%,  75%, #7A5C00 100%)",
            accent: "#f5f11bdf",
            headerBg: "rgba(87, 64, 1, 0.98)",
            cardBg: "rgba(134, 100, 5, 0.98)",
            imageBg: "rgba(78, 58, 2, 0.98)"
        },
    },
    Nymphadora: {
        name: "Nymphadora Tonks",
        subtitle: "Metamorphmagus Auror",
        heroTitle: "Brave Order of the Phoenix Member",
        heroText: [
        "Nymphadora Tonks, born in 1973, was a talented witch known for her unique ability as a Metamorphmagus, allowing her to change her appearance at will.",
        "A proud Hufflepuff alumna and Auror, Tonks fought valiantly as a member of the Order of the Phoenix during the Second Wizarding War, remembered for her bravery, humor, and sacrifice."
        ],
        heroImage: "https://i.pinimg.com/736x/4d/13/4a/4d134a4ab02f2f4618dbaf0c85a7f938.jpg",
        stats: [
            {
                icon: "https://contentful.harrypotter.com/usf1vwtuqyxm/6sANCCupOlmaeD1XcWhaD/b5250d0f73e04bc8679d3c9f1b36f85e/hufflepuff-logo-small-transparent.png",
                width: "320px",
                title: "Hufflepuff Alumna",
                description: "Sorted into Hufflepuff House, Tonks embodied loyalty, fairness, and kindness during her Hogwarts years."
            },
            {
                icon: "https://i.ibb.co/0j96fr66/imgbin-paper-cho-chang-harry-potter-scroll-parchment-poster-Su8-Cut-U28cv-Bn-Ut6-Zz9-B3-Q5-Y4-t-remo.png",
                width: "150px",
                title: "Metamorphmagus",
                description: "Born with the rare ability to change her appearance at will, often using it to entertain and aid others."
            },
            {
                icon: "https://i.ibb.co/XrS3XGZw/images-removebg-preview.png",
                width: "280px",
                title: "Auror & Order Member",
                description: "Served as a Ministry Auror and fought alongside the Order of the Phoenix against Voldemort’s forces."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/736x/5c/61/d9/5c61d9bcf4b73f47127e4fe81e12cd85.jpg",
            title: "Life & Legacy",
            text: [
            "Nymphadora Tonks was born in 1973 to Ted Tonks, a Muggle-born wizard, and Andromeda Black, a pure-blood witch. She inherited a rare gift as a Metamorphmagus.",
            "She attended Hogwarts School of Witchcraft and Wizardry, where she was sorted into Hufflepuff House, showing her loyalty, humor, and courage.",
            "After graduation, Tonks trained as an Auror and later joined the Order of the Phoenix, where she fought bravely in the Second Wizarding War. She married Remus Lupin, and together they had a son, Teddy Lupin. Tragically, Tonks gave her life in the Battle of Hogwarts, remembered as a hero."
        
            ]
        },
        abilities: [
            {
                icon: "🎭",
                title: "Shape-Shifting",
                description: "Used her Metamorphmagus powers for both combat and comic relief, adapting to any situation."
            },
            {
                icon: "🛡️",
                title: "Auror Training",
                description: "Skilled in advanced dueling, concealment, and defensive spells as part of her Auror career."
            },
            {
                icon: "⚔️",
                title: "Order of the Phoenix",
                description: "Dedicated member who risked her life in the fight against Voldemort and his Death Eaters."
            }
        ],

        theme: {
            background: "linear-gradient(135deg, #271e09ff 0%, #745508ff 25%, #5e4c02ff 50%,  75%, #7A5C00 100%)",
            accent: "#f5f11bdf",
            headerBg: "rgba(87, 64, 1, 0.98)",
            cardBg: "rgba(134, 100, 5, 0.98)",
            imageBg: "rgba(78, 58, 2, 0.98)"
        },
    },

    Hannah: {
        name: "Hannah Abbott",
        subtitle: "Hufflepuff Witch",
        heroTitle: "Hogwarts Student and Loyal Friend",
        heroText: [
            "Hannah Abbott was a Hufflepuff student at Hogwarts known for her loyalty and kindness. She participated in Dumbledore's Army and contributed to the fight against Voldemort.",
            "Though not widely known for dueling prowess, Hannah's courage and reliability made her a valued member of her house and the wizarding community."

        ],
        heroImage: "https://i.pinimg.com/1200x/ee/a2/2b/eea22b8d7b0fbd853f15e7e3596bdfc1.jpg",
        stats: [
            {
                icon: "https://contentful.harrypotter.com/usf1vwtuqyxm/6sANCCupOlmaeD1XcWhaD/b5250d0f73e04bc8679d3c9f1b36f85e/hufflepuff-logo-small-transparent.png",
                width: "320px",
                title: "Hufflepuff House",
                description: "Sorted into Hufflepuff, embodying loyalty, kindness, and patience."
            },
            {
                icon: "https://cdn-icons-png.flaticon.com/512/6302/6302694.png",
                width: "150px",
                title: "Loyal Supporter",
                description: "Active member of Dumbledore's Army, supporting friends and fighting against dark forces."
            },
            {
                icon: "https://cdn-icons-png.flaticon.com/512/5349/5349151.png",
                width: "300px",
                title: "Community Minded",
                description: "Contributed to the well-being of Hogwarts and her housemates, always dependable and kind."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/1200x/85/6a/9c/856a9ca597646740eac4161c3bc4aaf8.jpg",
            title: "Early Life & Education",
            text: [
                "Hannah Abbott grew up in a warm and supportive environment, developing a gentle and considerate nature from a young age. Her family encouraged kindness, responsibility, and diligence, which shaped her approach to learning and social interaction.",
                "At Hogwarts, she was sorted into Hufflepuff House, where she excelled in cooperative work, practical spells, and careful study. She quickly earned a reputation for being dependable and supportive of her peers.",
                "Her education focused on defensive magic, collaboration, and applied magical knowledge. This prepared her to contribute actively to Dumbledore’s Army and to assist others effectively, becoming a reliable presence in both her house and the wider wizarding community."
            ]
        },
        abilities: [
            {
                icon: "🌟",
                title: "Reliable Witch",
                description: "Consistently dependable in both magical tasks and supporting her friends."
            },
            {
                icon: "👥",
                title: "Team Player",
                description: "Worked well in group settings, such as Dumbledore's Army, showing loyalty and courage."
            },
            {
                icon: "🏠",
                title: "Community Oriented",
                description: "Cared for the magical community and helped maintain safe spaces for witches and wizards."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #271e09ff 0%, #745508ff 25%, #5e4c02ff 50%,  75%, #7A5C00 100%)",
            accent: "#f5f11bdf",
            headerBg: "rgba(87, 64, 1, 0.98)",
            cardBg: "rgba(134, 100, 5, 0.98)",
            imageBg: "rgba(78, 58, 2, 0.98)"
        },
    },

    Susan: {
        name: "Susan Bones",
        subtitle: "Hufflepuff Student",
        heroTitle: "Member of Dumbledore's Army",
        heroText: [
            "Susan Bones, a student in Hufflepuff House, came from the Bones family, one of the wizarding families heavily affected by Voldemort’s attacks. Despite her losses, she remained resilient and kind-hearted.",
            "She later joined Dumbledore's Army, training in defensive spells under Harry Potter's guidance to prepare for the battles ahead."
        ],
        heroImage: "https://i.pinimg.com/1200x/69/66/43/696643f04cf67a0c560330e8312dc645.jpg",
        stats: [
            {
                icon: "https://contentful.harrypotter.com/usf1vwtuqyxm/6sANCCupOlmaeD1XcWhaD/b5250d0f73e04bc8679d3c9f1b36f85e/hufflepuff-logo-small-transparent.png",
                width: "320px",
                title: "Hufflepuff House",
                description: "Known for loyalty, hard work, and kindness, Susan proudly represented Hufflepuff values."
            },
            {
                icon: "https://cdn-icons-png.flaticon.com/512/1504/1504273.png",
                width: "150px",
                title: "Family Legacy",
                description: "A member of the Bones family, who suffered greatly during Voldemort's rise to power."
            },
            {
                icon: "https://i.ibb.co/Xh62ZS5/images-removebg-preview.png",
                width: "280px",
                title: "Courageous Student",
                description: "Chose to stand and fight by joining Dumbledore's Army at Hogwarts."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/736x/b5/f7/02/b5f70282898f73ab57fd56e2545f9371.jpg",
            title: "Early Life & Hogwarts",
            text: [
                "Susan Bones grew up in a family deeply committed to law, justice, and the magical community. From an early age, she was taught to value fairness, ethical conduct, and responsibility, forming the foundation of her character.",
                "She attended Hogwarts, sorted into Hufflepuff House, where she quickly demonstrated intelligence, empathy, and diligence. Her natural inclination toward justice and ethical behavior shaped her relationships and academic achievements.",
                "Her magical education emphasized defensive spells, teamwork, and moral decision-making. These experiences prepared her to stand against injustice, join Dumbledore’s Army, and maintain a principled approach to the challenges she faced during Voldemort’s return."
            ]
        },
        abilities: [
            {
                icon: "🛡️",
                title: "Defensive Magic",
                description: "Trained in Defense Against the Dark Arts with Dumbledore's Army under Harry Potter's guidance."
            },
            {
                icon: "🧡",
                title: "Resilience",
                description: "Overcame personal tragedy and loss, continuing to stand strong against Voldemort's forces."
            },
            {
                icon: "👥",
                title: "Loyal Ally",
                description: "A dependable and supportive member of both Hufflepuff House and Dumbledore's Army."
            }
        ],

        theme: {
            background: "linear-gradient(135deg, #271e09ff 0%, #745508ff 25%, #5e4c02ff 50%,  75%, #7A5C00 100%)",
            accent: "#f5f11bdf",
            headerBg: "rgba(87, 64, 1, 0.98)",
            cardBg: "rgba(134, 100, 5, 0.98)",
            imageBg: "rgba(78, 58, 2, 0.98)"
        },
    },

    Helga: {
        name: "Helga Hufflepuff",
        subtitle: "Founder of Hufflepuff House",
        heroTitle: "The Kind and Loyal Founder",
        heroText: [
            "Helga Hufflepuff, one of the four founders of Hogwarts School of Witchcraft and Wizardry, was renowned for her fairness, kindness, and inclusive nature.",
            "She valued loyalty, hard work, and humility, welcoming students of all abilities into her house and treating them with equal respect."
        ],
        heroImage: "https://i.pinimg.com/736x/62/ad/8d/62ad8d0dcc58cba3cff18ace0f44b668.jpg",
        stats: [
            {
                icon: "https://contentful.harrypotter.com/usf1vwtuqyxm/6sANCCupOlmaeD1XcWhaD/b5250d0f73e04bc8679d3c9f1b36f85e/hufflepuff-logo-small-transparent.png",
                width: "320px",
                title: "House Founder",
                description: "Founded Hufflepuff House, embracing students for their dedication, loyalty, and fairness."
            },
            {
                icon: "https://cdn-icons-png.flaticon.com/512/3076/3076994.png",
                width: "150px",
                title: "Magical Cookery",
                description: "Known for her remarkable magical recipes and the enchanted feasts of Hogwarts."
            },
            {
                icon: "https://static.thenounproject.com/png/1649033-200.png",
                width: "280px",
                title: "Loyal & Kind-Hearted",
                description: "Celebrated for her inclusive philosophy, treating all students with kindness and fairness."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/736x/f7/0b/b3/f70bb38c2349c1d396db1214acbab336.jpg",
            title: "Life & Legacy",
            text: [
                "Helga Hufflepuff grew up in the medieval era, demonstrating generosity, inclusivity, and a natural affinity for magic from an early age. She valued fairness, patience, and practical skills that could aid all students.",
                "Her early learning emphasized ethical use of magic, cooperation, and nurturing abilities. Even before formal education, she developed a reputation for kindness and wisdom that guided her interactions with others.",
                "Later, as co-founder of Hogwarts, she established Hufflepuff House and instilled principles of loyalty, equality, and diligence. Her teachings and magical innovations left a lasting impact on generations of witches and wizards."
            ]
        },
        abilities: [
            {
                icon: "🍲",
                title: "Enchanting Cook",
                description: "Created many magical recipes and charms used in Hogwarts feasts, some still in use today."
            },
            {
                icon: "🤝",
                title: "Inclusive Vision",
                description: "Welcomed students of all backgrounds, abilities, and skills into her house."
            },
            {
                icon: "🌿",
                title: "Magical Herbology",
                description: "Special affinity for plants and herbs, incorporating them into her magic and teaching."
            }
        ],

        theme: {
            background: "linear-gradient(135deg, #271e09ff 0%, #745508ff 25%, #5e4c02ff 50%,  75%, #7A5C00 100%)",
            accent: "#f5f11bdf",
            headerBg: "rgba(87, 64, 1, 0.98)",
            cardBg: "rgba(134, 100, 5, 0.98)",
            imageBg: "rgba(78, 58, 2, 0.98)"
        },
    },

    Ernie: {
        name: "Ernie Macmillan",
        subtitle: "Hufflepuff Student & Dumbledore's Army Member",
        heroTitle: "Loyal Hufflepuff and Brave Defender",
        heroText: [
            "Ernest 'Ernie' Macmillan, born in 1980, was a pure-blood wizard sorted into Hufflepuff House at Hogwarts.",
            "Known for his loyalty, fairness, and a touch of pompous pride, Ernie later proved himself as a courageous member of Dumbledore's Army and fought in the Battle of Hogwarts."
        ],
        heroImage: "https://i.pinimg.com/736x/3f/d6/42/3fd642b27848fa84fa8ef150af9b238e.jpg",
        stats: [
            {
                icon: "https://contentful.harrypotter.com/usf1vwtuqyxm/6sANCCupOlmaeD1XcWhaD/b5250d0f73e04bc8679d3c9f1b36f85e/hufflepuff-logo-small-transparent.png",
                width: "300px",
                title: "Hufflepuff House",
                description: "A proud Hufflepuff, embodying loyalty, fairness, and determination throughout his Hogwarts years."
            },
            {
                icon: "https://i.ibb.co/xKpDzFRP/18775374-hi-removebg-preview.png",
                width: "150px",
                title: "Dumbledore's Army",
                description: "Joined Harry Potter's secret group to practice defensive spells during Umbridge's reign."
            },
            {
                icon: "https://i.ibb.co/zWrcpG6L/images-1-removebg-preview.png",
                width: "150px",
                title: "Battle of Hogwarts",
                description: "Fought bravely alongside fellow students, staff, and the Order of the Phoenix in 1998."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/1200x/39/c3/5e/39c35eab18e8f982031d22e4d1ded3e7.jpg",
            title: "Life & Legacy",
            text: [
                "Ernie Macmillan was born into a proud pure-blood family, instilled with a sense of discipline, loyalty, and responsibility from early childhood. These values shaped both his personal character and his approach to learning.",
                "At Hogwarts, he was sorted into Hufflepuff House, where he quickly gained recognition for his dedication, leadership as Prefect, and participation in house and school activities. He developed strong defensive skills, practical magic, and teamwork abilities.",
                "His education and experiences prepared him for active service in Dumbledore’s Army and for the battles that would follow. Through courage, commitment, and reliability, Ernie became a respected and valued defender of his peers and the wizarding community."
            ]
        },
        abilities: [
            {
                icon: "⚡",
                title: "Defensive Magic",
                description: "Learned advanced defensive spells as part of Dumbledore's Army."
            },
            {
                icon: "🎓",
                title: "Prefect",
                description: "Served as a Hufflepuff Prefect, trusted with responsibility and leadership."
            },
            {
                icon: "⚔️",
                title: "Courage in Battle",
                description: "Stood against Voldemort's forces during the Battle of Hogwarts."
            }
        ],

        theme: {
            background: "linear-gradient(135deg, #271e09ff 0%, #745508ff 25%, #5e4c02ff 50%,  75%, #7A5C00 100%)",
            accent: "#f5f11bdf",
            headerBg: "rgba(87, 64, 1, 0.98)",
            cardBg: "rgba(134, 100, 5, 0.98)",
            imageBg: "rgba(78, 58, 2, 0.98)"
        },
    },

    /*Ravenclaw Characters*/
    Luna: {
        name: "Luna Lovegood",
        subtitle: "The Quirky Ravenclaw",
        heroTitle: "The Dreamer Who Believed",
        heroText: [
            "Luna Lovegood, born February 13, 1981, is admired for her unique perspective, honesty, and unshakable individuality. Though often called eccentric, Luna's wisdom and courage earned her respect among friends and allies alike.",
            "Her journey at Hogwarts and beyond reflected loyalty, kindness, and the belief that staying true to oneself is the greatest kind of magic."
        ],
        heroImage: "https://i.pinimg.com/736x/5c/9e/c6/5c9ec66b16d751da88cbaba70ac04aed.jpg",
        stats: [
            {
                icon: "https://noblecollection.co.uk/wp-content/uploads/2024/01/Luna-Lovegood-Wand-990x990.png",
                title: "Luna's Wand",
                description: "Luna's wand, crafted from unknown wood and core, was a loyal magical companion that reflected her gentle yet powerful nature."
            },
            {
                icon: "https://harrypottershop.com/cdn/shop/products/PL00010272_4.png?v=1755162196&width=1445",
                title: "Spectrespecs",
                description: "Luna was often seen wearing her quirky Spectrespecs, showing her unique personality and open-minded view of the world."
            },
            {
                icon: "https://hogwartslegacy.wiki.fextralife.com/file/Hogwarts-Legacy/thestral_mount_pre_order_dlc_fextralife_wiki_guide2.png",
                title: "Seeing Thestrals",
                description: "Luna could see Thestrals, magical creatures invisible to most, symbolizing her acceptance of loss and deeper understanding of life and death."
            }
        ],
        biography: {
            image: "https://upload.wikimedia.org/wikipedia/tr/d/d3/Luna_Lovegood_film.jpg",
            title: "Early Life & Education",
            text: [
                "Luna Lovegood was the only child of Xenophilius and Pandora Lovegood. After her mother's tragic death, she was raised by her father, editor of The Quibbler, whose influence shaped her curious and imaginative nature.",
                "At Hogwarts in the 1990s, she was sorted into Ravenclaw House. Though often teased for her eccentric views and dreamy personality, Luna stayed true to herself and gradually earned respect for her honesty and insight.",
                "During the Second Wizarding War, she joined Dumbledore's Army and fought in the Battle of Hogwarts, standing loyally with Harry and his friends until the very end."
            ]
        },
        abilities: [
            {
                icon: "🌙",
                title: "Unique Perspective",
                description: "Luna sees the world differently, offering insights that others overlook and reminding everyone to keep an open mind."
            },
            {
                icon: "🦉",
                title: "Knowledge of Magical Creatures",
                description: "She has a deep fascination with magical creatures, both real and mythical, and an impressive knowledge of their lore."
            },
            {
                icon: "💙",
                title: "Empathy & Loyalty",
                description: "Luna's compassion and fierce loyalty made her an irreplaceable friend, inspiring courage and self-acceptance in others."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #1f2974ff 0%, #0c0d63ff 25%, #020158ff 50%,  75%, #0c013eff 100%)",
            accent: "#1b79f5df",
            headerBg: "rgba(1, 7, 66, 0.98)",
            cardBg: "rgba(3, 32, 77, 0.98)",
            imageBg: "rgba(2, 13, 78, 0.98)"
        },
    },

    Chang: {
        name: "Cho Chang",
        subtitle: "The Graceful Ravenclaw",
        heroTitle: "The Heart of Compassion",
        heroText: [
            "Cho Chang, born in 1979 or 1980, was known for her intelligence, kindness, and graceful presence at Hogwarts. As a talented Seeker for the Ravenclaw Quidditch team, she earned admiration from many of her peers.",
            "Though she faced personal loss and emotional struggles during the Second Wizarding War, Cho remained courageous and true to her values."
        ],
        heroImage: "https://i.pinimg.com/1200x/82/48/7f/82487f98755e4a73a73b27550cca3636.jpg",
        stats: [
            {
                icon: "https://noblecollection.co.uk/wp-content/uploads/2018/07/Cho-Chang-Wand-1536x1536.png",
                title: "Cho's Wand",
                description: "Her wand, slender and elegant, mirrored Cho's graceful magic and inner strength, supporting her through both battles and personal trials."
            },
            {
                icon: "https://contentful.harrypotter.com/usf1vwtuqyxm/4FN7FIalnDHxVFuWHBQhQ4/fa0c3ea1986bd5672c39fec79cba0e67/2993423753-WhiteSwan.png",
                title: "Swan Patronus",
                description: "Her Patronus, a swan, reflects grace, beauty, and love — qualities Cho carried throughout her journey."
            },
            {
                icon: "https://www.clipartmax.com/png/full/269-2698222_harry-potter-comet-260.png",
                title: "Comet 260",
                description: "Cho Chang's exceptional talent on the Comet 260 made her one of the best fliers at Hogwarts, combining speed, agility, and precision as a Seeker for Ravenclaw."
            }
        ],
        biography: {
            image: "https://contentful.harrypotter.com/usf1vwtuqyxm/6XLW5foAKY2Z3ElA052ABy/1919228a1ec58c07645dffab801b6f3d/HP-F5-order-of-the-phoenix-cho-chang-da-wand-concentrate-web-landscape?q=75&fm=webp&w=914",
            title: "Early Life & Education",
            text: [
                "Cho Chang was a pure-blood or half-blood witch who attended Hogwarts School of Witchcraft and Wizardry in the 1990s. Sorted into Ravenclaw House, she was admired for her intelligence, grace, and warm personality, which made her well-liked among classmates.",
                "She became the Seeker for the Ravenclaw Quidditch team, where her speed and determination brought her both success and popularity. Outside the pitch, Cho balanced her studies and friendships, gaining a reputation as a loyal and kind-hearted student.",
                "Though she endured grief after Cedric Diggory's death, Cho remained strong and later joined Dumbledore's Army, standing bravely with her peers against Voldemort’s forces."
            ]
        },
        abilities: [
            {
                icon: "🏹",
                title: "Quidditch Talent",
                description: "As Seeker for Ravenclaw, Cho demonstrated sharp reflexes, speed, and focus in every match."
            },
            {
                icon: "💫",
                title: "Grace & Charisma",
                description: "Her elegance and kindness left a lasting impression on those around her, inspiring both friends and admirers."
            },
            {
                icon: "🤍",
                title: "Courage in Adversity",
                description: "Even when faced with loss and emotional hardship, Cho showed courage and remained loyal to the fight against evil."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #1f2974ff 0%, #0c0d63ff 25%, #020158ff 50%,  75%, #0c013eff 100%)",
            accent: "#1b79f5df",
            headerBg: "rgba(1, 7, 66, 0.98)",
            cardBg: "rgba(3, 32, 77, 0.98)",
            imageBg: "rgba(2, 13, 78, 0.98)"
        },
    },

    Gilderoy: {
        name: "Gilderoy Lockhart",
        subtitle: "The Charming Showman",
        heroTitle: "The Master of Self-Promotion",
        heroText: [
            "Gilderoy Lockhart, born on January 26, was a Ravenclaw wizard best known for his flamboyant personality, bestselling autobiographical books, and his short-lived career as a Defense Against the Dark Arts professor.",
            "Though celebrated by many for his supposed heroic deeds, Lockhart's fame was built on deception and exaggeration. His downfall came at Hogwarts when his true nature was revealed."
        ],
        heroImage: "https://i.pinimg.com/736x/17/b5/9f/17b59fe3dd8ccbd26e9abeff5ce7dbde.jpg",
        stats: [
            {
                icon: "https://noblecollection.co.uk/wp-content/uploads/2023/10/Professor-Gilderoy-Lockharts-Wand-990x990.png",
                title: "Lockhart's Wand",
                description: "A cherry wood wand with dragon heartstring core, used mostly to cast Memory Charms on others to claim credit for their deeds."
            },
            {
                icon: "https://mondomago.it/wp-content/uploads/2024/08/MAGICAL-ME.png",
                title: "Magical Me",
                description: "Lockhart's autobiography detailing his supposed heroic exploits, which he often exaggerates for fame."
            },
            {
                icon: "https://mondomago.it/wp-content/uploads/2024/08/GUIDE-TO-HOUSETOLD-PESTS-416x416.png",
                title: "Guide to Household Pests",
                description: "Lockhart's illustrated guide on identifying and managing magical pests in the wizarding household, full of his typical flamboyant writing style."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/1200x/20/2b/47/202b477072ff3fc7f15a111e6e6a1665.jpg",
            title: "Early Life & Education",
            text: ["Gilderoy Lockhart attended Hogwarts School of Witchcraft and Wizardry during the mid-20th century, where he was sorted into Ravenclaw House. Though intelligent and talented, he was more interested in admiration and recognition than in genuine learning.",
                "After leaving Hogwarts, Lockhart eagerly pursued fame through his books, lectures, and public appearances. Instead of performing heroic deeds himself, he stole the accomplishments of other witches and wizards, using powerful Memory Charms to erase their recollections and claim the credit as his own.",
                "His deception was exposed during the Chamber of Secrets crisis, when a failed Memory Charm left him with lasting amnesia. Despite this downfall, he remained one of Ravenclaw's most infamous figures."]
        },
        abilities: [
            {
                icon: "📚",
                title: "Skilled Writer",
                description: "Though his stories were false, Lockhart had a talent for captivating writing and showmanship."
            },
            {
                icon: "✨",
                title: "Charisma & Charm",
                description: "Lockhart's dazzling smile and confidence earned him popularity, especially among admirers and readers."
            },
            {
                icon: "🧠",
                title: "Memory Charms",
                description: "Lockhart specialized in Memory Charms, using them to steal credit for others' achievements — though overconfidence caused his undoing."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #1f2974ff 0%, #0c0d63ff 25%, #020158ff 50%,  75%, #0c013eff 100%)",
            accent: "#1b79f5df",
            headerBg: "rgba(1, 7, 66, 0.98)",
            cardBg: "rgba(3, 32, 77, 0.98)",
            imageBg: "rgba(2, 13, 78, 0.98)"
        },
    },

    Rowena: {
        name: "Rowena Ravenclaw",
        subtitle: "The Wise Founder",
        heroTitle: "The Brilliance of Ravenclaw",
        heroText: [
            "Rowena Ravenclaw, one of the four founders of Hogwarts School of Witchcraft and Wizardry, is remembered for her intelligence, creativity, and pursuit of wisdom above all else.",
            "Her legacy lives on through Ravenclaw House, which values wit, learning, and originality — inspiring generations of witches and wizards to embrace the power of knowledge."
        ],
        heroImage: "https://i.pinimg.com/236x/3c/9b/ed/3c9bed40f83097fe7760befcdbe5d31d.jpg",
        stats: [
            {
                icon: "https://noblecollection.co.uk/wp-content/uploads/2018/07/Ravenclaw-Crest-Wall-Art-1536x1536.png",
                title: "Rowena Ravenclaw House Crest",
                description: "The emblem of Ravenclaw House, symbolizing wisdom, learning, and creativity."
            },
            {
                icon: "https://noblecollection.co.uk/wp-content/uploads/2018/07/Ravenclaw-Diadem-1536x1536.png",
                title: "Ravenclaw Diadem",
                description: "An ancient magical diadem created by Rowena Ravenclaw, enhancing the wisdom and insight of its wearer. It symbolizes her legacy and the ideals of Ravenclaw House."
            },
            {
                icon: "https://mondomago.it/wp-content/uploads/2022/04/BANDIERA-R-scaled.jpg",
                title: "Ravenclaw Banner",
                description: "A symbol of Ravenclaw house, representing wisdom, intelligence, and creativity. Often displayed in the common room and during Quidditch matches to honor the house's identity and pride."
            }
        ],
        biography: {
            image: "https://pm1.aminoapps.com/6448/15a2ca00cb5834ab7cdeb25cf5e63ad264b6fff4_00.jpg",
            title: "Early Life & Legacy",
            text: [
                "Rowena Ravenclaw was born in medieval Scotland or Ireland and quickly gained a reputation as one of the most brilliant and wise witches of her era. Her sharp intellect and creative mind made her a legendary figure among magical scholars.",
                "With a vision to create a school where young witches and wizards could cultivate their magical talents, she collaborated with three other great magical figures to found Hogwarts School of Witchcraft and Wizardry. Her innovative ideas helped shape the curriculum and values that still define the school today.",
                "Her treasured diadem, symbolizing her lifelong pursuit of knowledge, was stolen by her daughter Helena, causing Rowena immense sorrow. She eventually died of a broken heart, yet her legacy endures through Ravenclaw House, which continues to honor her ideals of wisdom, learning, and curiosity."
            ]
        },
        biography: {
            image: "https://pm1.aminoapps.com/6448/15a2ca00cb5834ab7cdeb25cf5e63ad264b6fff4_00.jpg",
            title: "Early Life & Legacy",
            text: [
                "Rowena Ravenclaw was born in medieval Scotland or Ireland and quickly gained a reputation as one of the most brilliant and wise witches of her era. Her sharp intellect and creative mind made her a legendary figure among magical scholars.",
                "With a vision to create a school where young witches and wizards could cultivate their magical talents, she collaborated with three other great magical figures to found Hogwarts School of Witchcraft and Wizardry. Her innovative ideas helped shape the curriculum and values that still define the school today.",
                "Her treasured diadem, symbolizing her lifelong pursuit of knowledge, was stolen by her daughter Helena, causing Rowena immense sorrow. She eventually died of a broken heart, yet her legacy endures through Ravenclaw House, which continues to honor her ideals of wisdom, learning, and curiosity."
            ]
        },
        abilities: [
            {
                icon: "📖",
                title: "Exceptional Intelligence",
                description: "Rowena was celebrated for her unmatched wisdom and creativity, which became the foundation of her House's values."
            },
            {
                icon: "✨",
                title: "Innovative Magic",
                description: "She was credited with creating new spells and enchantments that pushed the boundaries of magical knowledge."
            },
            {
                icon: "🏰",
                title: "Visionary Founder",
                description: "Her dream of a school to nurture magical talent shaped the wizarding world for generations to come."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #1f2974ff 0%, #0c0d63ff 25%, #020158ff 50%,  75%, #0c013eff 100%)",
            accent: "#1b79f5df",
            headerBg: "rgba(1, 7, 66, 0.98)",
            cardBg: "rgba(3, 32, 77, 0.98)",
            imageBg: "rgba(2, 13, 78, 0.98)"
        },
    },

    Trelawney: {
        name: "Sybill Patricia Trelawney",
        subtitle: "The Eccentric Seer",
        heroTitle: "The Voice of Prophecy",
        heroText: [
            "Sybill Trelawney, great-great-granddaughter of the celebrated Seer Cassandra Trelawney, was a professor of Divination at Hogwarts. Known for her mystical demeanor and eccentric predictions, she was often underestimated by her peers.",
            "Despite skepticism, Trelawney made genuine prophecies of immense importance, including the one that foretold the downfall of Lord Voldemort."
        ],
        heroImage: "https://i.pinimg.com/736x/ed/3d/86/ed3d868ba8e11e2a9aa0c74509e9af63.jpg",
        stats: [
            {
                icon: "https://noblecollection.co.uk/wp-content/uploads/2018/07/Professor-Sybil-Trelawney-Wand-1536x1536.png",
                title: "Trelawney's Wand",
                description: "A hazel wand with unicorn hair core, very flexible, used for Divination and defense during the Battle of Hogwarts."
            },
            {
                icon: "https://static.vecteezy.com/system/resources/thumbnails/022/597/589/small/cute-sky-in-magic-orb-stationary-sticker-oil-painting-png.png",
                title: "The Inner Eye",
                description: "Trelawney often referred to her mystical gift as 'the Inner Eye,' a talent inherited from her Seer bloodline."
            },
            {
                icon: "https://i.ibb.co/7Jb67vdW/a32dd11f-07d7-4ede-b25e-ca033f2e9d93.png",
                title: "Trelawney's Bag",
                description: "Professor Trelawney carries a large, worn, and mystical-looking bag filled with crystal balls, tea leaves, tarot cards, and other divination tools for her lessons."
            }
        ],
        biography: {
            image: "https://i.pinimg.com/1200x/ae/55/93/ae5593e66450a49c0b401e8a0e9ee233.jpg",
            title: "Early Life & Career",
            text: [
                "Born into the famous Trelawney family, Sybill inherited the gift of prophecy from her ancestor Cassandra. She joined Hogwarts as Divination professor, though many questioned the legitimacy of her teachings.",
                "Her eccentric style — including her sherry-scented classroom, mystical predictions, and dramatic flair — made her a memorable figure among students.",
                "She played a pivotal role in the Second Wizarding War, as her prophecy about the 'chosen one' shaped Voldemort's fate. Despite her quirks, she showed unexpected bravery when Hogwarts was under attack."
            ]
        },
        abilities: [
            {
                icon: "🔮",
                title: "Prophecy",
                description: "She made genuine and powerful prophecies, including the one that foretold Voldemort's fall."
            },
            {
                icon: "☕",
                title: "Divination Arts",
                description: "Trelawney practiced tea-leaf reading, crystal-gazing, palmistry, and astrology with dramatic flair."
            },
            {
                icon: "🌌",
                title: "Mystical Presence",
                description: "Her eccentric style, flowing robes, and cryptic mannerisms gave her an aura of otherworldly mystery."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #1f2974ff 0%, #0c0d63ff 25%, #020158ff 50%,  75%, #0c013eff 100%)",
            accent: "#1b79f5df",
            headerBg: "rgba(1, 7, 66, 0.98)",
            cardBg: "rgba(3, 32, 77, 0.98)",
            imageBg: "rgba(2, 13, 78, 0.98)"
        },
    },

    Flitwick: {
        name: "Filius Flitwick",
        subtitle: "The Master of Charms",
        heroTitle: "The Duelist with a Gentle Heart",
        heroText: [
            "Professor Filius Flitwick, a part-goblin wizard, was the Charms Master at Hogwarts and Head of Ravenclaw House. Known for his cheerful personality, small stature, and vast magical knowledge, he was both a kind mentor and a formidable duelist.",
            "Respected by students and staff alike, Flitwick played a vital role in defending Hogwarts during the Second Wizarding War."
        ],
        heroImage: "https://i.ibb.co/HDHX8Nnr/Ev-OTRyt-Vk-AAMu4p.jpg",
        stats: [
            {
                icon: "https://noblecollection.co.uk/wp-content/uploads/2018/07/Professor-Filius-Flitwick-Wand-1536x1536.png",
                title: "Flitwick's Wand",
                description: "A small wand suitable for precise spellwork, specializing in charms and dueling magic."
            },
            {
                icon: "https://static.wikia.nocookie.net/harrypotter/images/4/48/MagicalMegaphoneWU.png",
                title: "Magical Megaphone",
                description: "Professor Flitwick's magical megaphone amplifies his voice for teaching charms to the entire class, ensuring every student can hear instructions clearly."
            },
            {
                icon: "https://i.ibb.co/1fdJfstn/6e6f1a47-5679-4fa4-a0d7-e6147cf3c6df.png",
                title: "Old Flitwick",
                description: "Young Flitwick is slightly taller with darker hair and sharper features, while older Flitwick is tiny, with white tufts of hair, rounder features, and a whimsical appearance."
            }
        ],
       biography: {
    image: "https://contentful.harrypotter.com/usf1vwtuqyxm/7J7H3ldJy8kPtGF9sX61BD/d40add0ea30ed17c326e9173a821d02a/HP-F4-goblet-of-fire-filius-flitwick-wand-web-landscape?q=75&fm=webp&w=914",
    title: "Life & Legacy",
    text: [
        "Filius Flitwick was born with part-goblin heritage, which gave him a small stature but did not limit his extraordinary magical talent. From a young age, he showed exceptional skill in charms, quickly standing out among his peers.",
        "At Hogwarts, he was sorted into Ravenclaw House, where he excelled academically and gained a reputation for precision and brilliance. He later became the school's Charms Professor and Head of Ravenclaw House, inspiring students with both his expertise and kindness.",
        "During the Second Wizarding War, Flitwick demonstrated courage and loyalty, fighting in the Battle of Hogwarts and casting powerful protective enchantments to defend the castle and its inhabitants, securing his place as one of Hogwarts' most respected professors."
    ]
},
        abilities: [
            {
                icon: "✨",
                title: "Mastery of Charms",
                description: "Flitwick was one of the most skilled charm-casters in the wizarding world, teaching spells from Levitation to advanced enchantments."
            },
            {
                icon: "⚔️",
                title: "Dueling Skills",
                description: "As a former dueling champion, Flitwick possessed both offensive and defensive magical expertise."
            },
            {
                icon: "🤍",
                title: "Kindness & Mentorship",
                description: "His gentle nature and care for students made him one of the most beloved professors at Hogwarts."
            }
        ],
        theme: {
            background: "linear-gradient(135deg, #1f2974ff 0%, #0c0d63ff 25%, #020158ff 50%,  75%, #0c013eff 100%)",
            accent: "#1b79f5df",
            headerBg: "rgba(1, 7, 66, 0.98)",
            cardBg: "rgba(3, 32, 77, 0.98)",
            imageBg: "rgba(2, 13, 78, 0.98)"
        },
    },


};




