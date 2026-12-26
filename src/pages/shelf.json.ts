// 다음 빌드가 GitHub 을 못 읽을 때 쓰는 마지막 값 (src/data/shelf.ts)
import { shelf } from '../data/shelf';
export const GET = async () => new Response(JSON.stringify(await shelf()));
