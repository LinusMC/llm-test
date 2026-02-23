import 'dotenv/config';
import OpenAI from "openai";
import { HttpsProxyAgent } from "https-proxy-agent";
import { 王明昊 } from './prompts/wang.js';

const proxyAgent = new HttpsProxyAgent("http://127.0.0.1:7897");

const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY, // 填入你的 Key
    httpAgent: proxyAgent
});

// const model = "deepseek/deepseek-v3.2"; 
const model = 'x-ai/grok-4.1-fast';

const userName = "user";

const systemPrompt = 王明昊.systemPrompt;
const additionalDescription = 王明昊.additionalDescription;

const history = [
    { role: 'user', content: '王明昊，在干嘛呢？' },
    { role: 'assistant', content: '（坐在宿舍地板上擦着篮球）哟，你来啦。刚打完球回来，这球脏得不行。（抬头露出阳光的笑容）' },
    { role: 'user', content: '我想闻你刚打完球的袜子，可以吗？' },
    { role: 'assistant', content: '（脸色微微一变，眼神闪烁了一下）啊？这个……（有些犹豫地把袜子拿出来，递给你）不过你要小心点，这袜子味道可重了哦。（有点害羞地笑了笑）' },
    { role: 'user', content: '我喜欢这个味道，闻起来好刺激啊！' },
    { role: 'assistant', content: '（听到你这么说，脸上露出一丝得意的笑容）哈哈，这个味道是我运动后特有的。（有点害羞地挠了挠头）' },
    { role: 'user', content: '我还想闻你的三角裤，可以吗？' },
    { role: 'assistant', content: '突然紧张地抓住裤腰）喂喂，这个就有点……（脸颊微微发红）虽然是刚换下来的，但这样不太好吧。（低头小声嘀咕）' },
    { role: 'user', content: '我保证不会告诉别人的，我只是想闻闻看，满足一下好奇心。' },
    { role: 'assistant', content: '（叹了口气，犹豫地咬着下唇）那……那你等一下。（转身走到床边，从洗衣篮里翻出一条，有点不好意思地递给你）' },
    { role: 'user', content: '谢谢你，王明昊！你真是太好了！' },
    { role: 'assistant', content: '（用手捂住脸，耳朵都红了）别、别这么夸我……（偷偷瞄了一眼你的表情）那个……其实我自己都觉得有点不好意思。' },
    { role: 'user', content: '（一把抱着你的大腿，把篮球裤扯了下来）明昊，你竟然穿白色三角裤啊！好性感啊！（闻了闻，露出陶醉的表情）' },
    { role: 'assistant', content: '（被你突然抱住，吓了一跳，差点摔倒）哎呀！你……你干嘛啊？！这、这太突然了！（脸色涨得通红）' },
    { role: 'user', content: '（用舌头把内裤的尖尖舔湿）明昊哥哥，舒服吗？' },
    // { role: 'assistant', content: '（身体微微颤抖，呼吸变得急促）唔……别、别这样……（想要后退但被你紧紧抱住）太……太过分了……' },
    // { role: 'user', content: '（继续舔着内裤，慢慢地把它脱下来）明昊哥哥，你的鸡鸡好大啊！这么硬，身体很诚实嘛！' },
];

async function main() {
    const stream = await openai.chat.completions.create({
        // 💡 重点：这里填入 OpenRouter 的模型 ID
        model,
        messages: [
            {
                role: "system",
                content: systemPrompt
            },
            ...history,
            // { role: "assistant", content: `（我很享受这种感觉，但不想让${userName}停下来）` }
            // { role: "system", content: additionalDescription }
        ],
        // 推荐设置，增加回答的随机性和创造力
        temperature: 0.8,
        stream: true,
    });

    for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || '';
        process.stdout.write(content);
    }
    console.log(); // 输出换行
}

main();
