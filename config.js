import dotenv from 'dotenv';
dotenv.config({ quiet: true });

const CONFIG = {

    // 1. Mandatory credentials
    // WhatsApp session ID string received after linking device via portal
    SESSION_ID: process.env.SESSION_ID || "",

    // WhatsApp phone number used to request pairing code (digits only)
    PAIRING_NUMBER: process.env.PAIRING_NUMBER || "",

    // MongoDB connection URI used to persist auth state and settings
    MONGO_URL: process.env.MONGO_URL || "",

    // 2. Server settings
    // Port for internal health-check web server
    PORT: process.env.PORT || 8000,

    // 3. Bot branding and appearance
    // Display name of the bot shown in menus and replies
    BOT_NAME: process.env.BOT_NAME || "Cipher MD",

    // Official WhatsApp Community or Channel link
    CHANNEL_LINK: "https://whatsapp.com/channel/0029Vb6o3EiGJP8CoA3Olr28",

    // Signature footer appended to bot messages
    FOOTER: process.env.FOOTER || "\n\n> ©︎ ᴄɪᴘʜᴇʀ ᴍᴅ > s4z.top",

    // Direct image URL displayed on the .menu command
    MENU_IMAGE: process.env.MENU_IMAGE || "https://i.ibb.co/Fqkx25c5/balloon-Minimalist-Desktop-Wallpaper-1.png",

    // 4. AI platform and model configuration
    // Default provider for conversational AI chat ('google', 'groq', or 'openai')
    AI_CHAT_PLATFORM: process.env.AI_CHAT_PLATFORM || "google",

    // Model identifier for general conversational chat
    AI_CHAT_MODEL: process.env.AI_CHAT_MODEL || "gemini-3.1-flash-lite",

    // Default provider for autonomous AI agent tasks
    AI_AGENT_PLATFORM: process.env.AI_AGENT_PLATFORM || "google",

    // Model identifier for autonomous agent tasks
    AI_AGENT_MODEL: process.env.AI_AGENT_MODEL || "gemini-3.1-flash-lite",

    // 5. AI engine and third-party API keys
    // Google Gemini API key: primary AI platform (supports multiple keys comma-separated for rotation)
    GEMINI_API_KEY: process.env.GEMINI_API_KEY || "",

    // Groq API key: needed only if AI_CHAT_PLATFORM or AI_AGENT_PLATFORM is set to 'groq'
    GROQ_API_KEY: process.env.GROQ_API_KEY || "",

    // OpenAI API key: needed only if AI_CHAT_PLATFORM or AI_AGENT_PLATFORM is set to 'openai'
    OPENAI_API_KEY: process.env.OPENAI_API_KEY || "",

    // Firecrawl API key for live web search and webpage scraping
    FIRECRAWL_API_KEY: process.env.FIRECRAWL_API_KEY || "",

    // HuggingFace user access token for open-source AI models
    HF_TOKEN: process.env.HF_TOKEN || "",

    // NASA Open API key for astronomy pictures and telemetry data
    NASA_API_KEY: process.env.NASA_API_KEY || "",

    // RapidAPI key for media downloaders and utility tools
    RAPID_API_KEY: process.env.RAPID_API_KEY || "",

    // Syntiox Cloud API key for cloud services integration
    SYNTIOX_API_KEY: process.env.SYNTIOX_API_KEY || "",

    // VirusTotal API key for automated file and malware scanning
    VT_API_KEY: process.env.VT_API_KEY || "",

    // ImgBB API key for uploading and hosting images
    IMGBB_API_KEY: process.env.IMGBB_API_KEY || "",

    // Upstash Box API key for secure code execution sandbox
    UPSTASH_BOX_API_KEY: process.env.UPSTASH_BOX_API_KEY || "",

    // 6. Memory and vector database
    // Pinecone API key for long-term vector semantic memory
    PINECONE_API_KEY: process.env.PINECONE_API_KEY || "",

    // Target Pinecone index name for storing embeddings
    PINECONE_INDEX_NAME: process.env.PINECONE_INDEX_NAME || "cipher-memory",

    // 7. Text-to-speech voice engine
    // API key for neural text-to-speech voice synthesis
    TTS_API_KEY: process.env.TTS_API_KEY || "",

    // Endpoint URL for text-to-speech voice synthesis server
    TTS_API_URL: process.env.TTS_API_URL || "",

    // 8. Autonomous Google Workspace agent
    // Single-line JSON credentials from Google Cloud Console
    GOOGLE_CREDENTIALS: process.env.GOOGLE_CREDENTIALS || "",

    // Single-line OAuth token JSON generated via get_google_token script
    GOOGLE_TOKEN: process.env.GOOGLE_TOKEN || "",

    // 9. WhatsApp channel bot integration
    // Enable automated broadcasting and management on WhatsApp channels
    CHANNEL_BOT_ENABLED: process.env.CHANNEL_BOT_ENABLED === 'true',

    // Dedicated session identifier for WhatsApp channel management
    CHANNEL_SESSION_ID: process.env.CHANNEL_SESSION_ID || "channel_session"

};

export default CONFIG;
