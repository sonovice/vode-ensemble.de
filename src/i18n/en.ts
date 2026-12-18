import type { BaseDictionary } from "./config";

const en: BaseDictionary = {
	nav: {
		ensemble: "Ensemble",
		konzerte: "Concerts",
		academy: "Academy",
		media: "Media",
		kontakt: "Contact",
		support: "Support",
		supportAction: "Support",
		openMenu: "Open menu",
		closeMenu: "Close menu",
	},
	hero: {
		mainTitle: "Vocal Jazz",
		subTitle: "& Pop",
		concerts: "Concerts",
		listen: "Listen",
	},
	news: {
		sectionTag: "News",
		title: "What’s new",
		watchVideo: "Watch the video",
		allNominees: "All nominees",
		moreInfo: "About the exhibition",
		items: {
			cavaNominations: {
				kicker: "A Cappella Video Awards 2027",
				title: "Four nominations: vode × New York Voices",
				highlight: "nominations",
				text: "Our video “Bli-Blip” with the legendary New York Voices is nominated in four categories at the Contemporary A Cappella Society’s 2027 A Cappella Video Awards. We’re delighted by this recognition of a project that was more than a year in the making. The winners will be announced in the first quarter of 2027.",
			},
			winkelmann: {
				kicker: "Exhibition at the Dortmunder U",
				title: "Winkelmann klappt den U-Turm auf",
				highlight: "screens, one choir",
				text: "For the 100th anniversary of the Dortmunder U, film artist Adolf Winkelmann is showing an exhibition of numerous video and sound installations in the U tower. For one of them we recorded Winkelmann’s thoughts on the Dortmunder U, set to music by Hans Steingen. Each of us was filmed individually – so our choir sings from 18 screens, and visitors move right through it. The exhibition opens on Friday, 5 March 2027, at 6:30 pm and runs until 15 August on level 6.",
			},
		},
	},
	ensemble: {
		sectionTag: "About us",
		title: "The Ensemble",
		paragraph1:
			"<span class=\"italic\">vode</span> stands for musical passion, distinctive collaborations and immersive concert experiences. Since 2021, the approximately 20 musicians have shared a passion for singing together. Whether performing as a full ensemble or in smaller formations, the singers combine their individual voices into a rich and distinctive ensemble sound. Moving between jazz, pop and contemporary vocal music, vode creates programmes that build musical bridges and make space itself part of the artistic experience.",
		paragraph2:
			"vode is equally at home on major concert stages and in unconventional concert formats. The ensemble has performed at venues including the Elbphilharmonie Hamburg, the Rudolf-Oetker-Halle in Bielefeld and the Kuppelsaal in Hanover, where vode appeared alongside the New York Voices. Festival appearances have taken the ensemble to Berlin, Freiburg and Cologne.",
		paragraph3:
			"With formats such as “Concert in the Dark”, vode explores new ways of experiencing concerts, making sound, space and perception integral parts of the musical experience. vode seeks out those moments when the human voice becomes more than music – when sound, space and community come together to create something that exists only in the moment.",
		membersTitle: "Members",
		selectVoiceGroupPrompt: "Please select a voice group.",
		voiceSoprano: "Soprano",
		voiceMezzo: "Mezzo-soprano",
		voiceAlto: "Alto",
		voiceTenor: "Tenor",
		voiceBaritone: "Baritone",
		voiceBass: "Bass",
		leadershipTitle: "Leadership",
		leadershipParagraph:
			"Solo, compositional, or organizational parts are taken on by various members. The overall artistic responsibility for the rehearsal process and concert design lies with Katharina Gärtner and Simon Herten. The organizational management of the ensemble is handled by Felicitas Ammer and Maria Anna Waloschek; booking is handled by Maria Anna Waloschek.",
		websiteLinkText: "Website",
		maybeYouName: "Maybe you?",
		maybeYouDescriptionBass:
			"We are looking for reinforcement in the bass section!",
		maybeYouIconTitle: "Question Mark Icon",
		portraitAltPrefix: "Portrait of",
		placeholderIconTitle: "Placeholder user icon",
	},
	concerts: {
		sectionTag: "Concerts",
		title: "Upcoming Events",
		noUpcomingFallback: "Concerts and projects are in the works.",
		noUpcomingRequest: "Would you like to hear vode live or book us for a concert?",
		noUpcomingRequestLink: "Get in touch",
		pastTitle: "Past Concerts",
		noPastForYearFallback: "No concerts archived for this year.",
		timeSuffix: "", // Rely on toLocaleTimeString for AM/PM etc.
		tickets: "Tickets",
	},
	academy: {
		title: "vode academy", // Or simply "Academy"
		learnMore: "Learn more",
		audioTitle: "Broadcast recording from Deutschlandfunk Kultur",
		audioSubtitleLinkText: '"Chor der Woche"',
		audioSubtitlePostLink: ' by Nicolas Hansen',
		audioCoverAlt: "Cover for the podcast 'Choir of the Week'",
		audioFallback: "Your browser does not support the audio element.",
		pastProjectsTitle: "Past Projects",
		// Academy2025 specific translations
		academy2025: {
			heroTitle: "vode academy 2025:",
			heroSubtitle: '"Chor macht Schule"',
			heroDescription:
				"Do you love to sing and want to spend a weekend working on new songs with professional coaches, discovering your voice, and bringing it all to the stage in a final concert? Then the vode academy 2025 is perfect for you! From August 30th to 31st, 2025, in St. Ida in Herzfeld, a weekend full of music, community, and unforgettable live moments awaits you.",
			timeLabel: "When",
			timeValue: "August 30th & 31st",
			locationLabel: "Where",
			locationValue: "St. Ida in Herzfeld",
			locationDetail: "Meet at Haus Idenrast",
			addressValue: "Lippstädter Str. 10, 59510 Herzfeld",
			addressAlt: "or",
			transportTitle: "Getting There",
			transportText:
				"We provide eco-friendly transportation via shuttle buses! Here you can find the exact departure times for the two routes that will bring you from the region to Herzfeld.",

			organizational: {
				sectionTag: "Organizational",
				title: "All Details for the Weekend",
			},

			experience: {
				sectionTag: "Your Academy Experience",
				title: "What Awaits You",
				point1: {
					title: "Expert Coaching",
					text: "Learn from experienced coaches how to use your voice correctly and stand confidently on stage.",
				},
				point2: {
					title: "Live Experience",
					text: "Present the results from the workshops in a showcase concert and experience <strong>vode</strong> up close at their a cappella concert on the second day.",
				},
				point3: {
					title: "Songs & Fun",
					text: "Learn new songs together that are perfect for you and that you can take home – fun guaranteed.",
				},
				point4: {
					title: "Team & Community",
					text: "Make new friends, experience a magical concert atmosphere, and become part of an unforgettable community.",
				},
			},

			scheduleTitle: "What's the daily schedule?",
			scheduleSectionTag: "Schedule",
			saturdayTitle: "SATURDAY",
			sundayTitle: "SUNDAY",
			additionalInfoTitle: "Important details...",
			additionalInfoSectionTag: "Good to Know",
			freeText:
				"This project is funded through the LEADER program, making it <strong>completely free</strong> for participants.",
			snacksText:
				"<strong>Snacks and refreshments</strong> are provided both days.",
			songsText:
				"We're still hard at work composing and arranging your songs. Once ready, you'll find <strong>song access right here on this page</strong>.",
			formatsExpertiseTag: "Our Expertise",
			newsSectionTag: "News & Sheets",
			newsTitle: "Material & Tutorials",
			newsIntro:
				"We'll be uploading new material for you here gradually. So be sure to check back regularly!",
			voiceInsideTitle: "The Voice Inside - Tutorial",
			newsText:
				'Hey, have you checked out the "The Voice Inside" tutorial yet? You can now download the sheet music right here! It\'s perfect for getting started and preparing for the workshop. Have fun practicing!',
			downloadButton: "Download Sheets",
			cloudyDayTitle: "Cloudy Day - Tutorial",
			cloudyDayText:
				'New online: our tutorial for "Cloudy Day"! It\'s a canon – perfect for singing together and warming up. Grab the sheet music here and have fun trying it out!',
			lionLinesTitle: "Quodlibet Lion - Tutorial",
			lionLinesText:
				"Today, Feli takes you along to learn two short lines from different songs. In the end, everything will fit into the song “Lion” by Saint Mesa so we can create a brand-new live version together at our workshop. Have fun singing along!",
			workshops: {
				sectionTag: "Our Workshops",
				title: "Choose Your Workshop",
				headers: {
					leitung: "Leaders",
					topic: "Workshop Topic",
					learn: "What you'll learn",
				},
				rows: {
					"1": {
						leaders: "Simon and Krissi",
						topic: "Sing 'n Dance with Dua Lipa",
						learn:
							"You'll learn a famous song by Dua Lipa and a cool choreography to go with it.",
					},
					"2": {
						leaders: "Christoph and Martin",
						topic: "Catch the Sound of Impro",
						learn:
							"How to improvise spontaneous musical ideas and capture them with recording techniques.",
					},
					"3": {
						leaders: "Sümeyye and Thea",
						topic: "Ukulele meets voice",
						learn: "How to combine singing with playing the ukulele.",
					},
					"4": {
						leaders: "Liane and Niklas",
						topic: "Drums & Voice – all in your body",
						learn:
							"How to combine a sense of rhythm and body percussion with your own voice.",
					},
				},
			},
			bus: {
				accordionTitle: "Show Bus Schedules",
				line1: {
					title: "Line 1: Delbrück – Lippstadt – Wadersloh",
					sat: {
						stop1: "09:30 Delbrück, Lange Str. stop",
						stop2: "10:00 Lippstadt, Bus Station",
						stop3: "10:25 Wadersloh, Church",
					},
					sun: {
						stop1: "14:00 Delbrück, Lange Str. stop",
						stop2: "14:30 Lippstadt, Bus Station",
						stop3: "14:55 Wadersloh, Church",
					},
				},
				line2: {
					title: "Line 2: Körbecke – Soest",
					sat: {
						stop1: "09:45 Körbecke, Haus des Gastes",
						stop2: "10:05 Soest, Stadthalle",
					},
					sun: {
						stop1: "14:15 Körbecke, Haus des Gastes",
						stop2: "14:35 Soest, Stadthalle",
					},
				},
			},
		},
	},
	media: {
		nominatedBadge: "Nominated · A Cappella Video Awards 2027",
		sectionTag: "Media",
		title: "Insights and Press Material",
		paragraph1:
			"Here you will find a selection of our latest recordings, videos, and our press kit.",
		instagramAriaLabel: "Vode Ensemble on Instagram",
		facebookAriaLabel: "Vode Ensemble on Facebook",
		recordingsTitle: "Recordings",
		audioFallback: "Your browser does not support the audio element.",
		credits: {
			musicalDirection: "Musical Direction",
			recording: "Recording",
			recordingMaster: "Recording/Master",
			recordingEditMixMaster: "Recording/Edit/Mix/Master",
			recordingMix: "Recording/Mix",
			soloVocalsRecording: "Solo Vocals Recording",
			productionMixVideoEdit: "Production/Mix/Video Edit",
			videoConceptProduction: "Video Concept & Production",
			sound: "Sound",
		},
		videosTitle: "Videos",
		pressKitTitle: "Press kit",
		pressKitParagraph:
			"Texts in three lengths, print-quality photos, logos and the press kit as a PDF – all on our press page.",
		pressKitLink: "Go to the press kit",
		instagramTitle: "Instagram Logo",
		facebookTitle: "Facebook Logo",
	},
	contact: {
		sectionTag: "Contact",
		title: "How to reach us",
		subtitle1: "Stay informed",
		paragraph1:
			"Would you like to receive regular updates about our music and performances? Here you can sign up for our newsletter or follow us on Social Media.",
		newsletterButton: "Newsletter",
		newsletterIconTitle: "Newsletter Icon",
		paragraph2:
			'For even more, including exclusive insights, backstage news, and the opportunity to actively support us, you can find our <a href="#support" class="text-[var(--color-accent)] hover:underline">Community Updates</a> here.',
		subtitle2: "Booking & Inquiries",
		paragraph3:
			'For booking or general inquiries, you can reach Maria Anna Waloschek at <a href="mailto:mail@vode-ensemble.de" class="text-[var(--color-accent)] hover:underline">mail@vode-ensemble.de</a>.',
	},
	adventskalender: {
		sectionTag: "Advent Calendar",
		coverAlt: "Cover of Human Heart by vode",
		songTitle: "Human Heart",
		artist: "vode",
		audioFallback: "Your browser does not support the audio element.",
		greeting: 'Warm Advent greetings from <span class="italic">vode</span>!',
		message: "We hope this song brings you a little warmth and joy during this special season.",
		backLink: "Back to vode-ensemble.de",
		backIconTitle: "Back arrow",
	},
	support: {
		sectionTag: "Support",
		title: "Support us",
		intro: "Behind every concert are rehearsal weekends, new arrangements, venue hire, recordings and videos. We carry much of it through our own commitment – and it is made possible by the people who support us.",
		friendsTitle: "Friends and patrons",
		friendsText: "A regular donation of an amount you choose lets us plan ahead. In return, our community updates bring you close: insights into rehearsals, new project ideas and concert dates before anyone else. It does not make you a member of the association.",
		friendsAction: "Give regularly",
		friendsSubject: "Regular support for vode",
		donationsTitle: "Make a donation",
		donationsText: "Every transfer helps, whatever the amount.",
		recipient: "Recipient",
		bank: "Bank",
		reference: "Reference",
		referenceValue: "Spende",
		copyIban: "Copy IBAN",
		ibanCopied: "IBAN copied",
		sponsorsTitle: "Become a sponsor",
		sponsorsText: "Companies and foundations that support us are credited on posters, flyers and in programmes, and thanked publicly on our channels.",
		sponsorsAction: "Ask about sponsorship",
		sponsorsSubject: "Sponsorship for vode",
		receipt: '<strong class="text-[var(--color-light-text)]">Thank you!</strong> As a non-profit association, we are happy to issue a donation receipt. Just write to us at <a href="mailto:mail@vode-ensemble.de" class="text-[var(--color-accent)] hover:underline">mail@vode-ensemble.de</a>.',
	},
	lightbox: {
		close: "Close image",
	},
	video: {
		play: "Play video",
	},
	academyPage: {
		title: "vode academy",
		claim: "We pass on what moves us.",
		intro: "We share our rehearsal practice with choirs, schools and young people. We sing together, try things out and work out together how a piece should sound.",
		heroImageAlt: "Young people and vode singers singing and dancing together in the courtyard of St. Ida in Herzfeld",
		planProject: "Plan a project with vode",
		materialTitle: "Scores & tutorials",
		appearanceDate: "3 October 2026 · chor.com Leipzig",
		appearanceText: "Katharina Gärtner and Felicitas Ammer present “Chor macht Schule” in a workshop and try out elements of it with participants.",
		appearanceLink: "View the workshop",
		motivationTitle: "Why we do this",
		participantQuote: "“You’re welcome here, you can join in, you can sing along – your voice is heard here, and it’s needed.”",
		participantQuoteSource: "Participant, Chor macht Schule 2025",
		motivationText: "We want people to experience how their voice is heard and needed in a group. We bring our experience in vocal coaching, teaching, sound engineering, arranging and composition. As in our own rehearsals, those involved take responsibility for the music.",
		audienceText: "How should a line sound? What image fits a word? We work that out together. Participants experience how their own ideas change the sound.",
		motivationSingingAlt: "vode singers singing among the participants",
		motivationUkuleleAlt: "A participant practising a song on the ukulele",
		hearEnsemble: "Listen to vode perform",
		radioTitle: "vode on the radio",
		documentary: "Chor macht Schule – the film",
		documentaryPosterAlt: "Young people singing at the closing concert in the Basilica of St. Ida",
		filmContext: "Herzfeld, August 2025 · approx. 8 minutes",
		filmText: "For a weekend, young people from school choirs in the region rehearsed with vode, and on the second day they sang with us in concert. Our singers sat among the participants. The film shows how they explored the music and got to know each other – and how connections between the school choirs grew from it.",
		filmSoon: "The film will be released on YouTube soon.",
		filmReleaseOn: "The film will be released on",
		teaser: "A glimpse of “Chor macht Schule”",
		teaserPosterAlt: "Participants warming up with movement",
		offerTitle: "Work with vode",
		offerIntro: "Choir directors, schools and organisers can work with us in several ways. The scope and ensemble size depend on the project.",
		expertTitle: "Coaching on a specific topic",
		expert: "Individual ensemble members work with a choir on a specific question, such as groove and timing, breathing or microphone technique.",
		expertImageAlt: "A vode singer leading an exercise",
		collectiveTitle: "Work with voice sections",
		collective: "Voice sections develop their own ideas about sound with vode members and give each other feedback. The choir director brings the results together.",
		collectiveImageAlt: "A voice section rehearsing with scores in a circle of chairs",
		intensivTitle: "A shared choral project",
		intensiv: "Over one or more days, participants work with vode on repertoire for a shared closing concert. “Chor macht Schule” offers an example of what such a project can look like.",
		intensivImageAlt: "Young people and vode at the closing concert in the Basilica of St. Ida",
		talksTitle: "Talks and training",
		talks: "At conferences and in training for choir directors, we report on our projects and try out elements of them in practice.",
		talksImageAlt: "A choir director leading a group",
		contact: "Have a project in mind?",
		contactShort: "Tell us about the choir or school you work with and what you have in mind. We can then discuss how vode could take part.",
		contactButton: "Discuss a project",
		marienmuenster: "Concert in the Dark and workshop “Singing and Listening”, Marienmünster Abbey",
		marienmuensterFunding: "Part of “Starke Worte. Starke Orte: Demokratie durch Kultur”, funded by the federal programme “Aller.Land”",
		vechta: "Project with University of Vechta students",
		homeIntro: "Through vode academy, choirs and schools invite our ensemble into their rehearsals. We develop workshops and choral projects together. Scores and tutorials from past projects are available here to use again.",
		toMaterial: "Go to materials",
		backToAcademy: "About vode academy",
	},
	academyMaterial: {
		intro: "Songs from our workshops to practise and share. The pool grows with every project, and we draw on it in different workshops.",
		license: "You are expressly allowed to copy and perform the vode academy songs.",
		contents: "Contents",
		pieceCount: "pieces",
		pieceCountOne: "piece",
		tutorialCount: "tutorials",
		voicing: "Voicing",
		score: "Score",
		page: "page",
		pages: "pages",
		showTutorial: "Watch tutorial",
		hideTutorial: "Close tutorial",
		shareLink: "Share link",
		linkCopied: "Link copied",
		usedIn: "Used in",
		versions: {
			aCappella: "A cappella",
			saPiano: "SA and piano",
			pianoAccompaniment: "Piano accompaniment",
			withPiano: "With piano",
		},
		categories: {
			warmUps: {
				title: "Warm-ups & more",
				text: "For warming up and settling in: short pieces that get voices, rhythm and the group going.",
			},
			rounds: {
				title: "Rounds & quodlibets",
				text: "Built from separate parts: quick to learn and great for large groups.",
			},
			songs: {
				title: "Songs",
				text: "Short songs with melody and chords.",
			},
			arrangements: {
				title: "Choral arrangements",
				text: "Fully worked-out arrangements in several parts.",
			},
		},
		pieces: {
			cloudyDay: {
				voicing: "Round in five parts · piano · body percussion",
				text: "A rain-themed round for singing together and warming up, with ideas for body sounds and improvisation.",
			},
			voiceInside: {
				voicing: "Two rounds with four entries each · chords",
				text: "Rounds A and B can be sung separately or alternately and offer a basis for free arrangement and improvisation.",
			},
			lion: {
				voicing: "Quodlibet in three lines",
				text: "Three lines from different songs that fit together with “Lion” by Saint Mesa. The tutorial teaches them one by one.",
			},
			winterWalk: {
				voicing: "Four groups and a lead singer · chords · claps",
				text: "A winter warm-up built from four layered patterns that enter one after another, with swing, claps and room to improvise.",
			},
			lovelyDay: {
				voicing: "Two parts · chords · piano",
				text: "A warm-up for practising swing feel and phrasing, a cappella or with piano accompaniment.",
			},
			onYourWay: {
				voicing: "Unison · ukulele chords",
				text: "A song from the ukulele workshop: melody and chords for singing and accompanying.",
			},
			wheneverISing: {
				voicing: "Soprano, mezzo, alto, tenor/bass a cappella · soprano, alto and piano",
				text: "A choral arrangement in two versions: a cappella for mixed choir, or for two upper voices with piano.",
			},
		},
	},
	// Other sections will be added here
};

export default en;
