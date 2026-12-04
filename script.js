
const teams = [
        {
            group: "Group A", name: ["Mexico", "South Africa", "South Korea", "Czech Republic"]
        },
        {
            group: "Group B", name: ["Canada", "Bosnia", "Qatar", "Switzerland"]
         },
        {
            group: "Group C", name: ["Brazil", "Haiti", "Morocco", "Scotland"]
        },
        {
            group: "Group D", name: ["USA", "Paraguay", "Australia", "Turkey"]
        },
        {
            group: "Group E", name: ["Germany", "Curacao", "Ivory Coast", "Ecuador"]
        },
        {
            group: "Group F", name: ["Netherlands", "Japan", "Sweden", "Tunisia"]
        },
        {
            group: "Group G", name: ["Belgium", "Egypt", "Iran", "New Zealand"]
        },
        {
            group: "Group H", name: ["Spain", "Cape Verde", "Saudi Arabia", "Uruguay"]
        },
        {
            group: "Group I", name: ["France", "Senegal", "Iraq", "Norway"]
        },
        {
            group: "Group J", name: ["Argentina", "Algeria", "Austria", "Jordan"]
        },
        {
            group: "Group K", name: ["Portugal", "DR Congo", "Uzbekistan", "Colombia"]
        },
        {
            group: "Group L", name: ["England", "Croatia", "Ghana", "Panama"]
        }

]

const rankings = []
for (let i = 0; i < teams.length; i++) {
    rankings.push(teams[i].name.slice())
}
const third = []
const rankBorders = ["2px solid gold", "2px solid silver", "2px solid #CD7F32", "2px solid red"]
let dragSource = null
const groupStage = document.getElementById("group-stage")
let html = "";
for (let i = 0; i < teams.length; i++) {
    html += "<div class='group-card'>"
    html += "<h2>" + teams[i].group + "</h2>"
    html += "<ul id='group-" + i + "'></ul>";
    html += "</div>";
}
groupStage.innerHTML = html;
for (let i = 0; i < teams.length; i++) {
    renderGroup(i)
}
function renderGroup (groupIndex) {
    let groupHtml = ""
    for (let j = 0; j < rankings[groupIndex].length; j++) {
        const teamName = rankings[groupIndex][j]
        groupHtml += "<li id='team-" + groupIndex + "-" + j + "' draggable='true' style='border: " + rankBorders[j] + "'"
            + " ondragstart='dragStart(event, " + groupIndex + ", " + j + ")'"
            + " ondragover='allowDrop(event)'"
            + " ondrop='dropTeam(event, " + groupIndex + ", " + j + ")'>"
            + teamName
            + "</li>"
    }
    document.getElementById("group-" + groupIndex).innerHTML = groupHtml
}
function dragStart (event, groupIndex, rankIndex) {
    dragSource = { groupIndex: groupIndex, rankIndex: rankIndex }
}
function allowDrop (event) {
    event.preventDefault()
}
function dropTeam (event, groupIndex, rankIndex) {
    event.preventDefault()
    if (dragSource !== null && dragSource.groupIndex === groupIndex && dragSource.rankIndex !== rankIndex) {
        const swap = rankings[groupIndex][dragSource.rankIndex]
        rankings[groupIndex][dragSource.rankIndex] = rankings[groupIndex][rankIndex]
        rankings[groupIndex][rankIndex] = swap
        renderGroup(groupIndex)
    }
    dragSource = null
}
const knockoutStage = document.getElementById("knockout-stage")
let currentRound = {}
function roundOf32 () {
    const matches = [
        [rankings[0][1], rankings[1][1]],
        [rankings[5][0], rankings[2][1]],
        [rankings[2][0], rankings[5][1]],
        [rankings[4][1], rankings[8][1]],
        [rankings[10][1], rankings[11][1]],
        [rankings[7][0], rankings[9][1]],
        [rankings[9][0], rankings[7][1]],
        [rankings[3][1], rankings[6][1]],
        [rankings[4][0], third[0]],
        [rankings[8][0], third[1]],
        [rankings[0][0], third[2]],
        [rankings[11][0], third[3]],
        [rankings[3][0], third[4]],
        [rankings[6][0], third[5]],
        [rankings[1][0], third[6]],
        [rankings[10][0], third[7]]
    ]
    startRound(matches, "Round of 32", roundOf16)
}
function roundOf16 (matches) {
    startRound(matches, "Round of 16", quarterFinals)
}
function quarterFinals (matches) {
    startRound(matches, "Quarterfinals", semiFinals)
}
function semiFinals (matches) {
    startRound(matches, "Semifinals", finalRound)
}
function finalRound (matches) {
    startRound(matches, "Final", null)
}
function startRound (matches, roundName, nextRound) {
    currentRound = { matches: matches, winners: new Array(matches.length).fill(null), name: roundName, next: nextRound }
    let roundHtml = "<h2>" + roundName + "</h2>" + "<br>" + "<ul>"
    for (let i = 0; i < matches.length; i++) {
        roundHtml += "<li id='match-" + i + "'>"
            + "<span id='pick-" + matches[i][0] + "'>" + matches[i][0] + "</span>"
            + "<button onclick='pickWinner(\"" + matches[i][0] + "\", " + i + ")'> Pick </button>"
            + "<span> vs </span>"
            + "<span id='pick-" + matches[i][1] + "'>" + matches[i][1] + "</span>"
            + "<button onclick='pickWinner(\"" + matches[i][1] + "\", " + i + ")'> Pick </button>"
            + "</li>"
    }
    roundHtml += "</ul>"
    knockoutStage.innerHTML = roundHtml
}
function pickWinner (teamName, matchIndex) {
    if (currentRound.winners[matchIndex] === null) {
        currentRound.winners[matchIndex] = teamName
        const pickedElement = document.getElementById("pick-" + teamName)
        pickedElement.style.border = "2px solid gold"
    }
    const allPicked = currentRound.winners.every(function(winner) {
        return winner !== null
    })
    if (allPicked) {
        if (currentRound.winners.length === 1) {
            showChampion(currentRound.winners[0])
        } else {
            const nextMatches = []
            for (let i = 0; i < currentRound.winners.length; i += 2) {
                nextMatches.push([currentRound.winners[i], currentRound.winners[i + 1]])
            }
            currentRound.next(nextMatches)
        }
    }
}
function showChampion (teamName) {
    knockoutStage.innerHTML += "<h2>Champion</h2>"
        + "<p class='champion'>" + teamName + "</p>"
}
function pickThird () {
    let html3 = "<h2>Pick the 8 best 3rd placed teams</h2>"
        for (let i = 0; i < rankings.length; i++) {
            html3 += "<li id='third-" + rankings[i][2] + "'>" + rankings[i][2] + "<button onclick='selectThird(\"" + rankings[i][2] + "\")'> Pick </button></li>"
        }
        knockoutStage.innerHTML = html3;
}

function selectThird(teamName){
    if (third.length<8 && !(third.includes(teamName))) {
        third.push(teamName)
        const thirdElement = document.getElementById("third-" + teamName)
        thirdElement.style.border = "2px solid green"
    }
    if (third.length === 8) {
        roundOf32()
    }
}
