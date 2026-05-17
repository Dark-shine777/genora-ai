import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

export async function POST(req: Request) {
  try {
    const { prompt, mode } = await req.json()

    const model = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
    })

    let finalPrompt = ''

    if (mode === 'caption') {
      finalPrompt = `
Generate a viral Instagram caption about: ${prompt}

Requirements:
- short
- aesthetic
- emojis
- modern social media style
`
    }

    if (mode === 'hashtags') {
      finalPrompt = `
Generate trending hashtags for: ${prompt}

Requirements:
- only hashtags
- social media optimized
- trending style
`
    }

    if (mode === 'bio') {
      finalPrompt = `
Generate a stylish social media bio about: ${prompt}

Requirements:
- short
- cool
- aesthetic
- modern
`
    }

    if (mode === 'hooks') {
      finalPrompt = `
Generate viral content hooks about: ${prompt}

Requirements:
- attention grabbing
- short
- social media style
`
    }

    const result = await model.generateContent(finalPrompt)

    const response = result.response

    const text = response.text()

    return Response.json({
      text,
    })
  } catch (error: any) {
    console.error(error)

    return Response.json({
      text: 'Something went wrong. Please try again.',
    })
  }
}