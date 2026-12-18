import type { BaseDictionary } from "./config";

const de: BaseDictionary = {
	nav: {
		ensemble: "Ensemble",
		konzerte: "Konzerte",
		academy: "Academy",
		media: "Medien",
		kontakt: "Kontakt",
		support: "Unterstützen",
		supportAction: "Unterstützen", // For the button with arrow
		openMenu: "Menü öffnen",
		closeMenu: "Menü schließen",
		// Language switcher labels will be handled by LocalesLabels from config
	},
	hero: {
		mainTitle: "Vocal Jazz",
		subTitle: "& Pop",
		concerts: "Konzerte",
		listen: "Reinhören",
	},
	news: {
		sectionTag: "News",
		title: "Neues von vode",
		watchVideo: "Video ansehen",
		allNominees: "Alle Nominierungen",
		moreInfo: "Zur Ausstellung",
		items: {
			cavaNominations: {
				kicker: "A Cappella Video Awards 2027",
				title: "Viermal nominiert: vode × New York Voices",
				highlight: "Nominierungen",
				text: "Unser gemeinsames Video „Bli-Blip“ mit den legendären New York Voices ist bei den A Cappella Video Awards 2027 der Contemporary A Cappella Society in gleich vier Kategorien nominiert. Wir freuen uns sehr über diese Anerkennung für ein Projekt, das uns über ein Jahr lang begleitet hat. Die Gewinner:innen werden im ersten Quartal 2027 bekanntgegeben.",
			},
			winkelmann: {
				kicker: "Ausstellung im Dortmunder U",
				title: "Winkelmann klappt den U-Turm auf",
				highlight: "Bildschirme, ein Chor",
				text: "Zum 100-jährigen Jubiläum des Dortmunder U zeigt der Filmkünstler Adolf Winkelmann im U-Turm eine Ausstellung mit zahlreichen Video- und Soundinstallationen. Für eine davon haben wir Gedanken Winkelmanns zum Dortmunder U eingesungen, vertont von Hans Steingen. Jede:r von uns wurde dafür einzeln gefilmt – so erklingt unser Chor aus 18 Bildschirmen, und die Besucher:innen bewegen sich mitten durch ihn hindurch. Die Ausstellung wird am Freitag, 5. März 2027, um 18:30 Uhr eröffnet und ist bis zum 15. August auf Ebene 6 zu sehen.",
			},
		},
	},
	ensemble: {
		sectionTag: "Über uns",
		title: "Das Ensemble",
		paragraph1:
			"<span class=\"italic\">vode</span> steht für musikalische Leidenschaft, besondere Kollaborationen und immersive Konzerterlebnisse. Seit 2021 teilen die rund 20 Musiker:innen ihre Begeisterung für das gemeinsame Singen. Ob im vollen Ensemble oder in kleineren Besetzungen: Die Sänger:innen verbinden ihre individuellen Stimmen zu einem vielschichtigen und unverwechselbaren Ensembleklang. Zwischen Jazz, Pop und zeitgenössischer Vokalmusik entstehen Programme, die musikalische Brücken bauen und den Raum selbst zum Teil der künstlerischen Erfahrung machen.",
		paragraph2:
			"vode ist auf großen Konzertbühnen ebenso zu Hause wie in außergewöhnlichen Konzertformaten. Auftritte führten das Ensemble unter anderem in die Elbphilharmonie Hamburg, die Rudolf-Oetker-Halle in Bielefeld und den Kuppelsaal Hannover, wo vode gemeinsam mit den New York Voices auftrat. Festivalstationen führten das Ensemble nach Berlin, Freiburg und Köln.",
		paragraph3:
			"Mit Formaten wie dem „Concert in the Dark“ sucht vode nach neuen Formen des Konzerterlebens und macht Klang, Raum und Wahrnehmung zum Teil der musikalischen Erfahrung. vode sucht nach solchen Momenten, in denen die menschliche Stimme mehr wird als Musik – und aus Klang, Raum und Gemeinschaft etwas entsteht, das nur im Augenblick existiert.",
		membersTitle: "Mitglieder",
		selectVoiceGroupPrompt: "Bitte eine Stimmgruppe auswählen.",
		voiceSoprano: "Sopran",
		voiceMezzo: "Mezzosopran",
		voiceAlto: "Alt",
		voiceTenor: "Tenor",
		voiceBaritone: "Bariton",
		voiceBass: "Bass",
		leadershipTitle: "Leitung",
		leadershipParagraph:
			"Solistische, kompositorische oder organisatorische Parts werden von verschiedenen Mitgliedern übernommen. Die künstlerische Gesamtverantwortung für den Probenprozess und die Konzertgestaltung liegen bei Katharina Gärtner und Simon Herten. Die organisatorische Leitung des Ensembles übernehmen Felicitas Ammer und Maria Anna Waloschek, das Booking Maria Anna Waloschek.",
		websiteLinkText: "Website",
		maybeYouName: "Vielleicht du?",
		maybeYouDescriptionBass: "Wir suchen Verstärkung im Bass!",
		maybeYouIconTitle: "Fragezeichen Icon",
		portraitAltPrefix: "Portrait von",
		placeholderIconTitle: "Platzhalter Benutzer-Icon",
		// Member descriptions would be extensive to add here, skipping for now as per strategy
	},
	concerts: {
		sectionTag: "Konzerte",
		title: "Anstehende Events",
		noUpcomingFallback: "Konzerte und Projekte sind in Planung.",
		noUpcomingRequest: "Du möchtest vode live erleben oder für ein Konzert anfragen?",
		noUpcomingRequestLink: "Schreib uns",
		pastTitle: "Vergangene Konzerte",
		noPastForYearFallback: "Keine Konzerte für dieses Jahr im Archiv.",
		timeSuffix: "Uhr",
		tickets: "Tickets",
	},
	academy: {
		title: "vode academy",
		learnMore: "Mehr erfahren",
		audioTitle: "Sendungsmitschnitt von Deutschlandfunk Kultur",
		audioSubtitleLinkText: "„Chor der Woche“",
		audioSubtitlePostLink: " von Nicolas Hansen",
		audioCoverAlt: "Cover für den Podcast 'Chor der Woche'",
		audioFallback: "Dein Browser unterstützt das Audio-Element nicht.",
		pastProjectsTitle: "Vergangene Projekte",
		// Academy2025 specific translations
		academy2025: {
			heroTitle: "vode academy 2025:",
			heroSubtitle: "Chor macht Schule",
			heroDescription:
				"Du singst gerne und hast Lust, ein Wochenende lang mit professionellen Coaches an neuen Songs zu arbeiten, deine Stimme zu entdecken und am Ende alles bei einem Konzert auf die Bühne zu bringen? Dann bist du bei der vode academy 2025 genau richtig! Vom 30. bis 31. August 2025 in St. Ida in Herzfeld erwartet dich ein Wochenende voller Musik, Gemeinschaft und unvergesslicher Live-Momente.",
			timeLabel: "Zeitraum",
			timeValue: "30. & 31. August",
			locationLabel: "Ort & Adresse",
			locationValue: "St. Ida in Herzfeld",
			locationDetail: "Treffpunkt Haus Idenrast",
			addressValue: "Lippstädter Str. 10, 59510 Herzfeld",
			addressAlt: "oder",
			transportTitle: "Anreise",
			transportText:
				"Die Anreise erfolgt umweltfreundlich über Shuttlebusse! Hier findest du die genauen Abfahrtszeiten für die beiden Linien, die euch aus der Region zu uns nach Herzfeld fahren.",

			organizational: {
				sectionTag: "Organisatorisches",
				title: "Alle Details zum Wochenende",
			},

			experience: {
				sectionTag: "Dein Academy-Erlebnis",
				title: "Was dich bei uns erwartet",
				point1: {
					title: "Profi-Coaching",
					text: "Lerne von erfahrenen Coaches, wie du deine Stimme richtig einsetzt und souverän auf der Bühne stehst.",
				},
				point2: {
					title: "Live-Erlebnis",
					text: "Präsentiere die Ergebnisse aus den Workshops bei einem Werkstatt-Konzert und erlebe <strong>vode</strong> hautnah bei ihrem A-cappella-Konzert am zweiten Tag.",
				},
				point3: {
					title: "Songs & Spaß",
					text: "Lerne gemeinsam neue Lieder, die zu dir passen und die du mit nach Hause nehmen kannst – Spaß garantiert.",
				},
				point4: {
					title: "Team & Community",
					text: "Knüpfe neue Freundschaften, erlebe magische Konzertstimmung und werde Teil einer unvergesslichen Gemeinschaft.",
				},
			},

			scheduleTitle: "Wie ist der Ablauf an den beiden Tagen?",
			scheduleSectionTag: "Zeitplan",
			saturdayTitle: "SAMSTAG",
			sundayTitle: "SONNTAG",
			additionalInfoTitle: "Was du noch wissen musst...",
			additionalInfoSectionTag: "Wichtige Infos",
			freeText:
				"Das Projekt ist mit Mitteln aus dem LEADER-Programm gefördert und daher für dich <strong>komplett kostenfrei</strong>.",
			snacksText:
				"An beiden Tagen gibt es <strong>Snacks und etwas zu Trinken</strong> für dich.",
			songsText:
				"Aktuell komponieren und arrangieren wir noch fleißig für dich. Sobald wir alles zusammen haben, findest du den <strong>Zugang zu den Songs hier auf dieser Seite</strong>.",
			formatsExpertiseTag: "Unsere Expertise",
			newsSectionTag: "News & Sheets",
			newsTitle: "Material & Tutorials",
			newsIntro:
				"Hier laden wir nach und nach neues Material für euch hoch. Schaut also immer mal wieder vorbei!",
			voiceInsideTitle: "The Voice Inside - Tutorial",
			newsText:
				'Hey, habt ihr schon das "The Voice Inside" Tutorial gecheckt? Die Noten dazu findet ihr jetzt hier bei uns als Download! Perfekt, um schon mal reinzukommen und euch auf den Workshop vorzubereiten. Viel Spaß beim Üben!',
			downloadButton: "Noten herunterladen",
			cloudyDayTitle: "Cloudy Day - Tutorial",
			cloudyDayText:
				'Neu am Start: Unser Tutorial zu "Cloudy Day"! Der Song ist ein Kanon – ideal zum gemeinsamen Singen und zum Warmwerden. Die Noten gibt’s hier als Download. Viel Spaß beim Ausprobieren!',
			lionLinesTitle: "Quodlibet Lion - Tutorial",
			lionLinesText:
				"Heute nimmt euch Feli mit, um mit ihr zwei kleine Lines aus verschiedenen Songs zu lernen. Am Ende soll alles zu dem Song „Lion“ von Saint Mesa passen, sodass wir damit gemeinsam eine ganz neue Live-Version bei unserem Workshop kreieren können. Viel Spaß beim Mitsingen!",
			workshops: {
				sectionTag: "Unsere Workshops",
				title: "Wähle deinen Workshop",
				headers: {
					leitung: "Leitung",
					topic: "Workshop-Thema",
					learn: "Das lernst du hier",
				},
				rows: {
					"1": {
						leaders: "Simon und Krissi",
						topic: "Sing 'n Dance with Dua Lipa",
						learn:
							"Du lernst einen bekannten Song von Dua Lipa und eine nice Choreo gleich mit.",
					},
					"2": {
						leaders: "Christoph und Martin",
						topic: "Catch the Sound of Impro",
						learn:
							"Wie man spontane, musikalische Ideen improvisiert und diese mit Aufnahmetechnik festhält.",
					},
					"3": {
						leaders: "Sümeyye und Thea",
						topic: "Ukulele meets voice",
						learn: "Wie man Gesang und Ukulele-Spiel miteinander verbindet.",
					},
					"4": {
						leaders: "Liane und Niklas",
						topic: "Drums & Voice – all in your body",
						learn:
							"Wie man Rhythmusgefühl und Body Percussion mit der eigenen Stimme kombiniert.",
					},
				},
			},
			bus: {
				accordionTitle: "Busfahrpläne anzeigen",
				line1: {
					title: "Linie 1: Delbrück – Lippstadt – Wadersloh",
					sat: {
						stop1: "09:30 Uhr Delbrück, Hst. Lange Str.",
						stop2: "10:00 Uhr Lippstadt, Busbahnhof",
						stop3: "10:25 Uhr Wadersloh, Kirche",
					},
					sun: {
						stop1: "14:00 Uhr Delbrück, Hst. Lange Str.",
						stop2: "14:30 Uhr Lippstadt, Busbahnhof",
						stop3: "14:55 Uhr Wadersloh, Kirche",
					},
				},
				line2: {
					title: "Linie 2: Körbecke – Soest",
					sat: {
						stop1: "09:45 Uhr Körbecke, Haus des Gastes",
						stop2: "10:05 Uhr Soest, Stadthalle",
					},
					sun: {
						stop1: "14:15 Uhr Körbecke, Haus des Gastes",
						stop2: "14:35 Uhr Soest, Stadthalle",
					},
				},
			},
		},
	},
	media: {
		nominatedBadge: "Nominiert · A Cappella Video Awards 2027",
		sectionTag: "Medien",
		title: "Einblicke und Pressematerial",
		paragraph1:
			"Hier findest du eine Auswahl unserer neuesten Aufnahmen, Videos und unser Presse-Kit.",
		instagramAriaLabel: "Vode Ensemble auf Instagram",
		facebookAriaLabel: "Vode Ensemble auf Facebook",
		recordingsTitle: "Aufnahmen",
		audioFallback: "Dein Browser unterstützt das Audio-Element nicht.",
		credits: {
			musicalDirection: "Musikalische Leitung",
			recording: "Aufnahme",
			recordingMaster: "Aufnahme/Master",
			recordingEditMixMaster: "Aufnahme/Edit/Mix/Master",
			recordingMix: "Aufnahme/Mix",
			soloVocalsRecording: "Aufnahme Solo Vocals",
			productionMixVideoEdit: "Produktion/Mix/Video Edit",
			videoConceptProduction: "Video Konzept & Produktion",
			sound: "Ton",
		},
		videosTitle: "Videos",
		pressKitTitle: "Pressekit",
		pressKitParagraph:
			"Texte in drei Längen, druckfähige Fotos, Logos und das Pressekit als PDF – gesammelt auf unserer Presseseite.",
		pressKitLink: "Zum Pressekit",
		instagramTitle: "Instagram Logo",
		facebookTitle: "Facebook Logo",
	},
	contact: {
		sectionTag: "Kontakt",
		title: "So kannst du uns erreichen",
		subtitle1: "Bleib informiert",
		paragraph1:
			"Möchtest du regelmäßig über unsere Musik und Auftritte erfahren? Hier kannst du dich für unseren Newsletter anmelden oder uns auf Social Media folgen.",
		newsletterButton: "Newsletter",
		newsletterIconTitle: "Newsletter Icon",
		paragraph2:
			'Und wenn\'s noch etwas mehr sein darf und du mit exklusiven Einblicken, Backstage-News und der Möglichkeit, uns aktiv zu unterstützen dabei sein möchtest, dann kommst du hier zu unseren <a href="#support" class="text-[var(--color-accent)] hover:underline">Community-Updates</a>.',
		subtitle2: "Booking & Anfragen",
		paragraph3:
			'Für Buchungsanfragen oder sonstige Anliegen erreichst du Maria Anna Waloschek über <a href="mailto:mail@vode-ensemble.de" class="text-[var(--color-accent)] hover:underline">mail@vode-ensemble.de</a>.',
	},
	adventskalender: {
		sectionTag: "Adventskalender",
		coverAlt: "Cover von Human Heart von vode",
		songTitle: "Human Heart",
		artist: "vode",
		audioFallback: "Dein Browser unterstützt das Audio-Element nicht.",
		greeting: 'Herzliche Adventsgrüße von <span class="italic">vode</span>!',
		message: "Wir hoffen, dieser Song bringt dir ein wenig Wärme und Freude in dieser besonderen Zeit.",
		backLink: "Zurück zu vode-ensemble.de",
		backIconTitle: "Zurück-Pfeil",
	},
	support: {
		sectionTag: "Unterstützen",
		title: "Unterstütze uns",
		intro: "Hinter jedem Konzert stehen Probenphasen, neue Arrangements, Raummieten, Aufnahmen und Videos. Das tragen wir mit viel eigenem Engagement – möglich wird es durch Menschen, die uns dabei unterstützen.",
		friendsTitle: "Freunde und Förderer",
		friendsText: "Mit einer regelmäßigen Spende in selbst gewählter Höhe gibst du uns Planungssicherheit. Dafür bist du mit unseren Community-Updates hautnah dabei: Einblicke in die Proben, neue Projektideen und Konzerttermine vor allen anderen. Eine Mitgliedschaft im Verein ist damit nicht verbunden.",
		friendsAction: "Regelmäßig unterstützen",
		friendsSubject: "Regelmäßige Unterstützung für vode",
		donationsTitle: "Einmalig spenden",
		donationsText: "Jede Überweisung hilft uns weiter, ganz gleich in welcher Höhe.",
		recipient: "Empfänger",
		bank: "Bank",
		reference: "Zweck",
		referenceValue: "Spende",
		copyIban: "IBAN kopieren",
		ibanCopied: "IBAN kopiert",
		sponsorsTitle: "Sponsor werden",
		sponsorsText: "Unternehmen und Stiftungen, die uns fördern, nennen wir auf Plakaten, Flyern und in Programmheften und danken ihnen öffentlich auf unseren Kanälen.",
		sponsorsAction: "Sponsoring anfragen",
		sponsorsSubject: "Sponsoring für vode",
		receipt: '<strong class="text-[var(--color-light-text)]">Danke!</strong> Als gemeinnütziger Verein stellen wir dir gern eine Zuwendungsbestätigung aus. Schreib uns dafür an <a href="mailto:mail@vode-ensemble.de" class="text-[var(--color-accent)] hover:underline">mail@vode-ensemble.de</a>.',
	},
	lightbox: {
		close: "Bild schließen",
	},
	video: {
		play: "Video abspielen",
	},
	academyPage: {
		title: "vode academy",
		claim: "Wir geben weiter, was uns selbst bewegt.",
		intro: "Mit Chören, Schulen und jungen Menschen teilen wir unsere Probenarbeit. Wir singen zusammen, probieren aus und erarbeiten gemeinsam, wie ein Stück klingen soll.",
		heroImageAlt: "Jugendliche und Sänger:innen von vode singen und tanzen gemeinsam im Innenhof von St. Ida in Herzfeld",
		planProject: "Ein Projekt mit vode planen",
		materialTitle: "Noten & Tutorials",
		appearanceDate: "3. Oktober 2026 · chor.com Leipzig",
		appearanceText: "Katharina Gärtner und Felicitas Ammer stellen „Chor macht Schule“ in einem Workshop vor und probieren Elemente daraus gemeinsam aus.",
		appearanceLink: "Zum Workshop",
		motivationTitle: "Warum wir das tun",
		participantQuote: "„Du bist willkommen, du kannst mitmachen, du kannst mitsingen, deine Stimme wird hier auch gehört und gebraucht.“",
		participantQuoteSource: "Teilnehmerin, Chor macht Schule 2025",
		motivationText: "Wir möchten, dass Menschen erleben, wie ihre Stimme in einer Gruppe gehört und gebraucht wird. Dafür bringen wir unsere Erfahrungen aus Vocal Coaching, Schule, Tontechnik, Arrangement und Komposition mit. Wie in unseren eigenen Proben übernehmen die Beteiligten Verantwortung für die Musik.",
		audienceText: "Wie soll eine Zeile klingen? Welches Bild passt zu einem Wort? Das handeln wir gemeinsam aus. Dabei erfahren Teilnehmende, wie ihre eigenen Ideen den Klang verändern.",
		motivationSingingAlt: "Sänger:innen von vode singen mitten zwischen den Teilnehmenden",
		motivationUkuleleAlt: "Eine Teilnehmerin übt ein Stück auf der Ukulele",
		hearEnsemble: "vode als Ensemble hören",
		radioTitle: "vode im Radio",
		documentary: "Chor macht Schule – der Film",
		documentaryPosterAlt: "Jugendliche singen beim Abschlusskonzert in der Basilika St. Ida",
		filmContext: "Herzfeld, August 2025 · ca. 8 Minuten",
		filmText: "Ein Wochenende lang probten Jugendliche aus Schulchören der Region mit vode, am zweiten Tag sangen sie gemeinsam mit uns im Konzert. Unsere Sänger:innen saßen zwischen den Teilnehmenden. Der Film zeigt, wie sie gemeinsam Musik und einander kennengelernt haben – und wie daraus Kontakte zwischen den Schulchören entstanden sind.",
		filmSoon: "Der Film erscheint in Kürze auf YouTube.",
		filmReleaseOn: "Der Film erscheint am",
		teaser: "Einblicke in „Chor macht Schule“",
		teaserPosterAlt: "Teilnehmende singen sich mit Bewegung ein",
		offerTitle: "Mit vode zusammenarbeiten",
		offerIntro: "Für Chorleitungen, Schulen und Veranstalter gibt es verschiedene Möglichkeiten der Zusammenarbeit. Umfang und Besetzung richten sich nach dem Vorhaben.",
		expertTitle: "Coaching zu einem Thema",
		expert: "Einzelne Ensemblemitglieder arbeiten mit einem Chor an einer konkreten Frage, etwa Groove und Timing, Atmung oder Mikrofonierung.",
		expertImageAlt: "Ein vode-Sänger leitet eine Übung an",
		collectiveTitle: "Mit den Stimmgruppen arbeiten",
		collective: "Die Stimmgruppen entwickeln mit vode-Mitgliedern eigene Klangvorstellungen und geben sich gegenseitig Rückmeldung. Die Chorleitung führt die Ergebnisse zusammen.",
		collectiveImageAlt: "Eine Stimmgruppe probt mit Noten im Stuhlkreis",
		intensivTitle: "Ein gemeinsames Chorprojekt",
		intensiv: "Über einen oder mehrere Tage erarbeiten Teilnehmende mit vode Repertoire für ein gemeinsames Abschlusskonzert. „Chor macht Schule“ zeigt, wie ein solches Projekt aussehen kann.",
		intensivImageAlt: "Jugendliche und vode beim Abschlusskonzert in der Basilika St. Ida",
		talksTitle: "Vorträge und Fortbildungen",
		talks: "Auf Fachtagungen und in Fortbildungen für Chorleitungen berichten wir von unseren Projekten und probieren Elemente daraus praktisch aus.",
		talksImageAlt: "Eine Chorleiterin leitet eine Gruppe an",
		contact: "Ein Projekt im Kopf?",
		contactShort: "Schreibt uns, mit welchem Chor oder welcher Schule ihr arbeitet und was ihr vorhabt. Dann besprechen wir, wie vode dabei mitwirken kann.",
		contactButton: "Über ein Projekt sprechen",
		marienmuenster: "Concert in the Dark und Workshop „Singen und Zuhören“, Abtei Marienmünster",
		marienmuensterFunding: "Im Rahmen von „Starke Worte. Starke Orte: Demokratie durch Kultur“, gefördert im Bundesprogramm „Aller.Land“",
		vechta: "Projekt mit Studierenden der Uni Vechta",
		homeIntro: "Mit der vode academy holen Chöre und Schulen unser Ensemble in ihre Proben. Wir entwickeln gemeinsam Workshops und Chorprojekte. Noten und Tutorials aus bisherigen Projekten stehen hier zum Weiterverwenden bereit.",
		toMaterial: "Direkt zum Material",
		backToAcademy: "Über die vode academy",
	},
	academyMaterial: {
		intro: "Stücke aus unseren Workshops zum Nachsingen und Weitergeben. Der Pool wächst mit jedem Projekt, und wir greifen in verschiedenen Workshops darauf zurück.",
		license: "Das Kopieren und Aufführen der vode academy Songs ist ausdrücklich erlaubt.",
		contents: "Inhalt",
		pieceCount: "Stücke",
		pieceCountOne: "Stück",
		tutorialCount: "Tutorials",
		voicing: "Besetzung",
		score: "Noten",
		page: "Seite",
		pages: "Seiten",
		showTutorial: "Tutorial ansehen",
		hideTutorial: "Tutorial schließen",
		shareLink: "Link teilen",
		linkCopied: "Link kopiert",
		usedIn: "Eingesetzt bei",
		versions: {
			aCappella: "A cappella",
			saPiano: "SA und Klavier",
			pianoAccompaniment: "Klavierbegleitung",
			withPiano: "Mit Klavier",
		},
		categories: {
			warmUps: {
				title: "Warm-Ups & Co.",
				text: "Zum Einsingen und Ankommen: kurze Stücke, die Stimme, Rhythmus und Gruppengefühl in Schwung bringen.",
			},
			rounds: {
				title: "Kanons & Quodlibets",
				text: "Aus einzelnen Teilen zusammengesetzt: schnell gelernt und gut für große Gruppen.",
			},
			songs: {
				title: "Songs",
				text: "Kurze Songs mit Melodie und Akkorden.",
			},
			arrangements: {
				title: "Chorsätze",
				text: "Ausgearbeitete mehrstimmige Sätze.",
			},
		},
		pieces: {
			cloudyDay: {
				voicing: "Kanon in fünf Teilen · Klavier · Bodypercussion",
				text: "Ein Regen-Kanon zum gemeinsamen Singen und Warmwerden, mit Ideen für Body-Sounds und Improvisation.",
			},
			voiceInside: {
				voicing: "Zwei Kanons mit je vier Einsätzen · Akkorde",
				text: "Die Kanons A und B lassen sich einzeln oder im Wechsel singen und bieten eine Grundlage zum freien Ausgestalten und Improvisieren.",
			},
			lion: {
				voicing: "Quodlibet in drei Linien",
				text: "Drei Lines aus verschiedenen Songs, die zusammen zu „Lion“ von Saint Mesa passen. Im Tutorial lernt ihr sie einzeln.",
			},
			winterWalk: {
				voicing: "Vier Gruppen und Vorsänger*in · Akkorde · Claps",
				text: "Ein Winter-Warm-up aus vier übereinandergeschichteten Patterns, die nacheinander einsetzen. Mit Swing, Claps und Raum zum Improvisieren.",
			},
			lovelyDay: {
				voicing: "Zweistimmig · Akkorde · Klavier",
				text: "Ein Warm-up, um Swing-Feeling und -Phrasierung zu trainieren. Wahlweise a cappella oder mit Klavierbegleitung.",
			},
			onYourWay: {
				voicing: "Einstimmig · Ukulele-Akkorde",
				text: "Ein Song aus dem Ukulele-Workshop: Melodie und Akkorde zum Singen und Begleiten.",
			},
			wheneverISing: {
				voicing: "Sopran, Mezzo, Alt, Tenor/Bass a cappella · Sopran, Alt und Klavier",
				text: "Ein Chorsatz in zwei Fassungen: a cappella für gemischten Chor oder für zwei Oberstimmen mit Klavier.",
			},
		},
	},
	// Other sections will be added here
};

export default de;
