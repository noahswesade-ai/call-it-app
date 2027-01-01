"""Competitor-replica reels U1–U4 (24 Dec 2026, research/competitors/deep-2026-12/TOP4_UNDERDOG_REPLICAS.md).
Calm deep male narrator (Kokoro am_michael, as the four originals), pauses only at the structural seams.

Usage: ~/.local/reeltools/bin/python reel-research/tools/u_build_vo.py <tmpdir> <U1|U2|U3|U4>
Writes public/vo/u_<cut>.wav and src/reels/u<cut>_timeline.json (line starts in frames + Whisper word timings).
Owner rules kept: betting on friends said in the first 5 s, "points or sips" early, bank prompts word for word
(the VO reads "=" as "equals"), the name + both stores at the end.
"""
import json, sys
from pathlib import Path
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import vo  # noqa: E402
from t21_build_vo import _gaps  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
FPS = 30

# (id, text, gap in frames BEFORE this line, speed)
LINES = {
    # Spec 3: copy of the 951K "In this party game, everyone gets a secret mission"
    "U3": [
        ("u1", "In this party game, everyone bets on which friend will win.", 2, 1.05),
        ("u1b", "For points… or sips.", 4, 1.0),
        ("u2", "Like: who can say “toy boat” five times fast, after a sip of their drink.", 6, 1.05),
        ("u3", "You bet on your phone like normal. But if a third of the room or less backs someone…", 8, 1.08),
        ("u4", "they're the underdog.", 2, 1.0),
        ("u5", "Underdog wins? Triple points, for them and everyone who believed…", 8, 1.05),
        ("u6", "and everyone who doubted… drinks. Or loses the points.", 2, 1.0),
        ("u7", "But here's the thing:", 12, 1.0),
        ("u8", "everyone bets. Every round.", 4, 1.0),
        ("u9", "So every “you got this”… every “I believe in you”… every high five… comes with a bet.", 8, 1.05),
        ("u10", "Put your money… or your drink… where your mouth is.", 10, 1.0),
        ("u11", "Send this to whoever's hosting this weekend.", 14, 1.0),
        ("u12", "Underdog. Free on the App Store and Google Play.", 16, 1.0),
    ],
    # Spec 1: copy of the 29.3M "everyone sits in a circle" explainer
    "U1": [
        ("a1", "In this game, everyone sits in a circle… and bets on their friends. For points, or sips.", 2, 1.15),
        ("a2", "Two players are picked to face off.", 6, 1.15),
        ("a3", "The challenge could be easy… or brutal.", 6, 1.12),
        ("a4", "Like: “Text your last ex, hey. Whoever gets a reply first wins. Refusing equals loss.”", 8, 1.15),
        ("a5", "Or: “Who can hold their breath the longest?”", 6, 1.15),
        ("a6", "Then everyone secretly bets on their phone. Leo… or Maya.", 10, 1.15),
        ("a7", "Almost everyone backs Leo. Maya has no idea if anyone believes in her.", 8, 1.15),
        ("a8", "Then the bets are revealed.", 8, 1.12),
        ("a9", "Only one in six backed Maya. She's the underdog.", 8, 1.1),
        ("a10", "If she wins, she and her believer score triple… and everyone who doubted her drinks it. Three sips. Or play for points.", 6, 1.18),
        ("a11", "Be prepared.", 4, 1.05),
        ("a12", "If the favourite wins, the game just moves on.", 10, 1.15),
        ("a13", "But the final round counts double. An upset there is times six.", 8, 1.12),
        ("a14", "This game is sure to create some drama among friends.", 8, 1.1),
        ("a15", "It's called Underdog. Free on the App Store and Google Play.", 10, 1.12),
    ],
    # Spec 2: copy of the 6.6M "Nina" wink-murder explainer
    "U2": [
        ("c1", "Everyone sits in a circle, in total silence.", 2, 1.08),
        ("c2", "Each player secretly bets on their friends. For points, or sips.", 6, 1.12),
        ("c3", "Most back the favourite.", 10, 1.05),
        ("c4", "One backs the underdog.", 10, 1.05),
        ("c5", "Here, it's Sam.", 10, 1.0),
        ("c6", "The challenge: “Hold eye contact with the other challenger as seductively as possible. First to laugh loses.”", 10, 1.15),
        ("c7", "Leo, against Maya.", 6, 1.08),
        ("c8", "If you backed Leo… and Maya cracks first… you're safe.", 6, 1.12),
        ("c9", "But Maya doesn't crack.", 6, 1.05),
        ("c10", "Leo laughs.", 8, 1.05),
        ("c11", "Maya wins.", 6, 1.05),
        ("c12", "Only one in six backed her. Under a third. She's the underdog.", 6, 1.12),
        ("c13", "Maya and Sam score triple.", 4, 1.1),
        ("c14", "Everyone else?", 6, 1.05),
        ("c15", "They drink it. Three sips each. Or lose the points.", 6, 1.12),
        ("c16", "Play Underdog. Free on the App Store and Google Play.", 10, 1.1),
    ],
    # Spec 4: copy of the 983K "do it or double it" escalation explainer
    "U4": [
        ("d1", "Everyone sits in a circle, phones out… to bet on their friends. For points, or sips.", 2, 1.12),
        ("d2", "Two players face off. Leo… and Maya.", 6, 1.12),
        ("d3", "The challenge could be easy: “Staring contest. First to blink loses!”", 5, 1.12),
        ("d4", "Spicy: “Make the other person blush first. Compliments only.”", 5, 1.12),
        ("d5", "Or brutal: “Who has kissed more people? Both reveal. Higher number wins.”", 5, 1.12),
        ("d6", "Everyone else picks a side.", 8, 1.12),
        ("d7", "Back the favourite… win one.", 4, 1.1),
        ("d8", "Back the underdog… risk it for three.", 4, 1.1),
        ("d9", "Five friends back Leo. Only Sam backs Maya.", 8, 1.12),
        ("d10", "If Leo wins, the five get one point each.", 6, 1.12),
        ("d11", "But if Maya wins, she's the underdog. Sam scores triple… and the five doubters drink three sips each. Or lose the points.", 6, 1.14),
        ("d12", "And it keeps climbing.", 8, 1.08),
        ("d13", "One… three… final round, double… six!", 4, 1.08),
        ("d14", "A final-round upset? Times six.", 8, 1.1),
        ("d15", "Six friends. One question. Back it… or doubt it?", 8, 1.05),
        ("d16", "It's called Underdog. Free on the App Store and Google Play.", 8, 1.1),
    ],
    # 25 Dec: competitor copies 5–8 (RANKED_BACKLOG #1, #2, #4, #6)
    "U5": [
        ("e1", "In this game, everyone bets on their friends.", 2, 1.08),
        ("e2", "And the one nobody bets on… wins the most.", 8, 1.02),
        ("e3", "Two friends face off. For points… or sips.", 12, 1.08),
        ("e4", "Like: “Hold a mouthful of your drink while the room tries to crack you. First to laugh loses.”", 6, 1.1),
        ("e5", "Everyone else bets on their phone.", 8, 1.08),
        ("e6", "Then the bets flip.", 10, 1.0),
        ("e7", "Five back Leo. One backs Maya.", 8, 1.05),
        ("e8", "A third or less? She's the underdog.", 8, 1.05),
        ("e9", "Maya wins. Triple points, for her and her one believer.", 10, 1.08),
        ("e10", "Everyone who doubted her drinks. Or loses the points.", 6, 1.08),
        ("e11", "Underdog. Free on the App Store and Google Play.", 12, 1.05),
    ],
    "U6": [
        ("f1", "Seis amigos. Un sofá. Cero planes.", 2, 1.05),
        ("f2", "Hasta que Sofía dice: ¡tengo una idea!", 8, 1.08),
        ("f3", "Apostemos por nosotros. Por puntos… o por tragos.", 6, 1.08),
        ("f4", "Un celular arma la partida. Los demás se unen con la app o desde el navegador.", 8, 1.12),
        ("f5", "Primero, rivalidad: Hugo contra Carla. Pulso, al mejor de tres.", 10, 1.08),
        ("f6", "Luego, nervios: todos apuestan por Hugo… menos Pablo.", 10, 1.08),
        ("f7", "Un tercio o menos apuesta por Carla. Es la underdog.", 6, 1.08),
        ("f8", "¡Y Carla gana!", 8, 1.0),
        ("f9", "Triple de puntos para ella y para Pablo. Los demás, tres tragos.", 6, 1.1),
        ("f10", "Ronda final: todo vale doble. ¡Por seis!", 10, 1.05),
        ("f11", "Las tres y doce de la mañana. «Solo una partida», dijimos…", 12, 1.05),
        ("f12", "¡Una ronda más!", 6, 1.0),
        ("f13", "Underdog. Gratis en App Store y Google Play.", 12, 1.05),
    ],
    "U7": [
        ("g1", "Everyone sits down in a circle… and bets on their friends.", 2, 1.1),
        ("g2", "For points… or sips.", 6, 1.05),
        ("g3", "Two players face off. The challenge?", 8, 1.08),
        ("g4", "“Let the room read your last three Google searches. Most embarrassing wins.”", 6, 1.1),
        ("g5", "Think about it.", 10, 0.98),
        ("g6", "Who would you bet on in your group?", 4, 1.02),
        ("g7", "Then comes the reveal.", 12, 1.0),
        ("g8", "Four out of five bet on Leo. Only one backed Maya.", 6, 1.08),
        ("g9", "Maya wins. She's the underdog: triple points for her and her one believer…", 8, 1.1),
        ("g10", "and the other four drink. Or lose the points.", 4, 1.1),
        ("g11", "Send this to the friends you'd play this with.", 10, 1.05),
        ("g12", "It's called Underdog. Free on the App Store and Google Play.", 8, 1.08),
    ],
    "U8": [
        ("h1", "Eight friends stack their phones on the table.", 2, 1.12),
        ("h2", "Then the game begins… and they all grab them back.", 6, 1.12),
        ("h3", "Because in this game, everyone bets on their friends…", 4, 1.12),
        ("h4", "for points… or sips.", 2, 1.05),
        ("h5", "Two friends face off. Tonight: “Never Have I Ever face-off. First to have done three loses.”", 8, 1.12),
        ("h6", "Everyone else bets in secret.", 8, 1.1),
        ("h7", "Five back Leo. One backs Maya.", 6, 1.08),
        ("h8", "A third or less? Maya's the underdog.", 6, 1.08),
        ("h9", "If she wins, she and her one believer get triple. Everyone who doubted her drinks.", 8, 1.12),
        ("h10", "Final round? Double. That's six.", 8, 1.05),
        ("h11", "So by round three, the quiet one nobody backed has won twice… and everyone who doubted her is drinking.", 10, 1.1),
        ("h12", "She warned them.", 6, 0.95),
        ("h13", "The app is called Underdog. Find it on the App Store and Google Play.", 12, 1.08),
    ],
    # 26 Dec: competitor copies 9–12 (RANKED_BACKLOG #9, #10, #11, #13)
    "U9": [
        ("i1", "Everyone at the table swears they'd win anything.", 2, 1.1),
        ("i2", "Then the game begins.", 14, 1.0),
        ("i3", "It's a party game where you bet on your friends. For points… or sips.", 6, 1.12),
        ("i4", "Here's the catch.", 8, 1.0),
        ("i5", "The fewer people who back you… the more you win.", 6, 1.08),
        ("i6", "Each round, two friends face off. Like: “Thumb war, best of three!”", 8, 1.1),
        ("i7", "Everyone else bets in secret, on their phone.", 6, 1.1),
        ("i8", "If a third of the table or less backs you… you're the underdog.", 8, 1.1),
        ("i9", "Win, and you and your backers get triple. Everyone who doubted you drinks.", 8, 1.12),
        ("i10", "So by round five, Leo has bet against his girlfriend three times.", 10, 1.1),
        ("i11", "She won all three.", 8, 1.0),
        ("i12", "They're fine. Probably.", 10, 0.95),
        ("i13", "Anyway, the game's called Underdog. It's on the App Store and Google Play.", 10, 1.1),
        ("i14", "One phone hosts. Friends join with the app or a browser.", 4, 1.1),
    ],
    "U10": [
        ("k1", "How to play Underdog… the game where you bet on your friends.", 2, 1.08),
        ("k2", "One. Two friends face off in a challenge.", 10, 1.05),
        ("k3", "Two. Everyone else bets on who wins. For points… or sips.", 10, 1.08),
        ("k4", "Three. If a third of the room or less backs you… you're the underdog.", 10, 1.08),
        ("k5", "Four. The underdog wins? Triple points, for them and every backer.", 10, 1.08),
        ("k6", "Five. Everyone who doubted them drinks. Or loses the points.", 10, 1.08),
        ("k7", "Six. Final round? Everything's doubled. That's six.", 10, 1.05),
        ("k8", "Seven. One phone hosts. Friends join with the app or a browser.", 10, 1.08),
        ("k9", "Save this for your next game night.", 10, 1.0),
        ("k10", "Underdog. Free on the App Store and Google Play.", 8, 1.05),
    ],
    "U11": [
        ("m1", "All players sit in a circle… to bet on each other.", 2, 1.08),
        ("m2", "The game begins as follows.", 10, 1.02),
        ("m3", "Two players are picked to face off in a challenge.", 12, 1.06),
        ("m4", "The challenge can be silly… or spicy.", 8, 1.02),
        ("m5", "For example: “Keep a straight face while the room tells terrible jokes. First to laugh loses.”", 8, 1.1),
        ("m6", "Or: “Truth-off: what's your biggest red flag? Most honest answer wins.”", 8, 1.08),
        ("m7", "Next, everyone else secretly bets on who will win. For points… or sips.", 12, 1.08),
        ("m8", "Then the bets are revealed.", 10, 1.0),
        ("m9", "Four out of five bet against Kai.", 6, 1.05),
        ("m10", "Kai is the underdog.", 6, 1.0),
        ("m11", "If he loses, the game moves on to the next round.", 10, 1.05),
        ("m12", "But if he wins… this is where things explode.", 8, 1.02),
        ("m13", "Kai and his one backer get triple points. Everyone who doubted him drinks.", 6, 1.1),
        ("m14", "Final round? Double. That's six.", 8, 1.02),
        ("m15", "It's called Underdog. Free on the App Store and Google Play.", 10, 1.08),
    ],
    "U12": [
        ("n1", "¿Cómo se juega Underdog, el juego donde apuestas por tus amigos? Solo tres pasos.", 2, 1.08),
        ("n2", "Paso uno. Un celular crea la partida y muestra un código.", 10, 1.05),
        ("n3", "Paso dos. Tus amigos se unen con la aplicación… o desde el navegador. Hasta diez personas.", 10, 1.08),
        ("n4", "Paso tres. Dos amigos se enfrentan en un reto. Los demás apuestan quién gana. Por puntos… o por tragos.", 10, 1.1),
        ("n5", "Si un tercio o menos apuesta por ti, eres el underdog.", 10, 1.05),
        ("n6", "Y si ganas… ¡triple de puntos para ti y para quien creyó en ti!", 8, 1.05),
        ("n7", "Los que dudaron de ti, beben.", 6, 1.0),
        ("n8", "Crea la partida. Únanse. Apuesten.", 12, 1.0),
        ("n9", "Underdog. Gratis en App Store y Google Play.", 10, 1.05),
    ],
    "U13": [
        ("o1", "Stop playing Never Have I Ever with no stakes. It's boring.", 2, 1.05),
        ("o2", "Bet on your friends instead. For points… or sips.", 8, 1.05),
        ("o3", "Here are three rounds that make your group argue.", 10, 1.02),
        ("o4", "Round one. Flip cup. First to flip their cup upright wins.", 10, 1.05),
        ("o5", "Four out of five back Leo. That makes Maya the underdog.", 8, 1.05),
        ("o6", "She wins? Triple points, for her and her one backer.", 8, 1.05),
        ("o7", "Round two. Send a flirty emoji-only text to the third person in your chats. Refusing is a loss.", 12, 1.08),
        ("o8", "And if you refuse… everyone who backed you loses with you.", 8, 1.02),
        ("o9", "Round three. Arm wrestling, best of three.", 12, 1.02),
        ("o10", "It's the final round, so everything's doubled. The underdog wins six.", 8, 1.05),
        ("o11", "Too many rules? The app runs it all. One phone hosts. Friends join with the app or a browser.", 12, 1.08),
        ("o12", "It's called Underdog. Free on the App Store and Google Play.", 10, 1.05),
    ],
    "U14": [
        ("p1", "Your sign to play bet on your friends… with your friends.", 2, 1.05),
        ("p2", "The host spins the wheel.", 10, 1.05),
        ("p3", "Hold a mouthful of your drink while the room tries to crack you. First to laugh loses.", 8, 1.1),
        ("p4", "Everyone bets on their phone. Points… or sips.", 10, 1.08),
        ("p5", "Four of you back Leo. Maya's the underdog.", 8, 1.05),
        ("p6", "She doesn't crack.", 30, 1.0),
        ("p7", "Triple points! Everyone who doubted her drinks.", 6, 1.08),
        ("p8", "Underdog. Free on the App Store and Google Play.", 12, 1.05),
    ],
    "U15": [
        ("q1", "Two friends face off. Everyone else secretly bets on who wins.", 2, 1.05),
        ("q2", "For points… or sips.", 8, 1.0),
        ("q3", "Then the host reads the challenge.", 10, 1.02),
        ("q4", "If a third of the room or less backs you… you're the underdog.", 50, 1.05),
        ("q5", "And if the underdog wins, it's triple.", 8, 1.02),
        ("q6", "Three of four bet on Leo.", 150, 1.0),
        ("q7", "Maya's cup never moved.", 10, 1.0),
        ("q8", "Triple points for Maya and her one backer. Everyone else drinks.", 8, 1.08),
        ("q9", "Underdog. Free on the App Store and Google Play.", 12, 1.05),
    ],
    "U16": [
        ("r1", "¡Oh! Esta noche la banda viene a mi casa… a apostar por sus amigos.", 2, 1.08),
        ("r2", "Por puntos… o por tragos.", 6, 1.02),
        ("r3", "Abro Underdog, todos se unen con la aplicación o desde el navegador… y listo.", 10, 1.08),
        ("r4", "Primero, el reto. Dos se enfrentan. Pulso: ¡al mejor de tres!", 10, 1.05),
        ("r5", "Luego, las apuestas. Todos eligen un lado… en secreto.", 10, 1.05),
        ("r6", "Si un tercio o menos te apoya, eres el underdog.", 8, 1.05),
        ("r7", "¿Y si ganas? ¡Triple de puntos! Y los que dudaron… beben.", 8, 1.05),
        ("r8", "Luego bajan las luces. Ronda final: todo vale el doble.", 12, 1.02),
        ("r9", "Y justo ahí, hasta con tu mejor amigo… la confianza se tambalea.", 10, 1.02),
        ("r10", "Pero al final de la noche: el mismo sofá, las mismas risas.", 12, 1.02),
        ("r11", "Underdog. Gratis en App Store y Google Play.", 10, 1.05),
    ],
    "U17": [
        ("s1", "Two friends face off. Everyone else secretly bets on who wins.", 2, 1.05),
        ("s2", "For points… or sips.", 6, 1.0),
        ("s3", "Then the host reads the challenge.", 8, 1.02),
        ("s4", "Best impression of the most tipsy person you know. The room votes.", 30, 1.0),
        ("s5", "If a third of the room or less backs you… you're the underdog. Win, and it's triple.", 10, 1.05),
        ("s6", "Four of five back Leo.", 8, 1.0),
        ("s7", "Then they perform.", 8, 1.0),
        ("s8", "The room votes… Maya.", 150, 1.0),
        ("s9", "Triple points for Maya and her one backer. Everyone else drinks.", 8, 1.08),
        ("s10", "Underdog. Free on the App Store and Google Play.", 12, 1.05),
    ],
    "U18": [
        ("t1", "This is the pre-party game we can't stop playing.", 2, 1.08),
        ("t2", "Two friends face off, and everyone bets on who wins. Points… or sips.", 6, 1.08),
        ("t3", "The host spins the wheel.", 8, 1.05),
        ("t4", "Build a pyramid of six cups, knock it down and rebuild it. Fastest wins.", 8, 1.08),
        ("t5", "Four of five bet on Kai. So Ava's the underdog.", 10, 1.05),
        ("t6", "Go!", 10, 1.0),
        ("t7", "And the winner is…", 130, 1.0),
        ("t8", "Ava! The underdog wins. Triple points for her one backer… and everyone else drinks.", 14, 1.08),
        ("t9", "Underdog. Free on the App Store and Google Play.", 12, 1.05),
    ],
    "U19": [
        ("c1", "You and your friends sit in a circle.", 2, 1.05),
        ("c2", "Then a challenge pops up. Two of you face off.", 8, 1.05),
        ("c3", "Everyone else secretly bets. Points… or sips. Nobody knows who bet on who.", 8, 1.05),
        ("c4", "The challenge?", 8, 1.0),
        ("c5", "Best dance move with a drink in hand. No spilling! The room votes.", 6, 1.05),
        ("c6", "Think about it. Who would you bet on?", 10, 1.0),
        ("c7", "Then comes the reveal. Four of five bet on Leo.", 10, 1.05),
        ("c8", "That makes Zoe the underdog. And if the underdog wins… it's triple.", 8, 1.05),
        ("c9", "Zoe wins.", 40, 1.0),
        ("c10", "Triple points for her one backer. Everyone else drinks.", 6, 1.05),
        ("c11", "Last time she won this standing on a chair. At her cousin's wedding.", 10, 1.02),
        ("c12", "What about you? Who's the underdog in your group?", 10, 1.0),
        ("c13", "Underdog. Free on the App Store and Google Play.", 10, 1.05),
    ],
    "U20": [
        ("d1", "Two friends face off. Everyone else bets in secret.", 2, 1.08),
        ("d2", "Back the underdog, and it pays triple. Points… or sips.", 6, 1.08),
        ("d3", "The challenge?", 8, 1.0),
        ("d4", "Guess the exact number of sips left in the other's drink. Closest guess wins.", 4, 1.08),
        ("d5", "You already know who you'd bet on.", 8, 1.05),
        ("d6", "And the result? Only Sam backed Priya.", 10, 1.05),
        ("d7", "Priya: spot on. Leo just stares at his drink.", 8, 1.05),
        ("d8", "Triple for Priya and Sam. Everyone who doubted her… drinks.", 6, 1.08),
        ("d9", "What about you? Who would you bet on?", 8, 1.0),
        ("d10", "Underdog. Free on the App Store and Google Play.", 10, 1.05),
    ],
    "U21": [
        ("e1", "POV: you're playing the best betting party game.", 2, 1.05),
        ("e2", "Two friends face off. Everyone else bets on who wins… in secret. Points… or sips.", 6, 1.08),
        ("e3", "The challenge?", 8, 1.0),
        ("e4", "Hold a mouthful of your drink while the room tries to crack you. First to laugh loses.", 4, 1.05),
        ("e5", "Then the phone goes round.", 8, 1.02),
        ("e6", "Only one of five backs Maya. A third or less… she's the underdog. Win, and it's triple.", 70, 1.05),
        ("e7", "Then the room tries everything.", 8, 1.02),
        ("e8", "Leo lasts… four seconds.", 60, 1.0),
        ("e9", "Maya wins. Triple points for her and her one backer. Everyone who doubted her… drinks.", 14, 1.06),
        ("e10", "Underdog. Free on the App Store and Google Play.", 10, 1.05),
    ],
    "U22": [
        ("g1", "Top three games to play at your next pregame. The last one is my favourite.", 2, 1.05),
        ("g2", "Number three: Most Likely To. Everyone points at who's most likely to… and whoever gets the most fingers drinks.", 12, 1.08),
        ("g3", "Number two: Never Have I Ever. Put a finger down if you've done it.", 12, 1.06),
        ("g4", "And number one… Underdog.", 14, 1.0),
        ("g5", "Two friends face off. Everyone else bets on who wins. Points… or sips.", 8, 1.06),
        ("g6", "Like: blind taste test. Eyes closed, the room hands you a drink. First to name it wins.", 6, 1.05),
        ("g7", "If a third of the room or less backs you, you're the underdog. And if you win… triple. Everyone who doubted you drinks.", 10, 1.06),
        ("g8", "Save this for Friday.", 12, 1.0),
        ("g9", "Underdog. Free on the App Store and Google Play.", 10, 1.05),
    ],
    "U23": [
        ("h1", "If a third of the room or less backs you… and you win… you all get triple.", 2, 1.02),
        ("h2", "Party games to play with friends. Part one: Underdog.", 30, 1.0),
        ("h3", "Your mission: back the winner.", 10, 1.0),
        ("h4", "Two players face off.", 8, 1.0),
        ("h5", "Everyone else bets on their phone. Points… or sips.", 6, 1.02),
        ("h6", "Like this one: bottle-cap shuffleboard. Flick a cap along the table. Closest to the edge without falling off wins.", 10, 1.04),
        ("h7", "Only two of six backed Ava. She's the underdog.", 50, 1.0),
        ("h8", "Ava wins. Triple for her and her backers. Everyone who doubted drinks three sips.", 40, 1.04),
        ("h9", "Final round? It counts double. That's times six.", 12, 1.0),
        ("h10", "Underdog. Free on the App Store and Google Play.", 12, 1.02),
    ],
    # Test 45 (31 Dec 2026): one idea (blindfolded champagne pour at a New Year's party), three openers, each fully re-staged
    "T45A": [
        ("o1", "We blindfolded the bartender… and the clumsy guy…", 2, 1.08),
        ("o2", "then bet on who pours better.", 2, 1.08),
        ("b1", "Blindfolded pour: pour a drink to the halfway line with eyes closed. Closest wins.", 6, 1.2),
        ("b2", "Five of six bet sips on the bartender.", 6, 1.08),
        ("b3", "The bartender…", 6, 1.0),
        ("b3b", "way too much.", 26, 1.0),
        ("b4", "Kai…", 8, 1.0),
        ("b4b", "right on the line.", 22, 1.0),
        ("b5", "Kai wins. You backed the underdog: triple points.", 8, 1.08),
        ("b6", "Everyone else drinks three sips.", 2, 1.08),
        ("b7", "Send this to your bartender friend.", 8, 1.0),
        ("b8", "Underdog. Free on the App Store and Google Play.", 6, 1.08),
    ],
    "T45B": [
        ("o1", "Everyone at this party bet on the bartender.", 2, 1.02),
        ("o2", "You bet on the guy who spills everything.", 4, 1.0),
        ("b1", "Blindfolded pour: pour a drink to the halfway line with eyes closed. Closest wins.", 6, 1.2),
        ("b2", "Five of six bet sips on the bartender.", 6, 1.08),
        ("b3", "The bartender…", 6, 1.0),
        ("b3b", "way too much.", 26, 1.0),
        ("b4", "Kai…", 8, 1.0),
        ("b4b", "right on the line.", 22, 1.0),
        ("b5", "Kai wins. You backed the underdog: triple points.", 8, 1.08),
        ("b6", "Everyone else drinks three sips.", 2, 1.08),
        ("b7", "Send this to your bartender friend.", 8, 1.0),
        ("b8", "Underdog. Free on the App Store and Google Play.", 6, 1.08),
    ],
    "T45C": [
        ("o1", "Nobody bet on the clumsy guy.", 2, 1.0),
        ("o2", "Big mistake.", 4, 1.0),
        ("b1", "Blindfolded pour: pour a drink to the halfway line with eyes closed. Closest wins.", 6, 1.2),
        ("b2", "Five of six bet sips on the bartender.", 6, 1.08),
        ("b3", "The bartender…", 6, 1.0),
        ("b3b", "way too much.", 26, 1.0),
        ("b4", "Kai…", 8, 1.0),
        ("b4b", "right on the line.", 22, 1.0),
        ("b5", "Kai wins. You backed the underdog: triple points.", 8, 1.08),
        ("b6", "Everyone else drinks three sips.", 2, 1.08),
        ("b7", "Send this to your bartender friend.", 8, 1.0),
        ("b8", "Underdog. Free on the App Store and Google Play.", 6, 1.08),
    ],
    # Test 47 (1 Jan 2027): one broad concept (the friend nobody bets on, in a face challenge), two reels that share NOTHING
    # but the concept: different challenge, cast, set, lines, voice, music. A = one long build, B = small results on the way.
    "T47A": [
        ("o1", "The friend who never stops talking… challenged the swimmer.", 2, 1.14),
        ("b1", "Who can hold their breath the longest?", 6, 1.1),
        ("b2", "Five bet sips on the swimmer. You back the talker.", 4, 1.14),
        ("b3", "Thirty seconds.", 10, 1.0),
        ("b3b", "Sixty.", 30, 1.0),
        ("b4", "The swimmer's turning purple…", 12, 1.05),
        ("b4b", "She gasps.", 18, 1.0),
        ("b5", "Seventy seconds of silence. A personal record.", 10, 1.12),
        ("b6", "Only you backed the underdog: triple points. Everyone else drinks.", 4, 1.2),
        ("b7", "Send this to the friend who never shuts up.", 6, 1.1),
        ("b8", "Underdog. Free on the App Store and Google Play.", 4, 1.15),
    ],
    "T47B": [
        ("o1", "Our poker-face friend… versus the most dramatic guy we know.", 2, 1.12),
        ("b1", "Who can take a sip of something sour, lemon juice, pickle juice or any drink, with less of a reaction?", 4, 1.32),
        ("b2", "Everyone bets sips on her. You take the drama king.", 4, 1.15),
        ("b3", "Pickle juice. Zoe: nothing.", 8, 1.05),
        ("b4", "Jordan… also nothing?!", 10, 1.0),
        ("b5", "Then… her eye twitches.", 12, 1.0),
        ("b6", "Jordan wins! One bet on him makes him the underdog, so your points triple.", 8, 1.18),
        ("b7", "The five doubters? Three sips each.", 2, 1.12),
        ("b8", "Send this to your most dramatic friend.", 6, 1.08),
        ("b9", "Underdog. It's free on the App Store and Google Play.", 4, 1.15),
    ],
    "U24": [
        ("k1", "This game is pure trash talk… and a LOT of betting.", 2, 1.05),
        ("k2", "Two friends face off. Everyone else bets on who wins. Points… or sips.", 6, 1.1),
        ("k3", "Tonight's challenge: best bar-fight-style trash talk, all friendly, in fifteen seconds. The room votes.", 8, 1.08),
        ("k4", "Phones up. Place your bets.", 8, 1.05),
        ("k5", "Four of five bet on Kai. That makes Priya the underdog.", 8, 1.06),
        ("k6", "Kai goes first.", 8, 1.05),
        ("k7", "Then Priya.", 70, 1.0),
        ("k8", "The room votes… Priya.", 70, 1.0),
        ("k9", "Her one backer? Triple points. Everyone who doubted her… drinks three.", 12, 1.06),
        ("k10", "Underdog. Free on the App Store and Google Play.", 10, 1.05),
    ],
}
VOICE = "kokoro:am_michael"
TAIL = {"U3": 66, "U1": 54, "U2": 60, "U4": 60, "U5": 66, "U6": 66, "U7": 66, "U8": 66, "U9": 66, "U10": 66, "U11": 66, "U12": 66, "U13": 66, "U14": 66, "U15": 66, "U16": 66, "U17": 66, "U18": 66, "U19": 66, "U20": 66, "U21": 66, "U22": 66, "U23": 66, "U24": 66, "T45A": 45, "T45B": 45, "T45C": 45, "T47A": 36, "T47B": 40}
VOICES = {"U5": "kokoro:af_heart", "U6": "kokoro-la:ef_dora", "U10": "kokoro:af_heart", "U12": "kokoro-la:ef_dora", "U15": "kokoro:af_heart", "U16": "kokoro-la:ef_dora", "U18": "kokoro:af_heart", "U19": "kokoro:af_heart", "U21": "kokoro:af_heart", "U22": "kokoro:af_bella", "U23": "kokoro:bm_george", "U24": "kokoro:am_puck", "T45A": "kokoro:af_heart", "T45B": "kokoro:am_michael", "T45C": "kokoro:af_bella", "T47A": "kokoro:bm_george", "T47B": "kokoro:af_sky"}  # others: VOICE
LANGS = {"U6": "es", "U12": "es", "U16": "es"}  # end-card hold after the last line (frames)


def main():
    import mlx_whisper
    tmpdir = Path(sys.argv[1])
    cut = sys.argv[2]
    tmpdir.mkdir(parents=True, exist_ok=True)
    t = {"vo": {}, "dur": {}, "words": []}
    A, cur = {}, 0
    for i, text, gap, speed in LINES[cut]:
        p = tmpdir / f"{cut}_{i}.wav"
        if p.exists():
            a = vo._read_wav(p)
        else:
            a = _gaps(vo.synth(text, VOICES.get(cut, VOICE), speed), vo.SR, 0.42)
            nz = np.flatnonzero(np.abs(a) > 0.02 * np.abs(a).max())
            a = a[max(0, nz[0] - int(0.04 * vo.SR)):] if len(nz) else a
            vo._write_wav(p, a)
        A[i] = a
        cur += gap
        t["vo"][i] = cur
        d = int(np.ceil(len(a) / vo.SR * FPS))
        t["dur"][i] = d
        r = mlx_whisper.transcribe(str(p), path_or_hf_repo="mlx-community/whisper-large-v3-turbo", language=LANGS.get(cut, "en"), word_timestamps=True)
        heard = r["text"].strip()
        for seg in r["segments"]:
            for w in seg.get("words", []):
                t["words"].append({"line": i, "w": w["word"].strip(), "s": cur + int(round(w["start"] * FPS)), "e": cur + int(round(w["end"] * FPS))})
        print(i, cur, d, "|", heard, flush=True)
        cur += d
    t["end"] = cur + 6
    t["total"] = cur + TAIL[cut]
    track = np.zeros(int(t["total"] / FPS * vo.SR) + vo.SR)
    for i, *_ in LINES[cut]:
        s0 = int(t["vo"][i] / FPS * vo.SR)
        a = A[i] / max(1e-6, np.abs(A[i]).max()) * 0.8
        track[s0:s0 + len(a)] += a[: len(track) - s0]
    vo._write_wav(ROOT / f"public/vo/u_{cut}.wav", track[: int(t["total"] / FPS * vo.SR)])
    (ROOT / f"src/reels/u{cut}_timeline.json").write_text(json.dumps(t, indent=1))
    print("total", t["total"], "frames =", round(t["total"] / FPS, 1), "s")


if __name__ == "__main__":
    main()
