import { Router } from 'express'
import { getDB } from '../db.js'

const router = Router()

const responses = {
  beach: [
    "I recommend **Diani Beach** in Kenya! It's known for its white sandy beaches, crystal clear waters, and luxury resorts. Price starts at $199/person.",
    "**Zanzibar** is a fantastic choice! This exotic island paradise offers stunning beaches, spice tours, and rich history. From $349/person.",
    "For a relaxing beach getaway, check out the **Kenyan Coast** - Mombasa, Watamu, and Malindi have beautiful coral reefs and marine parks."
  ],
  safari: [
    "**Maasai Mara** is world-famous for the Great Migration and Big Five sightings. Our 3-day package starts at $299/person.",
    "**Lake Nakuru** offers incredible bird watching (flamingos!) and rhino sightings. From $159/person for a 2-day trip.",
    "The **Kenya Safari Express** tour covers Nairobi, Maasai Mara, and Lake Nakuru in 3 days for $599/person."
  ],
  book: [
    "To book a trip: 1) Browse destinations, 2) Click 'Book Now' on your preferred destination, 3) Select your travel date and number of guests, 4) Confirm your booking. You'll find all your bookings in the Bookings page.",
    "Booking is easy! Just navigate to Destinations, pick your dream spot, and click Book Now. Our system will confirm your reservation instantly."
  ],
  cheap: [
    "Check out our budget-friendly options:\n• **Nairobi National Park** - $129/person (1 day)\n• **Lake Nakuru** - $159/person (2 days)\n• **Diani Beach** - $199/person (5 days)\n\nWe also have frequent deals - keep an eye on the shop section!"
  ],
  pack: [
    "**Safari packing essentials:**\n• Lightweight, neutral-colored clothing\n• Comfortable walking shoes\n• Sunscreen and sun hat\n• Insect repellent\n• Binoculars\n• Camera with zoom lens\n• Reusable water bottle\n• Light jacket for morning game drives",
  ],
  default: [
    "That's a great question! Here's what I can help with:\n\n• **Destinations** - Browse our amazing East African destinations\n• **Booking** - How to book a trip\n• **Tours** - Our curated tour packages\n• **Shop** - Travel gear and souvenirs\n• **Chat** - Connect with our team\n\nWhat would you like to know more about?",
  ]
}

function getRandomResponse(category) {
  const options = responses[category] || responses.default
  return options[Math.floor(Math.random() * options.length)]
}

function findCategory(message) {
  const lower = message.toLowerCase()
  if (lower.includes('beach') || lower.includes('ocean') || lower.includes('coast') || lower.includes('diani') || lower.includes('zanzibar')) return 'beach'
  if (lower.includes('safari') || lower.includes('wildlife') || lower.includes('mara') || lower.includes('animal') || lower.includes('lion') || lower.includes('elephant')) return 'safari'
  if (lower.includes('book') || lower.includes('reserve') || lower.includes('how') || lower.includes('process')) return 'book'
  if (lower.includes('cheap') || lower.includes('deal') || lower.includes('budget') || lower.includes('discount') || lower.includes('affordable') || lower.includes('cheapest')) return 'cheap'
  if (lower.includes('pack') || lower.includes('bring') || lower.includes('wear') || lower.includes('prepare') || lower.includes('what')) return 'pack'
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey') || lower.includes('help')) return 'default'
  return 'default'
}

router.post('/', async (req, res) => {
  const { message } = req.body
  if (!message) return res.status(400).json({ error: 'Message required' })

  try {
    // Try OpenAI if API key is configured
    const openaiKey = process.env.OPENAI_API_KEY
    if (openaiKey && openaiKey.length > 10) {
      try {
        const { default: OpenAI } = await import('openai')
        const openai = new OpenAI({ apiKey: openaiKey })
        const db = getDB()
        const popular = db.prepare('SELECT name, location, price FROM destinations ORDER BY rating DESC LIMIT 5').all()
        const context = `You are TravelGo AI, a travel assistant for a tour company based in East Africa. Available destinations: ${JSON.stringify(popular)}. Keep responses concise and helpful.`

        const completion = await openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: context },
            { role: 'user', content: message }
          ],
          max_tokens: 300,
        })
        return res.json({ reply: completion.choices[0].message.content })
      } catch (e) {
        // Fallback to rule-based if OpenAI fails
      }
    }

    // Rule-based fallback
    const category = findCategory(message)
    const reply = getRandomResponse(category)
    res.json({ reply })
  } catch (e) {
    res.json({ reply: getRandomResponse('default') })
  }
})

export default router
