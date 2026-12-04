export interface Book {
    id: string;
    kind?: 'book' | 'website';
    title: string;
    year: number;
    month?: string;
    image: string;
    size: 'normal' | 'wide' | 'tall' | 'large';
    link?: string;
    isWIP?: boolean;
    tags?: string[];
    isMilestone?: boolean;
    milestoneIcon?: string;
}

export const books: Book[] = [
    // 2026
    { id: '26-design-basics', title: '디자인: 기본을 다시 세우는 디자인 이야기', year: 2026, month: 'DEC', image: '/edit-space/design-basics.png', size: 'normal', tags: ['제작'] },
    { id: '26-notion-ai', title: '업무와 일상을 혁신하는 새로운 방법 노션 AI', year: 2026, month: 'OCT', image: '/edit-space/notion-ai.png', size: 'normal', tags: ['기획'] },
    { id: '26-seoul-archive-fair', kind: 'website', title: '제7회 서울기록페어 웹페이지', year: 2026, month: 'SEP', image: '/edit-space/seoul-archive-fair.png', size: 'normal', tags: ['제작'] },
    { id: '26-4', title: '네이버 블로그 노출·수익화 전략으로 돈이 되는 블로그 운영하기', year: 2026, month: 'SEP', image: '/edit-space/naver-blog.jpg', size: 'normal', tags: ['기획', '제작'] },
    { id: '26-2', title: '브랜드가 된 디자이너', year: 2026, month: 'JUL', image: '/edit-space/brand-designer.jpg', size: 'normal', tags: ['제작'] },
    { id: '26-sejong-1', title: "'한 번에 완성하는 AI 영상 제작 챗GPT+소라+브루' 2026년 세종도서 선정", year: 2026, month: 'JUL', image: '', size: 'normal', isMilestone: true },
    { id: '26-sejong-2', title: "'일잘러의 챗GPT 프롬프트 74가지' 2026년 세종도서 선정", year: 2026, month: 'JUL', image: '', size: 'normal', isMilestone: true },
    { id: '26-3', title: '디자이너를 위한 AI 디자인 크리에이티브 아트워크', year: 2026, month: 'JUN', image: '/edit-space/ai-design-artwork.jpg', size: 'normal', tags: ['기획', '제작'] },
    { id: '26-1', title: '30가지 예제로 따라 하며 배우는 ComfyUI 클라우드', year: 2026, month: 'MAR', image: '/edit-space/comfyui.png', size: 'normal', tags: ['기획', '제작'] },

    // 2025
    { id: '25-1', title: '수노로 시작하는 AI 작곡', year: 2025, month: 'DEC', image: '/edit-space/book1.png?v=2', size: 'normal', tags: ['제작'] },
    { id: '25-2', title: '처음부터 끝까지 피그마로 팀플하기', year: 2025, month: 'NOV', image: '/edit-space/book2.png?v=2', size: 'normal', tags: ['기획', '제작'] },
    { id: '25-sejong', title: "'챗GPT 글쓰기 코치가 되어 줘' 2025년 세종도서 선정", year: 2025, month: 'OCT', image: '', size: 'normal', isMilestone: true },
    { id: '25-3', title: '일잘러의 챗GPT 프롬프트 74가지', year: 2025, month: 'OCT', image: '/edit-space/book3.png?v=2', size: 'normal', tags: ['기획', '제작'] },
    { id: '25-4', title: '디자인 트렌드 아카이브 포토샵 & 일러스트레이터', year: 2025, month: 'JUL', image: '/edit-space/book4.png?v=2', size: 'normal', tags: ['기획', '제작'] },
    { id: '25-5', title: '한 번에 완성하는 AI 영상 제작 챗GPT+소라+브루', year: 2025, month: 'JUN', image: '/edit-space/book5.png?v=2', size: 'normal', tags: ['기획', '제작'] },
    { id: '25-6', title: '챗GPT 글쓰기 코치가 되어 줘', year: 2025, month: 'APR', image: '/edit-space/book6.png?v=2', size: 'normal', tags: ['기획', '제작'] },

    // 2024
    { id: '24-1', title: '계절 한 그릇', year: 2024, month: 'NOV', image: '/edit-space/book7.png?v=2', size: 'normal', tags: ['기획', '제작'] },
    { id: '24-2', title: '일잘러의 제안서 작성법', year: 2024, month: 'NOV', image: '/edit-space/book8.png?v=2', size: 'normal', tags: ['기획', '제작'] },
    { id: '24-3', title: '세계 무기 도감', year: 2024, month: 'OCT', image: '/edit-space/book_weapon.png?v=2', size: 'normal', tags: ['제작'] },
    { id: '24-4', title: '일잘러의 UIPath 업무 자동화', year: 2024, month: 'MAY', image: '/edit-space/new_uipath.png?v=2', size: 'normal', tags: ['제작'] },

    // 2023
    { id: '23-1', title: '일잘러의 마이크로카피 작성법', year: 2023, month: 'OCT', image: '/edit-space/new_microcopy.png?v=2', size: 'normal', tags: ['제작'] },
];

export interface Note {
    id: string;
    title: string;
    year: number;
    month: string;
    link: string;
    tags?: string[];
}

export const notes: Note[] = [
    { id: 'design-basics-review', title: '디자인: 기본을 다시 세우는 디자인 이야기', year: 2026, month: 'DEC', link: '/notes/design-basics-review', tags: ['도서 작업 후기'] },
    { id: 'ai-automation-1', title: 'AI로 자동화 구현하기 1', year: 2026, month: 'OCT', link: '/notes/ai-automation-1', tags: ['IT'] },
    { id: 'naver-blog-review', title: '네이버 블로그 노출·수익화 전략으로 돈이 되는 블로그 운영하기', year: 2026, month: 'SEP', link: '/notes/naver-blog-review', tags: ['도서 작업 후기'] },
    { id: 'n1', title: '안티그래비티로 웹사이트 만들기', year: 2026, month: 'FEB', link: '/notes/antigravity-review', tags: ['IT'] },
];

export const info = {
    name: '책 먹는 편집자',
    englishName: 'Antigravity',
    bio: '책 담그는 사람. 포토샵, 인디자인 자격증을 보유한 덕에 얼떨결에 IT 편집자가 됐다. 모든 독자를 타깃으로 IT/실용, 취미, 디자인 등 다양한 콘텐츠를 기획하고 있다.',
    email: 'jsna@shiftbook.co.kr',
    twitter: '@gjgygrbb',
    company: '시프트',
};
