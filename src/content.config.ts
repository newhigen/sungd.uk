import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 도구 한 편 = 파일 하나(YAML). 화면은 src/pages/tools/[slug]/index.astro 가 그린다. 쓰는 법은 docs/tools.md
// strictObject — 따옴표 없는 쉼표로 글이 잘리면 모르는 키가 생기니 빌드에서 잡는다
const pair = z.strictObject({ t: z.string(), s: z.string().optional() });
const tools = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/tools' }),
  schema: z.strictObject({
    name: z.string(),
    nameEn: z.string(),                     // 영문 홈에 뜨는 이름
    line: z.string(),                       // 검색 결과와 공유 카드, 홈에 뜨는 한 줄
    short: z.string().max(16),   // 목록 카드 한 줄
    kind: z.string(),
    since: z.string(),                      // 시작한 달. '2026. 8'
    until: z.string().optional(),           // 끝난 도구만
    status: z.enum(['사용 중', '완료', '보류', '종료']),
    ended: z.string().optional(),           // 보류하거나 그만 쓰는 까닭 한 줄
    group: z.enum(['session', 'ai', 'sound', 'day', 'health', 'device', 'game', 'reading', 'money', 'career']),
    icon: z.string(),                       // 이모지, 또는 public 안 그림 경로
    iconPad: z.boolean().default(false),    // 흰 여백이 든 앱 아이콘
    link: z.strictObject({ href: z.string(), label: z.string() }).optional(),
    problem: pair, did: pair, result: pair, // 한눈에 세 줄
    screen: z.strictObject({
      src: z.string(), alt: z.string(), shape: z.enum(['phone', 'wide']),
      caption: z.string().optional(),
      pins: z.array(z.strictObject({ y: z.number(), x: z.number().optional(), t: z.string(), s: z.string().optional() })).max(6).default([]),
    }).optional(),
    more: z.array(z.strictObject({ src: z.string(), label: z.string() })).default([]),
    day: z.array(z.strictObject({
      when: z.string(), time: z.string().optional(), t: z.string(), s: z.string().optional(),
      img: z.string().optional(), fit: z.boolean().default(false),
      notice: z.strictObject({ app: z.string(), time: z.string(), title: z.string(), line: z.string().optional() }).optional(),
    })).max(3).default([]),
    dayNote: z.string().optional(),
    span: z.string().optional(),            // 개발 과정 절 이름. '12일 동안 이렇게 만들었다'
    log: z.array(z.strictObject({
      d: z.string(), t: z.string(), minus: z.string().optional(), plus: z.string(),
      lesson: z.string().optional(),
      shots: z.array(z.strictObject({ src: z.string(), label: z.string(), size: z.enum(['icon', 'small']).optional() })).max(5).default([]),   // 그날의 화면. 전과 후, 시안, 고친 뒤
    })).default([]),
    lessons: z.array(pair).default([]),     // 배운 날짜를 못 찾는 편만
  }),
});

// 개발기 전체(/tools/<슬러그>/log/). dev.sungd.uk 에서 그대로 옮긴 글이다
const long = (dir: string) => defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: `./src/content/${dir}` }),
  schema: z.object({ tagline: z.string() }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({ title: z.string(), titleEn: z.string(), pubDate: z.coerce.date(), tags: z.array(z.string()).default([]) }),
});

export const collections = { tools, making: long('making'), why: long('why'), notes };
