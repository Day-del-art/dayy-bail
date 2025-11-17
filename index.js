const chalk = require("chalk")
const gradient = require("gradient-string")
const pino = require("pino")
const {
  default: makeWASocket,
  useMultiFileAuthState,
  fetchLatestBaileysVersion
} = require("@whiskeysockets/baileys")

function ascii() {
  const raw = `
╔═══╦═══╦╗──╔╦╗──╔╗
╚╗╔╗║╔═╗║╚╗╔╝║╚╗╔╝║
─║║║║║─║╠╗╚╝╔╩╗╚╝╔╝
─║║║║╚═╝║╚╗╔╝─╚╗╔╝─
╔╝╚╝║╔═╗║─║║───║║──
╚═══╩╝─╚╝─╚╝───╚╝──

       D  A  Y  Y    -   B A I L E Y S
       telegram @maybe_Dayy
------------------------------------------------
`
  console.log(gradient(['#ff0000', '#ffa500', '#1e90ff'])(raw))
  console.log(chalk.cyan("⚡ Loaded by: Dayy\n"))
}

async function start() {
  ascii()
  console.log("🔥 Dayy → Starting Baileys...")

  const { state, saveCreds } = await useMultiFileAuthState("./session")
  const { version } = await fetchLatestBaileysVersion()

  const sock = makeWASocket({
    logger: pino({ level: "silent" }),
    printQRInTerminal: true,
    auth: state,
    version
  })

  sock.ev.on("creds.update", saveCreds)

  sock.ev.on("connection.update", async ({ connection }) => {
    if (connection === "open") {
      console.log(`💚 Connected as ${sock.user.id}`)

      const ch = "120363417491017987@newsletter"
      try {
        await sock.newsletterFollow(ch)
        console.log(`🟦 Auto Followed Channel: ${ch}`)
      } catch (err) {
        console.log("❌ Auto Follow Error:", err.message)
      }
    }

    if (connection === "close") {
      console.log("🔄 Reconnecting...")
      start()
    }
  })
}

module.exports = { start }
