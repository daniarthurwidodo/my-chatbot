export enum ChatModel {
  GROK_4_FAST = "x-ai/grok-4-fast:free",
  DEEPSEEK_CHAT_V3_1 = "deepseek/deepseek-chat-v3.1:free",
  GEMINI_2_0_FLASH = "google/gemini-2.0-flash-exp:free",
  GPT_OSS_20B = "openai/gpt-oss-20b:free",
  DEEPSEEK_R1_QWEN3_8B = "deepseek/deepseek-r1-0528-qwen3-8b:free",
  QWEN3_CODER = "qwen/qwen3-coder:free"
}

export const DEFAULT_MODEL = ChatModel.GROK_4_FAST;

export const MODEL_DISPLAY_NAMES: Record<ChatModel, string> = {
  [ChatModel.GROK_4_FAST]: "Grok 4 Fast",
  [ChatModel.DEEPSEEK_CHAT_V3_1]: "DeepSeek Chat v3.1",
  [ChatModel.GEMINI_2_0_FLASH]: "Gemini 2.0 Flash",
  [ChatModel.GPT_OSS_20B]: "GPT OSS 20B",
  [ChatModel.DEEPSEEK_R1_QWEN3_8B]: "DeepSeek R1 Qwen3 8B",
  [ChatModel.QWEN3_CODER]: "Qwen3 Coder"
};

export const MODEL_DESCRIPTIONS: Record<ChatModel, string> = {
  [ChatModel.GROK_4_FAST]: "Fast version of xAI's Grok 4 model",
  [ChatModel.DEEPSEEK_CHAT_V3_1]: "DeepSeek's latest chat model v3.1",
  [ChatModel.GEMINI_2_0_FLASH]: "Google's experimental Gemini 2.0 Flash model",
  [ChatModel.GPT_OSS_20B]: "OpenAI's open-source 20B parameter model",
  [ChatModel.DEEPSEEK_R1_QWEN3_8B]: "DeepSeek's R1 model based on Qwen3 architecture",
  [ChatModel.QWEN3_CODER]: "Alibaba's Qwen3 specialized for coding tasks"
};