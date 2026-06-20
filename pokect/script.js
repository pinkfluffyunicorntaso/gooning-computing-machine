const form = document.querySelector("form")
const imgs = document.querySelectorAll("img")
const fih = document.getElementById("fight")
const winImg = document.getElementById("winner")
const p = document.querySelector("p")

let poki1
let poki2
let poki1Stats 
let poki2Stats 



const render = async (poki, img) => {
    const request = await fetch(`https://pokeapi.co/api/v2/pokemon/${poki.toLowerCase().trim()}`)
    const answ = await request.json()

    img.src = answ.sprites.front_default

    return [
        answ.stats.find(i => i.stat.name === "hp").base_stat,
        answ.stats.find(i => i.stat.name === "attack").base_stat,
        answ.stats.find(i => i.stat.name === "defense").base_stat
    ]
}

const fight = (one, two) => {
    let hp = one[0]
    let hpo = two[0]
    let att = one[1]
    let atto = two[1]
    let def = one[2]
    let defo = two[2]

    while (hp > 0 && hpo > 0) {
        def > 0 ? def -= atto : hp += def 
        defo > 0 ? defo -= att : hpo -= att     
    }

    if (hp > hpo)
        return poki1
    else
        return poki2
}

const load = async poki => {
    const request = await fetch(`https://pokeapi.co/api/v2/pokemon/${poki}`)
    const answ = await request.json()

    winImg.src = answ.sprites.front_default
    p.textContent = `the winner is ${poki}!`
}

fih.addEventListener("click", async () => {
    await load(fight(poki1Stats, poki2Stats))
})

form.addEventListener("submit",async i => {
    i.preventDefault()

    const data = new FormData(i.target)
    poki1 = data.get("poki1")
    poki2 = data.get("poki2")

    poki1Stats = await render(poki1, imgs[0])
    poki2Stats = await render(poki2, imgs[1]) 

    
})

