"""Test 23 "shark bones" (14 Dec 2026): guess-along, family (Classic, points). Plan: reel-research/tests/TEST23_playalong.md.
Real bank question basic-0bpi9g1 (SPOKEN_CLOSEST): "How many bones does a shark have?" -> 0 (cartilage).
Dad (favourite) says 200, Grandma (underdog) says zero; everyone bets on Dad except YOU -> Grandma wins, you x3.

Usage: ~/.local/reeltools/bin/python reel-research/tools/t23_build_vo.py <tmpdir> [A|LA]
Writes public/vo/t23_<cut>.wav, src/reels/t23<cut>_timeline.json, reel-research/voice/t23<cut>_picks.json.
"""
import json, re, sys, unicodedata
from pathlib import Path
import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
import vo  # noqa: E402
from t21_build_vo import _gaps  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
FPS = 30
LINES = {
    "A": [
        ("h1", "How many bones does a shark have?", "how many bones does a shark have"),
        ("h2", "Quick. Guess.", "quick guess"),
        ("d1", "Dad says… easily two hundred.", "dad says easily two hundred"),
        ("g1", "Grandma says… zero?", "grandma says zero"),
        ("f1", "Everyone laughed… and bet on Dad.", "everyone laughed and bet on dad"),
        ("f2", "Except… you.", "except you"),
        ("x1", "Nobody believed her. So if she's right… you win triple points.", "nobody believed her so if shes right you win triple points"),
        ("r1", "The answer is…", "the answer is"),
        ("r2", "Zero.", "zero"),
        ("r3", "Sharks don't have a single bone. It's all cartilage.", "sharks dont have a single bone its all cartilage"),
        ("w1", "Grandma wins. And you? Triple points.", "grandma wins and you triple points"),
        ("e1", "Never bet against Grandma.", "never bet against grandma"),
        ("e2", "So… what did you guess?", "so what did you guess"),
    ],
    "LA": [
        ("h1", "¿Cuántos huesos tiene un tiburón?", "cuantos huesos tiene un tiburon"),
        ("h2", "Rápido. Adivina.", "rapido adivina"),
        ("d1", "Papá dice… fácil, doscientos.", "papa dice facil doscientos"),
        ("g1", "La abuela dice… ¿cero?", "la abuela dice cero"),
        ("f1", "Todos se rieron… y le apostaron a papá.", "todos se rieron y le apostaron a papa"),
        ("f2", "Menos… tú.", "menos tu"),
        ("x1", "Nadie le creyó. Así que si tiene razón… ganas el triple de puntos.", "nadie le creyo asi que si tiene razon ganas el triple de puntos"),
        ("r1", "La respuesta es…", "la respuesta es"),
        ("r2", "Cero.", "cero"),
        ("r3", "Los tiburones no tienen ni un solo hueso. Todo es cartílago.", "los tiburones no tienen ni un solo hueso todo es cartilago"),
        ("w1", "Gana la abuela. ¿Y tú? Triple de puntos.", "gana la abuela y tu triple de puntos"),
        ("e1", "Nunca apuestes contra la abuela.", "nunca apuestes contra la abuela"),
        ("e2", "Entonces… ¿tú qué adivinaste?", "entonces tu que adivinaste"),
    ],
    "B": [
        ("h1", "How many bones is a newborn baby born with?", "how many bones is a newborn baby born with"),
        ("h2", "Quick. Guess.", "quick guess"),
        ("d1", "The med student says… two hundred and six. Obviously.", "the med student says two hundred and six obviously"),
        ("g1", "The guy who skipped biology says… three hundred?", "the guy who skipped biology says three hundred"),
        ("f1", "Everyone laughed… and bet on the med student.", "everyone laughed and bet on the med student"),
        ("f2", "Except… you.", "except you"),
        ("x1", "Nobody believed him. So if he's closest… you win triple points.", "nobody believed him so if hes closest you win triple points"),
        ("r1", "The answer is…", "the answer is"),
        ("r2", "About three hundred.", "about three hundred"),
        ("r3", "Babies have more bones than adults. They fuse as you grow.", "babies have more bones than adults they fuse as you grow"),
        ("w1", "Closest guess wins. And you? Triple points.", "closest guess wins and you triple points"),
        ("e1", "Never trust the med student.", "never trust the med student"),
        ("e2", "So… what did you guess?", "so what did you guess"),
    ],
    "BLA": [
        ("h1", "¿Con cuántos huesos nace un bebé?", "con cuantos huesos nace un bebe"),
        ("h2", "Rápido. Adivina.", "rapido adivina"),
        ("d1", "La estudiante de medicina dice… doscientos seis. Obvio.", "la estudiante de medicina dice doscientos seis obvio"),
        ("g1", "El que se saltó biología dice… ¿trescientos?", "el que se salto biologia dice trescientos"),
        ("f1", "Todos se rieron… y le apostaron a la estudiante de medicina.", "todos se rieron y le apostaron a la estudiante de medicina"),
        ("f2", "Menos… tú.", "menos tu"),
        ("x1", "Nadie le creyó. Así que si se acerca más… ganas el triple de puntos.", "nadie le creyo asi que si se acerca mas ganas el triple de puntos"),
        ("r1", "La respuesta es…", "la respuesta es"),
        ("r2", "Unos trescientos.", "unos trescientos"),
        ("r3", "Los bebés tienen más huesos que los adultos. Se fusionan al crecer.", "los bebes tienen mas huesos que los adultos se fusionan al crecer"),
        ("w1", "Gana el que más se acerca. ¿Y tú? Triple de puntos.", "gana el que mas se acerca y tu triple de puntos"),
        ("e1", "Nunca confíes en la estudiante de medicina.", "nunca confies en la estudiante de medicina"),
        ("e2", "Entonces… ¿tú qué adivinaste?", "entonces tu que adivinaste"),
    ],
    "C": [
        ("h1", "About how many years ago did the last woolly mammoths die out?", "about how many years ago did the last woolly mammoths die out"),
        ("h2", "Quick. Guess.", "quick guess"),
        ("d1", "My aunt, the quiz champion, says… ten thousand. At least.", "my aunt the quiz champion says ten thousand at least"),
        ("g1", "Grandpa says… four thousand?", "grandpa says four thousand"),
        ("f1", "Everyone laughed… and bet on my aunt.", "everyone laughed and bet on my aunt"),
        ("f2", "Except… you.", "except you"),
        ("x1", "Nobody believed him. So if he's closest… you win triple points.", "nobody believed him so if hes closest you win triple points"),
        ("r1", "The answer is…", "the answer is"),
        ("r2", "About four thousand years.", "about four thousand years"),
        ("r3", "Mammoths were still alive when the pyramids were built.", "mammoths were still alive when the pyramids were built"),
        ("w1", "Grandpa wins. And you? Triple points.", "grandpa wins and you triple points"),
        ("e1", "Never bet against Grandpa.", "never bet against grandpa"),
        ("e2", "So… what did you guess?", "so what did you guess"),
    ],
    "D": [
        ("h1", "The shortest war ever lasted how many minutes?", "the shortest war ever lasted how many minutes"),
        ("h2", "Quick. Guess.", "quick guess"),
        ("d1", "The history buff says… a week. Easy.", "the history buff says a week easy"),
        ("g1", "The girl who was on her phone says… forty minutes?", "the girl who was on her phone says forty minutes"),
        ("f1", "Everyone laughed… and bet on the history buff.", "everyone laughed and bet on the history buff"),
        ("f2", "Except… you.", "except you"),
        ("x1", "Nobody believed her. So if she's closest… you win triple points.", "nobody believed her so if shes closest you win triple points"),
        ("r1", "The answer is…", "the answer is"),
        ("r2", "About thirty-eight minutes.", "about thirty eight minutes"),
        ("r3", "Britain against Zanzibar, in eighteen ninety-six. Over before breakfast was cold.", "britain against zanzibar in eighteen ninety six over before breakfast was cold"),
        ("w1", "She was closest. And you? Triple points.", "she was closest and you triple points"),
        ("e1", "Send this to your history buff.", "send this to your history buff"),
        ("e2", "And tell us… what did you guess?", "and tell us what did you guess"),
    ],
    "CL": [
        ("h1", "About how many years ago did the last woolly mammoths die out?", "about how many years ago did the last woolly mammoths die out"),
        ("h2", "Quick, guess. Grandpa's answer split the whole table.", "quick guess grandpas answer split the whole table"),
        ("d1", "My aunt, the quiz champion, says… ten thousand. At least.", "my aunt the quiz champion says ten thousand at least"),
        ("g1", "Then Grandpa says… four thousand?", "then grandpa says four thousand"),
        ("f1", "Everyone laughed… and bet on my aunt.", "everyone laughed and bet on my aunt"),
        ("f2", "Except… you.", "except you"),
        ("x1", "Because if Grandpa's right… you win triple points.", "because if grandpas right you win triple points"),
        ("r1", "One clue: it involves the pyramids. The answer is…", "one clue it involves the pyramids the answer is"),
        ("r2", "About four thousand years.", "about four thousand years"),
        ("r3", "Mammoths were still alive when the pyramids were built.", "mammoths were still alive when the pyramids were built"),
        ("w1", "Grandpa wins. And you? Triple points. But how did Grandpa know?", "grandpa wins and you triple points but how did grandpa know"),
        ("e1", "He read it on a cereal box.", "he read it on a cereal box"),
        ("e2", "So… what did you guess?", "so what did you guess"),
    ],
    "CLLA": [
        ("h1", "¿Hace unos cuántos años se extinguieron los últimos mamuts lanudos?", "hace unos cuantos anos se extinguieron los ultimos mamuts lanudos"),
        ("h2", "Rápido, adivina. La respuesta del abuelo dividió la mesa.", "rapido adivina la respuesta del abuelo dividio la mesa"),
        ("d1", "Mi tía, la campeona de trivia, dice… diez mil. Como mínimo.", "mi tia la campeona de trivia dice diez mil como minimo"),
        ("g1", "Luego el abuelo dice… ¿cuatro mil?", "luego el abuelo dice cuatro mil"),
        ("f1", "Todos se rieron… y le apostaron a mi tía.", "todos se rieron y le apostaron a mi tia"),
        ("f2", "Menos… tú.", "menos tu"),
        ("x1", "Porque si el abuelo tiene razón… ganas el triple de puntos.", "porque si el abuelo tiene razon ganas el triple de puntos"),
        ("r1", "Una pista: tiene que ver con las pirámides. La respuesta es…", "una pista tiene que ver con las piramides la respuesta es"),
        ("r2", "Hace unos cuatro mil años.", "hace unos cuatro mil anos"),
        ("r3", "Los mamuts seguían vivos cuando se construyeron las pirámides.", "los mamuts seguian vivos cuando se construyeron las piramides"),
        ("w1", "Gana el abuelo. ¿Y tú? Triple de puntos. Pero… ¿cómo lo sabía?", "gana el abuelo y tu triple de puntos pero como lo sabia"),
        ("e1", "Lo leyó en una caja de cereales.", "lo leyo en una caja de cereales"),
        ("e2", "Entonces… ¿tú qué adivinaste?", "entonces tu que adivinaste"),
    ],
    "N": [
        ("h1", "How tall was Napoleon, in centimeters?", "how tall was napoleon in centimeters"),
        ("h2", "Quick, guess. Only one person at the table got it right.", "quick guess only one person at the table got it right"),
        ("d1", "My uncle, the history teacher, says… one fifty. He was tiny.", "my uncle the history teacher says one fifty he was tiny"),
        ("g1", "Then my quiet cousin says… one seventy?", "then my quiet cousin says one seventy"),
        ("f1", "Everyone laughed… and bet on my uncle.", "everyone laughed and bet on my uncle"),
        ("f2", "Except… you.", "except you"),
        ("x1", "Because if she's right… you win triple points.", "because if shes right you win triple points"),
        ("r1", "One clue: blame the British cartoonists. The answer is…", "one clue blame the british cartoonists the answer is"),
        ("r2", "About a hundred and seventy.", "about a hundred and seventy"),
        ("r3", "Average for his time. British cartoons made him look tiny.", "average for his time british cartoons made him look tiny"),
        ("w1", "My cousin wins. And you? Triple points. But how did she know?", "my cousin wins and you triple points but how did she know"),
        ("e1", "She'd seen his coat in a museum.", "shed seen his coat in a museum"),
        ("e2", "So… what did you guess?", "so what did you guess"),
    ],
    "F": [
        ("h1", "How many lakes does Finland have?", "how many lakes does finland have"),
        ("h2", "Quick, guess. Even the closest guess was way off.", "quick guess even the closest guess was way off"),
        ("d1", "The geography nerd says… five thousand. Max.", "the geography nerd says five thousand max"),
        ("g1", "Then the guy who's never left town says… a hundred thousand?", "then the guy whos never left town says a hundred thousand"),
        ("f1", "Everyone laughed… and bet on the geography nerd.", "everyone laughed and bet on the geography nerd"),
        ("f2", "Except… you.", "except you"),
        ("x1", "Because if he's closest… you win triple points.", "because if hes closest you win triple points"),
        ("r1", "One clue: they call it the land of a thousand lakes. That's a lie. The answer is…", "one clue they call it the land of a thousand lakes thats a lie the answer is"),
        ("r2", "About a hundred and eighty-eight thousand.", "about a hundred and eighty eight thousand"),
        ("r3", "Not a thousand lakes. A hundred and eighty-eight thousand.", "not a thousand lakes a hundred and eighty eight thousand"),
        ("w1", "He was closest. And you? Triple points. But how did he guess so high?", "he was closest and you triple points but how did he guess so high"),
        ("e1", "He thought we were counting mosquitoes.", "he thought we were counting mosquitoes"),
        ("e2", "So… what did you guess?", "so what did you guess"),
    ],
    "K": [
        ("h1", "How many hours a day does a koala sleep?", "how many hours a day does a koala sleep"),
        ("h2", "Quick. Guess before the uncle.", "quick guess before the uncle"),
        ("d1", "The auntie who's seen every documentary says… twelve.", "the auntie whos seen every documentary says twelve"),
        ("g1", "The uncle wakes up from his nap… twenty?", "the uncle wakes up from his nap twenty"),
        ("f1", "Everyone bet on my auntie.", "everyone bet on my auntie"),
        ("f2", "Except… you.", "except you"),
        ("x1", "If he's right… triple points.", "if hes right triple points"),
        ("r1", "Clue: more than your Christmas nap.", "clue more than your christmas nap"),
        ("r2", "Twenty hours.", "twenty hours"),
        ("w1", "Uncle wins. You? Triple points.", "uncle wins you triple points"),
        ("e2", "What did you guess?", "what did you guess"),
    ],
    "H": [
        ("h1", "How many years did the Hundred Years' War actually last?", "how many years did the hundred years war actually last"),
        ("h2", "Quick. Guess before the podcast guy.", "quick guess before the podcast guy"),
        ("d1", "The history podcast guy says… a hundred. It's in the name.", "the history podcast guy says a hundred its in the name"),
        ("g1", "His friend, barely listening… like, a hundred and twenty?", "his friend barely listening like a hundred and twenty"),
        ("f1", "Everyone bet on him.", "everyone bet on him"),
        ("f2", "Except… you.", "except you"),
        ("x1", "If she's closer… triple points.", "if shes closer triple points"),
        ("r1", "Clue: the name lies.", "clue the name lies"),
        ("r2", "A hundred and sixteen years.", "a hundred and sixteen years"),
        ("w1", "She was closer. You? Triple points.", "she was closer you triple points"),
        ("e2", "What did you guess?", "what did you guess"),
    ],
    "NLA": [
        ("h1", "Todos tenemos un tío que jura que Napoleón era bajito.", "todos tenemos un tio que jura que napoleon era bajito"),
        ("h2", "¿Cuánto medía Napoleón, en centímetros? Adivina rápido.", "cuanto media napoleon en centimetros adivina rapido"),
        ("d1", "Mi tío, el profe de historia, dice… ciento cincuenta. Era bajito.", "mi tio el profe de historia dice ciento cincuenta era bajito"),
        ("g1", "Luego mi prima, la callada, dice… ¿ciento setenta?", "luego mi prima la callada dice ciento setenta"),
        ("f1", "Todos se rieron… y le apostaron a mi tío.", "todos se rieron y le apostaron a mi tio"),
        ("f2", "Menos… tú.", "menos tu"),
        ("x1", "Porque si ella tiene razón… ganas el triple de puntos.", "porque si ella tiene razon ganas el triple de puntos"),
        ("r1", "Una pista: la culpa es de los caricaturistas británicos. La respuesta es…", "una pista la culpa es de los caricaturistas britanicos la respuesta es"),
        ("r2", "Unos ciento setenta centímetros.", "unos ciento setenta centimetros"),
        ("r3", "Normal para su época. Las caricaturas británicas lo hicieron ver bajito.", "normal para su epoca las caricaturas britanicas lo hicieron ver bajito"),
        ("w1", "Gana mi prima. ¿Y tú? Triple de puntos. Pero… ¿cómo lo sabía?", "gana mi prima y tu triple de puntos pero como lo sabia"),
        ("e1", "Había visto su abrigo en un museo.", "habia visto su abrigo en un museo"),
        ("e2", "Entonces… ¿tú qué adivinaste?", "entonces tu que adivinaste"),
    ],
    "HB": [
        ("h1", "How many times does your heart beat in one day?", "how many times does your heart beat in one day"),
        ("h2", "Quick, guess. Only one person in the room got it right.", "quick guess only one person in the room got it right"),
        ("d1", "The smartwatch guy says… ten thousand. His watch told him.", "the smartwatch guy says ten thousand his watch told him"),
        ("g1", "Then the guy who slept through biology says… a hundred thousand?", "then the guy who slept through biology says a hundred thousand"),
        ("f1", "Everyone laughed… and bet on the smartwatch.", "everyone laughed and bet on the smartwatch"),
        ("f2", "Except… you.", "except you"),
        ("x1", "Because if he's right… you win triple points.", "because if hes right you win triple points"),
        ("r1", "One clue: about seventy beats a minute. The answer is…", "one clue about seventy beats a minute the answer is"),
        ("r2", "About a hundred thousand.", "about a hundred thousand"),
        ("r3", "Seventy a minute, all day, all night. It adds up fast.", "seventy a minute all day all night it adds up fast"),
        ("w1", "The biology guy wins. And you? Triple points. But how did he know?", "the biology guy wins and you triple points but how did he know"),
        ("e1", "He counted his pulse… while the smartwatch guy was talking.", "he counted his pulse while the smartwatch guy was talking"),
        ("e2", "So… what did you guess?", "so what did you guess"),
    ],
    "P": [
        ("h1", "In this party game…", "in this party game"),
        ("h1a", "the friend nobody believes in…", "the friend nobody believes in"),
        ("h1c", "can win you triple points… or sips.", "can win you triple points or sips"),
        ("h1b", "Two friends face off. Everyone else bets on who wins.", "two friends face off everyone else bets on who wins"),
        ("h2", "Like this. How many countries are in Africa?", "like this how many countries are in africa"),
        ("d1", "The podcast guy says… thirty. Easy.", "the podcast guy says thirty easy"),
        ("g1", "She wasn't even listening… fifty-four?", "she wasnt even listening fifty four"),
        ("f1", "Everyone bet on him.", "everyone bet on him"),
        ("f2", "Except… you.", "except you"),
        ("x1", "And here's the trick. A third of the votes, or fewer? She's the underdog. You win triple points.", "and heres the trick a third of the votes or fewer shes the underdog you win triple points"),
        ("r1", "The answer is…", "the answer is"),
        ("r2", "Fifty-four. Exactly.", "fifty four exactly"),
        ("w1", "She wins. And you? Triple points. But that's not even the best part.", "she wins and you triple points but thats not even the best part"),
        ("e1", "Next round, the wheel picks a dare… or a question you wrote yourself.", "next round the wheel picks a dare or a question you wrote yourself"),
        ("e2", "It's free. Who's the underdog in your group?", "its free whos the underdog in your group"),
    ],

    "DI": [
        ("h1", "How many dots are on a standard pair of dice?", "how many dots are on a standard pair of dice"),
        ("h2", "Quick, guess.", "quick guess"),
        ("d1", "Grandpa, sixty years of board games, says… thirty-six.", "grandpa sixty years of board games says thirty six"),
        ("g1", "Then the son-in-law who has never won once says… forty-two?", "then the son in law who has never won once says forty two"),
        ("f1", "Everyone laughed… and backed Grandpa.", "everyone laughed and backed grandpa"),
        ("f2", "Except… you.", "except you"),
        ("r1", "One clue: opposite sides always add up to seven. The answer is…", "one clue opposite sides always add up to seven the answer is"),
        ("r2", "Forty-two.", "forty two"),
        ("x0", "And you? You were the only one who backed him.", "and you you were the only one who backed him"),
        ("x1", "A third of the votes or fewer makes him the underdog… so you win triple points.", "a third of the votes or fewer makes him the underdog so you win triple points"),
        ("w1", "Never bet against the son-in-law.", "never bet against the son in law"),
        ("e2", "So… what did you guess?", "so what did you guess"),
    ],
    "HR": [
        ("h1", "In this party game…", "in this party game"),
        ("h1a", "nobody bets on you…", "nobody bets on you"),
        ("h1c", "so when you win… it's triple points.", "so when you win its triple points"),
        ("h1b", "And everyone who doubted you? In party mode… they drink.", "and everyone who doubted you in party mode they drink"),
        ("h2", "Like this. How many hairs are on the average human head?", "like this how many hairs are on the average human head"),
        ("d1", "The friend who's been doing her hair for forty minutes says… a million, easily.", "the friend whos been doing her hair for forty minutes says a million easily"),
        ("g1", "And you, with your buzz cut… a hundred thousand?", "and you with your buzz cut a hundred thousand"),
        ("f1", "Everyone laughed… and bet on her.", "everyone laughed and bet on her"),
        ("f2", "Nobody… bet on you.", "nobody bet on you"),
        ("x1", "A third of the votes or fewer? You're the underdog. Win this… and it's triple.", "a third of the votes or fewer youre the underdog win this and its triple"),
        ("r1", "The answer is…", "the answer is"),
        ("r2", "About a hundred thousand.", "about a hundred thousand"),
        ("w1", "You win. Triple points. And everyone who laughed? Three sips each… or three cups of soda.", "you win triple points and everyone who laughed three sips each or three cups of soda"),
        ("e1", "Plus the wheel, dares, and questions you write yourself.", "plus the wheel dares and questions you write yourself"),
        ("e2", "It's free. Who in your group would never bet on you?", "its free who in your group would never bet on you"),
    ],
    "HA": [
        ("h1", "How many hairs are on the average human head?", "how many hairs are on the average human head"),
        ("h2", "Quick, guess.", "quick guess"),
        ("d1", "The friend who's been doing her hair for forty minutes says… a million, easily.", "the friend whos been doing her hair for forty minutes says a million easily"),
        ("g1", "Then the friend with the buzz cut says… a hundred thousand?", "then the friend with the buzz cut says a hundred thousand"),
        ("f1", "Everyone laughed… and backed her.", "everyone laughed and backed her"),
        ("f2", "Except… you.", "except you"),
        ("r1", "One clue: blondes have the most, redheads the fewest. The answer is…", "one clue blondes have the most redheads the fewest the answer is"),
        ("r2", "About a hundred thousand.", "about a hundred thousand"),
        ("x0", "And you? You were the only one who backed him.", "and you you were the only one who backed him"),
        ("x1", "A third of the votes or fewer makes him the underdog… so you win triple points.", "a third of the votes or fewer makes him the underdog so you win triple points"),
        ("w1", "Never bet against the buzz cut.", "never bet against the buzz cut"),
        ("e2", "So… what did you guess?", "so what did you guess"),
    ],
    "WH": [
        ("h1", "How much does a blue whale's heart weigh, in kilograms?", "how much does a blue whales heart weigh in kilograms"),
        ("h2", "Quick, guess.", "quick guess"),
        ("d1", "Your uncle, carving the turkey, says… a thousand kilos. Easy.", "your uncle carving the turkey says a thousand kilos easy"),
        ("g1", "Then his quiet sister-in-law says… a hundred and eighty?", "then his quiet sister in law says a hundred and eighty"),
        ("f1", "Everyone laughed… and backed him.", "everyone laughed and backed him"),
        ("f2", "Except… you.", "except you"),
        ("r1", "One clue: it's about the size of a bumper car. The answer is…", "one clue its about the size of a bumper car the answer is"),
        ("r2", "About a hundred and eighty kilos.", "about a hundred and eighty kilos"),
        ("x0", "And you? You were the only one who backed her.", "and you you were the only one who backed her"),
        ("x1", "A third of the votes or fewer makes her the underdog… so you win triple points.", "a third of the votes or fewer makes her the underdog so you win triple points"),
        ("w1", "Never bet against the quiet one.", "never bet against the quiet one"),
        ("e2", "So… what did you guess?", "so what did you guess"),
    ],
    "EL": [
        ("h1", "¿Cuántos meses dura el embarazo de una elefanta?", "cuantos meses dura el embarazo de una elefanta"),
        ("h2", "Adivina rápido.", "adivina rapido"),
        ("d1", "La tía, con cuatro hijos, dice… ¡nueve, como todas!", "la tia con cuatro hijos dice nueve como todas"),
        ("g1", "Luego el primo de los documentales dice… ¿dos años?", "luego el primo de los documentales dice dos anos"),
        ("f1", "Todos se rieron… y le apostaron a la tía.", "todos se rieron y le apostaron a la tia"),
        ("f2", "Menos… tú.", "menos tu"),
        ("x1", "Porque si él se acerca más… ganas el triple de puntos.", "porque si el se acerca mas ganas el triple de puntos"),
        ("r1", "Una pista: es el embarazo más largo de todos los animales terrestres. La respuesta es…", "una pista es el embarazo mas largo de todos los animales terrestres la respuesta es"),
        ("r2", "Unos veintidós meses.", "unos veintidos meses"),
        ("r3", "Casi dos años. Las crías nacen pesando unos cien kilos.", "casi dos anos las crias nacen pesando unos cien kilos"),
        ("w1", "Gana el primo. ¿Y tú? Triple de puntos. Pero… ¿cómo lo sabía?", "gana el primo y tu triple de puntos pero como lo sabia"),
        ("e1", "Lo vio en un documental… obviamente.", "lo vio en un documental obviamente"),
        ("e2", "Entonces… ¿tú qué adivinaste?", "entonces tu que adivinaste"),
    ],

    "GT": [
        ("h1", "How long is a giraffe's tongue, in inches?", "how long is a giraffes tongue in inches"),
        ("h2", "Quick, guess.", "quick guess"),
        ("d1", "Your brother-in-law, who went on one safari, says… ten. He's seen one.", "your brother in law who went on one safari says ten hes seen one"),
        ("g1", "Then Grandma, a seamstress all her life, says… twenty?", "then grandma a seamstress all her life says twenty"),
        ("f1", "Everyone laughed… and backed him.", "everyone laughed and backed him"),
        ("f2", "Except… you.", "except you"),
        ("r1", "One clue: it's about your elbow to your fingertips. The answer is…", "one clue its about your elbow to your fingertips the answer is"),
        ("r2", "Eighteen to twenty inches!", "eighteen to twenty inches"),
        ("x0", "And you? You were the only one who backed her.", "and you you were the only one who backed her"),
        ("x1", "A third of the votes or fewer makes her the underdog… so you win triple points.", "a third of the votes or fewer makes her the underdog so you win triple points"),
        ("w1", "Never bet against Grandma.", "never bet against grandma"),
        ("e2", "So… what did you guess?", "so what did you guess"),
    ],
    "GH": [
        ("h1", "Grandma said twenty… and the whole table laughed at her.", "grandma said twenty and the whole table laughed at her"),
        ("h2", "How long is a giraffe's tongue, in inches? Guess.", "how long is a giraffes tongue in inches guess"),
        ("d1", "Your brother-in-law, who went on one safari, says… ten. He's seen one.", "your brother in law who went on one safari says ten hes seen one"),
        ("g1", "Grandma, a seamstress all her life, says… twenty.", "grandma a seamstress all her life says twenty"),
        ("f1", "Everyone laughed… and backed him.", "everyone laughed and backed him"),
        ("f2", "Except… you.", "except you"),
        ("r1", "One clue: it's about your elbow to your fingertips. The answer is…", "one clue its about your elbow to your fingertips the answer is"),
        ("r2", "Eighteen to twenty inches!", "eighteen to twenty inches"),
        ("x0", "And you? You were the only one who backed her.", "and you you were the only one who backed her"),
        ("x1", "A third of the votes or fewer makes her the underdog… so you win triple points.", "a third of the votes or fewer makes her the underdog so you win triple points"),
        ("w1", "Never bet against Grandma.", "never bet against grandma"),
        ("e2", "So… what did you guess?", "so what did you guess"),
    ],
    "GS": [
        ("h1", "How long is a giraffe's tongue, in inches?", "how long is a giraffes tongue in inches"),
        ("h2", "Guess.", "guess"),
        ("d1", "Your brother-in-law says… ten.", "your brother in law says ten"),
        ("g1", "Grandma says… twenty?", "grandma says twenty"),
        ("f1", "Everyone backed him.", "everyone backed him"),
        ("f2", "Except you.", "except you"),
        ("r1", "The answer is…", "the answer is"),
        ("r2", "Eighteen to twenty inches!", "eighteen to twenty inches"),
        ("x0", "And you?", "and you"),
        ("x1", "The only one who backed her… triple points.", "the only one who backed her triple points"),
        ("w1", "Never bet against Grandma.", "never bet against grandma"),
        ("e2", "What did you guess?", "what did you guess"),
    ],

}
VOICE = {"A": "kokoro:af_heart", "LA": "kokoro-la:ef_dora", "B": "kokoro:af_heart", "BLA": "kokoro-la:ef_dora", "C": "kokoro:af_heart", "D": "kokoro:af_heart", "CL": "kokoro:af_heart", "CLLA": "kokoro-la:ef_dora", "N": "kokoro:af_heart", "F": "kokoro:af_heart", "K": "kokoro:af_heart", "H": "kokoro:af_heart", "NLA": "kokoro-la:ef_dora", "HB": "kokoro:af_heart", "P": "kokoro:af_heart", "DI": "kokoro:af_heart", "HR": "kokoro:af_heart", "EL": "kokoro-la:em_alex", "HA": "kokoro:af_heart", "WH": "kokoro:af_heart", "GT": "kokoro:af_heart", "GH": "kokoro:af_heart", "GS": "kokoro:af_heart"}
LAST = ("K", "H")  # Test 30: answer is the last beat (no x-ray/explanation scene, no e1 joke)
OPENER = ("NLA", "P", "HR", "GH")
PITCH = ("P", "HR")  # pitch reels: the extra features play on the phone before the end card
TWIST = ("DI", "HA", "WH", "GT", "GH", "GS")  # Test 32: the x3 is revealed after the answer, as a twist  # P = "In this party game…" pitch opener (Test 33)  # native Spanish opener line before the question (S4)
SPEED = {"h1": 1.05, "h2": 1.1, "r1": 0.95, "r2": 0.9}  # BLA d1 was re-taken at 0.95 ("La" was swallowed at 1.05)


def timeline(D, cut="A"):
    HOLD = lambda n: int(round(30 * (1 + 0.3 * n)))
    t = {"vo": {}}
    v = t["vo"]
    def say(i, at):
        v[i] = at
        return at + D[i]
    e = say("h1", 3)
    for k, gap in (("h1a", 12), ("h1c", 10), ("h1b", 10)):  # pitch opener: one phrase per beat, with a short wait before each reveal
        if k in D:
            e = say(k, e + gap)
    e = say("h2", e + 4)
    t["c_dad"] = max(e + 6, (v["h2"] if cut in OPENER else v["h1"]) + HOLD(7))
    e = say("d1", t["c_dad"] + 4)
    t["c_gma"] = e + 6
    e = say("g1", t["c_gma"] + 8)
    t["laugh"] = e + 2
    t["c_fam"] = e + 16
    e = say("f1", t["c_fam"] + 4)
    t["chips"] = v["f1"] + int(D["f1"] * 0.55)
    e = say("f2", e + 4)
    t["you_chip"] = v["f2"] + 4
    if cut in TWIST:  # no rule before the answer: clue → answer → "and you?" → app takeover → payoff
        t["c_count"] = max(e + 10, v["f1"] + HOLD(6))
        e = say("r1", t["c_count"] + 4)
        t["zero"] = e + 30
        e = say("r2", t["zero"] + 2)
        t["c_app"] = e + 10
        e = say("x0", t["c_app"] + 4)
        e = say("x1", e + 8)
        t["alert"] = v["x1"] + int(D["x1"] * 0.35)
        t["c_xray"] = t["c_win"] = e + 8
        e = say("w1", t["c_win"] + 4)
        t["end"] = max(e + 10, v["w1"] + HOLD(5))
        e = say("e2", t["end"] + 8)
        t["total"] = max(t["end"] + 100, e + 45)
        t["dur"] = D
        return t
    t["c_app"] = max(e + 10, v["f1"] + HOLD(6))
    e = say("x1", t["c_app"] + 4)
    t["alert"] = v["x1"] + int(D["x1"] * 0.4)
    t["c_count"] = e + 8
    e = say("r1", t["c_count"] + 4)
    t["zero"] = e + 30
    e = say("r2", t["zero"] + 2)
    if cut in LAST:
        t["c_xray"] = t["c_win"] = e + 4
        e = say("w1", t["c_win"] + 4)
        t["end"] = max(e + 10, v["w1"] + HOLD(5))
        e = say("e2", t["end"] + 8)
        t["total"] = max(t["end"] + 100, e + 45)
        t["dur"] = D
        return t
    if "r3" in D:
        t["c_xray"] = e + 6
        e = say("r3", t["c_xray"] + 2)
        t["c_win"] = max(e + 8, v["r3"] + HOLD(9))
    else:
        t["c_xray"] = t["c_win"] = e + 4
    e = say("w1", t["c_win"] + 4)
    if cut in PITCH:  # pitch: the extra features play on the phone before the end card
        t["c_more"] = max(e + 8, v["w1"] + HOLD(6))
        e = say("e1", t["c_more"] + 4)
        t["end"] = e + 10
        e = say("e2", t["end"] + 6)
        t["total"] = max(t["end"] + 120, e + 60)
        t["dur"] = D
        return t
    t["end"] = max(e + 10, v["w1"] + HOLD(6))
    e = say("e1", t["end"] + 6)
    e = say("e2", e + 6)
    t["total"] = max(t["end"] + 150, e + 60)
    t["dur"] = D
    return t


def main():
    import mlx_whisper
    deacc = lambda x: "".join(c for c in unicodedata.normalize("NFD", x) if unicodedata.category(c) != "Mn")
    alias = {"206": ["doscientos", "seis"], "300": ["trescientos"], "10,000": ["ten", "thousand"], "4,000": ["four", "thousand"], "4000": ["four", "thousand"], "40": ["forty"], "38": ["thirty", "eight"], "1896": ["eighteen", "ninety", "six"], "200": ["two", "hundred"], "0": ["zero"], "206": ["two", "hundred", "and", "six"], "300": ["three", "hundred"], "200.": ["two", "hundred"], "20": ["twenty"], "12": ["twelve"], "100": ["a", "hundred"], "120": ["a", "hundred", "and", "twenty"], "116": ["a", "hundred", "and", "sixteen"], "150": ["ciento", "cincuenta"], "170": ["ciento", "setenta"], "10,000": ["ten", "thousand"], "100,000": ["a", "hundred", "thousand"], "30": ["thirty"], "54": ["fifty", "four"], "54?": ["fifty", "four"], "70": ["seventy"], "36": ["thirty", "six"], "42": ["forty", "two"], "42?": ["forty", "two"], "7": ["seven"], "1,000,000": ["a", "million"], "22": ["veintidos"], "9": ["nueve"], "100": ["a", "hundred"], "3": ["three"]}
    def norm(x):
        out = []
        for w in re.sub(r"[^a-z0-9' ]", " ", deacc(x.lower()).replace("-", " ")).replace("'", "").split():
            out += alias.get(w, [w])
        return out
    tmpdir = Path(sys.argv[1])
    cut = sys.argv[2] if len(sys.argv) > 2 else "A"
    lines = LINES[cut]
    tmpdir.mkdir(parents=True, exist_ok=True)
    A, D, picks = {}, {}, {}
    for i, text, want in lines:
        p = tmpdir / f"{i}.wav"
        if p.exists():
            a = vo._read_wav(p)
        else:
            a = _gaps(vo.synth(text, VOICE[cut], SPEED.get(i, 1.05) * (1.06 if cut in LAST else 1.08 if cut == "GS" else 1)), vo.SR, 0.4)
            if i == "h1":
                nz = np.flatnonzero(np.abs(a) > 0.02 * np.abs(a).max())
                a = a[max(0, nz[0] - int(0.04 * vo.SR)):] if len(nz) else a
            vo._write_wav(p, a)
        heard = mlx_whisper.transcribe(str(p), path_or_hf_repo="mlx-community/whisper-large-v3-turbo", **({"language": "es"} if cut in ("LA", "BLA", "CLLA", "NLA", "EL") else {"language": "en"}))["text"].strip()
        A[i] = a
        D[i] = int(np.ceil(len(a) / vo.SR * FPS))
        picks[i] = {"heard": heard, "match": norm(heard) == want.split(), "sec": round(len(a) / vo.SR, 2)}
        print(i, picks[i], flush=True)
    t = timeline(D, cut)
    t["spans"] = sorted([[t["vo"][i], t["vo"][i] + D[i]] for i, _, _ in lines])
    track = np.zeros(int(t["total"] / FPS * vo.SR) + vo.SR)
    for i, _, _ in lines:
        s0 = int(t["vo"][i] / FPS * vo.SR)
        a = A[i] / max(1e-6, np.abs(A[i]).max()) * 0.8
        track[s0:s0 + len(a)] += a[: len(track) - s0]
    vo._write_wav(ROOT / f"public/vo/t23_{cut}.wav", track[: int(t["total"] / FPS * vo.SR)])
    (ROOT / f"src/reels/t23{cut}_timeline.json").write_text(json.dumps(t, indent=1))
    (ROOT / f"reel-research/voice/t23{cut}_picks.json").write_text(json.dumps(picks, indent=1))
    print("total", t["total"], "frames =", round(t["total"] / FPS, 1), "s;", {k: t[k] for k in t if k not in ("vo", "dur", "spans")})
    print("MISMATCHES:", [i for i in picks if not picks[i]["match"]])


if __name__ == "__main__":
    main()
