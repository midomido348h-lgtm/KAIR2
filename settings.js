import { watchFile, unwatchFile } from "fs"
import chalk from "chalk"
import { fileURLToPath } from "url"
import fs from "fs"

global.botNumber = "201147340146" 

// خليته يقدر يدعم رقم و lid في نفس الوقت
global.owner = [
["201147340146", "© KAIR", true],
]

global.mods = []
global.suittag = ["201147340146"]
global.prems = []

global.libreria = "Baileys Multi Device"
global.vs = "^1.3.2"
global.nameqr = "𝑸𝑹"
global.sessions = "Sessions/Principal"
global.jadi = "Sessions/SubBot"
global.MichiJadibts = true

global.botname = "◜𝐊𝐀𝐈𝐑┊🌓┊𝐁𝐎𝐓◞"
global.textbot = "𝐊𝐀𝐈𝐑 𝐁𝐎𝐓"
global.dev = "© 𝐊𝐀𝐈𝐑"
global.author = "© mᥲძᥱ ᑲᥡ 𝐊𝐀𝐈𝐑"
global.etiqueta = "i aM KAIR"
global.currency = "عمله"
global.michipg = "https://files.catbox.moe/xm4gan.jpg"
global.icono = "https://files.catbox.moe/bocvdr.jpg"
global.catalogo = fs.readFileSync('./lib/catalogo.jpg')

global.group = "https://whatsapp.com/channel/0029Vb9OOKIF6smv5cSYJz1n"
global.community = "https://whatsapp.com/channel/0029Vb9OOKIF6smv5cSYJz1n"
global.channel = "https://whatsapp.com/channel/0029Vb9OOKIF6smv5cSYJz1n"
global.github = "https://github.com/KAIR"
global.gmail = "minexdt@gmail.com"
global.ch = {
ch1: "120363426042842162@newsletter",
ch2: "120363198000393338@newsletter"
}

global.APIs = {
vreden: { url: "https://api.vreden.web.id", key: null },
delirius: { url: "https://api.delirius.store", key: null },
zenzxz: { url: "https://api.zenzxz.my.id", key: null },
siputzx: { url: "https://api.siputzx.my.id", key: null },
adonix: { url: "https://api-adonix.ultraplus.click", key: null }
}

let file = fileURLToPath(import.meta.url)
watchFile(file, () => {
unwatchFile(file)
console.log(chalk.redBright("Update 'settings.js'"))
import(`${file}?update=${Date.now()}`)
})
