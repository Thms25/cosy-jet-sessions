const postmark = require('postmark')

// ----------------------------------------------------------------------

function buildEmail(body) {
  const { type, name, email } = body

  // Contact page: a question or a partnership inquiry
  if (type === 'question' || type === 'partnership') {
    const isPartnership = type === 'partnership'
    const lines = [
      `Name: ${name}`,
      `Email: ${email}`,
      isPartnership && body.company ? `Brand / company: ${body.company}` : null,
      '',
      body.message,
    ].filter(line => line !== null)

    return {
      Subject: isPartnership
        ? `Partnership inquiry from ${name}${body.company ? ` (${body.company})` : ''}`
        : `New message from ${name}`,
      TextBody: lines.join('\n'),
      ReplyTo: email,
    }
  }

  // Session application (form currently hidden)
  const {
    tel, bio, music_genre, live, motivation, news, instagram, youtube,
    tiktok, spotify, collab, engagement, calendar, period, other,
  } = body

  return {
    Subject: `${name} applied for a session!`,
    TextBody: `Artist name: \n${name}\n\nEmail: \n${email}\n\nPhone: \n${tel}\n\nMusic genre: \n${music_genre}\n\nBio: \n${bio}\n\nLive Performance: \n${live}\n\nMotivations and Intentions: \n${motivation}\n\nUpcoming news: \n${news}\n\nInstagram: \n${instagram}\n\nYouTube: \n${youtube}\n\nTikTok:\n${tiktok}\n\nSpotify: \n${spotify}\n\nWilling to collab on Instagram: \n${collab}\n\nWilling to engage with audience: \n${engagement}\n\nWilling to keep calendar week for sessions: \n${calendar}\n\nPreferred dates to share the videos: \n${period}\n\nAdded comments: \n${other}\n\n`,
    ReplyTo: email,
  }
}

export async function POST(request) {
  try {
    const body = await request.json()

    if (!body?.name || !body?.email) {
      return new Response('Missing name or email', { status: 400 })
    }
    if ((body.type === 'question' || body.type === 'partnership') && !body.message) {
      return new Response('Missing message', { status: 400 })
    }

    const client = new postmark.ServerClient(process.env.EMAIL_KEY)

    await client.sendEmail({
      From: process.env.CJS_EMAIL,
      To: process.env.CJS_EMAIL,
      MessageStream: 'outbound',
      ...buildEmail(body),
    })

    return Response.json({ ok: true })
  } catch (error) {
    console.error(error)
    return Response.json({ ok: false }, { status: 500 })
  }
}
