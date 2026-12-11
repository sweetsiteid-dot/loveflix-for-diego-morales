/* =========================================
   LOVEFLIX | 1ST MONTH ANNIVERSARY
   KHADAVI ASHER ❤️ DIEGO MORALES
========================================= */


/* =========================================
   CONFIGURATION
========================================= */

const CORRECT_PIN = "2009";

const totalHearts = 5;
const totalAchievements = 6;

let heartsCollected = 0;
let completedAchievements = 0;

let achievements = {
    login: false,
    letter: false,
    quiz: false,
    memory: false,
    hearts: false,
    secret: false
};

let firstCard = null;
let secondCard = null;

let lockBoard = false;
let matchedPairs = 0;
let secretOpened = false;
let completionPopupShown = false;


/* =========================================
   LOADING SCREEN
========================================= */

window.addEventListener("load", () => {

    setTimeout(() => {

        const loadingScreen =
            document.getElementById("loadingScreen");

        const pinScreen =
            document.getElementById("pinScreen");

        if (loadingScreen) {
            loadingScreen.classList.add("hidden");
        }

        if (pinScreen) {
            pinScreen.classList.remove("hidden");
        }

    }, 2500);

});


/* =========================================
   PIN LOGIN
========================================= */

function checkPin() {

    const pinInput =
        document.getElementById("pinInput");

    const error =
        document.getElementById("pinError");

    const pinScreen =
        document.getElementById("pinScreen");

    const profileScreen =
        document.getElementById("profileScreen");

    if (!pinInput || !error) return;

    if (pinInput.value === CORRECT_PIN) {

        pinScreen.classList.add("hidden");

        profileScreen.classList.remove("hidden");

        error.textContent = "";

        unlockAchievement(
            "login",
            "First Login ❤️"
        );

    } else {

        error.textContent =
            "Wrong PIN, try again my love 😭";

        pinInput.value = "";

        pinInput.focus();

    }

}


/* =========================================
   ENTER LOVEFLIX
========================================= */

function enterLoveflix() {

    const profileScreen =
        document.getElementById("profileScreen");

    const mainApp =
        document.getElementById("mainApp");

    if (profileScreen) {
        profileScreen.classList.add("hidden");
    }

    if (mainApp) {
        mainApp.classList.remove("hidden");
    }

    const music =
        document.getElementById("bgMusic");

    if (music) {

        music.volume = 0.7;

        music.play().then(() => {

            updateMusicButton();

        }).catch(() => {

            console.log(
                "Tap Play Our Story to start Heavenly."
            );

        });

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================
   MUSIC CONTROL
========================================= */

function updateMusicButton() {

    const playButton =
        document.querySelector(".play-btn");

    const music =
        document.getElementById("bgMusic");

    if (!playButton || !music) return;

    playButton.innerHTML =
        music.paused
        ? "▶ Play Our Story"
        : "❚❚ Pause Music";

}

function toggleMusic() {

    const music =
        document.getElementById("bgMusic");

    if (!music) return;

    if (music.paused) {

        music.play().then(() => {

            updateMusicButton();

        }).catch(() => {

            updateMusicButton();

        });

    } else {

        music.pause();

        updateMusicButton();

    }

}


/* =========================================
   SCROLL HELPER
========================================= */

function scrollToSection(id) {

    const section =
        document.getElementById(id);

    if (!section) return;

    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* =========================================
   ACHIEVEMENT SYSTEM
========================================= */

function unlockAchievement(key, title) {

    if (!Object.prototype.hasOwnProperty.call(
        achievements,
        key
    )) {
        return;
    }

    if (achievements[key]) return;

    achievements[key] = true;

    completedAchievements++;

    showAchievementPopup(title);

    updateAchievementUI();

    updateProgress();

}


/* =========================================
   UPDATE ACHIEVEMENT UI
========================================= */

function updateAchievementUI() {

    const achievementData = {

        login: {
            id: "ach1",
            text: "✅ First Login"
        },

        letter: {
            id: "ach2",
            text: "✅ Read My Letter"
        },

        quiz: {
            id: "ach3",
            text: "✅ Love Quiz Master"
        },

        memory: {
            id: "ach4",
            text: "✅ Memory Hunter"
        },

        hearts: {
            id: "ach5",
            text: "✅ Hidden Heart Finder"
        },

        secret: {
            id: "ach6",
            text: "✅ First Month Completed"
        }

    };

    Object.keys(achievementData).forEach(key => {

        if (!achievements[key]) return;

        const achievement =
            document.getElementById(
                achievementData[key].id
            );

        if (!achievement) return;

        achievement.classList.add("done");

        achievement.textContent =
            achievementData[key].text;

    });

}


/* =========================================
   ACHIEVEMENT POPUP
========================================= */

let popupTimeout;

function showAchievementPopup(title) {

    const popup =
        document.getElementById(
            "achievementPopup"
        );

    if (!popup) return;

    popup.textContent =
        "🏆 Achievement Unlocked! " + title;

    popup.classList.add("show");

    clearTimeout(popupTimeout);

    popupTimeout = setTimeout(() => {

        popup.classList.remove("show");

    }, 3000);

}


/* =========================================
   PROGRESS BAR
========================================= */

function updateProgress() {

    const progress =
        document.getElementById(
            "seasonProgress"
        );

    const progressText =
        document.getElementById(
            "progressText"
        );

    const seasonBadge =
        document.getElementById(
            "seasonBadge"
        );

    const percent =
        (completedAchievements /
        totalAchievements) * 100;

    if (progress) {

        progress.style.width =
            percent + "%";

    }

    if (progressText) {

        progressText.textContent =
            completedAchievements +
            " / " +
            totalAchievements +
            " Achievements Completed";

    }

    if (
        completedAchievements >= totalAchievements
    ) {

        if (seasonBadge) {

            seasonBadge.innerHTML =
                "🏆 Our First Month Together Completed ❤️";

        }

        if (!completionPopupShown) {

            completionPopupShown = true;

            setTimeout(() => {

                const unlocked =
                    document.getElementById(
                        "seasonUnlocked"
                    );

                if (unlocked) {

                    unlocked.classList.remove("hidden");

                    createConfetti();

                }

            }, 1000);

        }

    }

}


/* =========================================
   LETTER DETECTION
========================================= */

function setupLetterDetection() {

    const letter =
        document.getElementById("letter");

    if (!letter) return;

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        unlockAchievement(
                            "letter",
                            "💌 Khadavi's Letter Has Been Read"
                        );

                        observer.disconnect();

                    }

                });

            },
            {
                threshold: 0.2
            }
        );

    observer.observe(letter);

}


/* =========================================
   HIDDEN HEARTS SYSTEM
========================================= */

function collectHeart(element) {

    if (!element) return;

    if (element.classList.contains("found")) {
        return;
    }

    element.classList.add("found");

    element.style.opacity = "0.3";

    element.style.pointerEvents = "none";

    heartsCollected++;

    createConfetti();

    showAchievementPopup(
        "❤️ Found Heart " +
        heartsCollected +
        " / " +
        totalHearts
    );

    if (heartsCollected >= totalHearts) {

        unlockAchievement(
            "hearts",
            "❤️ Hidden Heart Finder"
        );

        const unlockBtn =
            document.getElementById(
                "unlockBtn"
            );

        if (unlockBtn) {

            unlockBtn.disabled = false;

            unlockBtn.classList.add("active");

            unlockBtn.textContent =
                "Unlock Our Surprise 🎁";

        }

    }

}


/* =========================================
   SECRET EPISODE
========================================= */

function setupSecretEpisode() {

    const unlockBtn =
        document.getElementById("unlockBtn");

    if (!unlockBtn) return;

    unlockBtn.addEventListener("click", () => {

        if (heartsCollected < totalHearts) {
            return;
        }

        if (secretOpened) return;

        secretOpened = true;

        const secretContent =
            document.getElementById(
                "secretContent"
            );

        if (secretContent) {

            secretContent.classList.remove("hidden");

        }

        unlockBtn.textContent =
            "❤️ Surprise Unlocked!";

        unlockBtn.disabled = true;

        unlockAchievement(
            "secret",
            "🎁 Our First Month Secret Episode"
        );

        createConfetti();

        const secretEpisode =
            document.getElementById(
                "secretEpisode"
            );

        if (secretEpisode) {

            setTimeout(() => {

                secretEpisode.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }, 300);

        }

    });

}


/* =========================================
   LOVE QUIZ
========================================= */

function correctAnswer() {

    const result =
        document.getElementById(
            "quizResult"
        );

    if (!result) return;

    result.innerHTML =
        "CORRECT! Diego is the one who holds my heart. ❤️🥰";

    result.style.color =
        "#4ade80";

    unlockAchievement(
        "quiz",
        "❤️ Love Quiz Master"
    );

    createConfetti();

}


function wrongAnswer() {

    const result =
        document.getElementById(
            "quizResult"
        );

    if (!result) return;

    result.innerHTML =
        "Nopeee 😭 Try again, my love!";

    result.style.color =
        "#ff4d4d";

}


/* =========================================
   CONFETTI EFFECT
========================================= */

function createConfetti() {

    const container =
        document.getElementById(
            "confettiContainer"
        );

    if (!container) return;

    const icons = [
        "❤️",
        "🤍",
        "🫶",
        "💍",
        "✨",
        "💖",
        "🥰",
        "🎉"
    ];

    for (let i = 0; i < 30; i++) {

        const confetti =
            document.createElement("span");

        confetti.classList.add("confetti");

        confetti.textContent =
            icons[
                Math.floor(
                    Math.random() * icons.length
                )
            ];

        confetti.style.left =
            Math.random() * 100 + "%";

        confetti.style.animationDuration =
            (Math.random() * 2 + 2) + "s";

        confetti.style.animationDelay =
            (Math.random() * 0.5) + "s";

        container.appendChild(confetti);

        setTimeout(() => {

            confetti.remove();

        }, 4500);

    }

}


/* =========================================
   NEXT CHAPTER
========================================= */

function renewSeason() {

    const renewMessage =
        document.getElementById(
            "renewMessage"
        );

    if (!renewMessage) return;

    renewMessage.innerHTML =
        "More chapters with you are waiting... 🤍" +
        "<br><br>" +
        "One month down, forever to go. ❤️" +
        "<br>" +
        "I love you, Diego!";

    createConfetti();

}


/* =========================================
   CLOSE COMPLETED POPUP
========================================= */

function closeSeasonUnlocked() {

    const popup =
        document.getElementById(
            "seasonUnlocked"
        );

    if (!popup) return;

    popup.classList.add("hidden");

}


/* =========================================
   MEMORY MATCH GAME
========================================= */

function setupMemoryGame() {

    const memoryCards =
        Array.from(
            document.querySelectorAll(
                ".memory-card"
            )
        );

    if (!memoryCards.length) return;

    const memoryTypes =
        new Set(
            memoryCards.map(
                card => card.dataset.card
            )
        );

    const totalPairs =
        memoryTypes.size;

    if (totalPairs === 0) return;

    // Shuffle cards

    for (let i = memoryCards.length - 1; i > 0; i--) {

        const j =
            Math.floor(Math.random() * (i + 1));

        [memoryCards[i], memoryCards[j]] =
            [memoryCards[j], memoryCards[i]];

    }

    const memoryGrid =
        document.querySelector(".memory-grid");

    if (memoryGrid) {

        memoryCards.forEach(card => {

            memoryGrid.appendChild(card);

        });

    }

    // Add event listeners

    memoryCards.forEach(card => {

        card.addEventListener("click", flipCard);

    });


    function flipCard() {

        if (lockBoard) return;

        if (this === firstCard) return;

        if (this.classList.contains("matched")) {
            return;
        }

        if (this.classList.contains("flip")) {
            return;
        }

        this.classList.add("flip");

        if (!firstCard) {

            firstCard = this;

            return;

        }

        secondCard = this;

        checkMatch();

    }


    function checkMatch() {

        const isMatch =
            firstCard.dataset.card ===
            secondCard.dataset.card;

        if (isMatch) {

            disableCards();

        } else {

            unflipCards();

        }

    }


    function disableCards() {

        firstCard.removeEventListener(
            "click",
            flipCard
        );

        secondCard.removeEventListener(
            "click",
            flipCard
        );

        firstCard.classList.add("matched");

        secondCard.classList.add("matched");

        matchedPairs++;

        resetBoard();

        if (matchedPairs >= totalPairs) {

            const memoryResult =
                document.getElementById(
                    "memoryResult"
                );

            if (memoryResult) {

                memoryResult.innerHTML =
                    "❤️ All Memories Matched! You did it, Diego!";

            }

            unlockAchievement(
                "memory",
                "🧩 Memory Hunter"
            );

            createConfetti();

        }

    }


    function unflipCards() {

        lockBoard = true;

        setTimeout(() => {

            if (firstCard) {

                firstCard.classList.remove("flip");

            }

            if (secondCard) {

                secondCard.classList.remove("flip");

            }

            resetBoard();

        }, 900);

    }


    function resetBoard() {

        firstCard = null;

        secondCard = null;

        lockBoard = false;

    }

}


/* =========================================
   NETFLIX ENTRANCE EFFECT
========================================= */

function setupEntranceAnimation() {

    const sections =
        document.querySelectorAll(".section");

    if (!("IntersectionObserver" in window)) {
        return;
    }

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.style.opacity = "1";

                        entry.target.style.transform =
                            "translateY(0)";

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.08
            }
        );

    sections.forEach(section => {

        section.style.opacity = "0";

        section.style.transform =
            "translateY(35px)";

        section.style.transition =
            "opacity .8s ease, transform .8s ease";

        observer.observe(section);

    });

}


/* =========================================
   HERO PLAY BUTTON
========================================= */

function setupPlayButton() {

    const playButton =
        document.querySelector(".play-btn");

    if (!playButton) return;

    playButton.addEventListener("click", () => {

        toggleMusic();

        createConfetti();

        setTimeout(() => {

            scrollToSection("continue");

        }, 300);

    });

}


/* =========================================
   ENTER KEY FOR PIN
========================================= */

function setupPinEnter() {

    const pinInput =
        document.getElementById("pinInput");

    if (!pinInput) return;

    pinInput.addEventListener(
        "keydown",
        event => {

            if (event.key === "Enter") {

                checkPin();

            }

        }
    );

}


/* =========================================
   INITIALIZE LOVEFLIX
========================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        updateAchievementUI();

        updateProgress();

        setupSecretEpisode();

        setupLetterDetection();

        setupMemoryGame();

        setupEntranceAnimation();

        setupPlayButton();

        setupPinEnter();

    }
);


/* =========================================
   LOVEFLIX COMPLETE
   1 MONTH WITH YOU
   KHADAVI ASHER ❤️ DIEGO MORALES
========================================= */
