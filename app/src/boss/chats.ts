// Conversations shown on the work screen (ESC). Text uses a small Markdown subset:
// paragraphs, "1." lists, ``` code blocks, `inline code` and **bold**.

export interface BossMessage {
  role: 'user' | 'assistant'
  text: string
}

export interface BossChat {
  id: string
  title: string
  group: '오늘' | '지난 7일'
  messages: BossMessage[]
}

export const BOSS_REPLY =
  '확인해 볼게요. 관련 코드와 에러 메시지 전체를 함께 붙여 주시면 원인을 더 정확히 짚어 드릴 수 있어요.'

export const bossChats: BossChat[] = [
  {
    id: 'effect-loop',
    title: 'useEffect 무한 요청 원인',
    group: '오늘',
    messages: [
      {
        role: 'user',
        text: 'React에서 useEffect 안에서 fetch 하고 setState 하는데 요청이 무한으로 나가요. 의존성 배열엔 options 객체 하나만 넣었어요.',
      },
      {
        role: 'assistant',
        text: `의존성으로 넣은 **options 객체가 렌더링마다 새로 만들어지기** 때문이에요. React는 의존성을 \`Object.is\`로 비교해서, 내용이 같아도 참조가 바뀌면 effect를 다시 실행해요. 그 안에서 setState를 하니 렌더 → effect → setState → 렌더가 반복됩니다.

1. 객체 대신 실제로 쓰는 원시 값(\`options.page\`, \`options.query\`)을 의존성에 넣습니다.
2. 객체가 꼭 필요하면 부모에서 \`useMemo\`로 감싸 참조를 고정합니다.
3. 요청이 겹치지 않게 cleanup에서 \`AbortController\`로 이전 요청을 취소합니다.

\`\`\`
useEffect(() => {
  const ctrl = new AbortController()
  fetch(\`/api/items?page=\${page}&q=\${query}\`, { signal: ctrl.signal })
    .then((res) => res.json())
    .then(setItems)
    .catch((err) => {
      if (err.name !== 'AbortError') setError(err)
    })
  return () => ctrl.abort()
}, [page, query])
\`\`\`

이렇게 바꾸면 page나 query가 실제로 바뀔 때만 요청이 나가요.`,
      },
      { role: 'user', text: '개발 모드에서는 요청이 두 번 찍히는데 이것도 문제인가요?' },
      {
        role: 'assistant',
        text: `StrictMode는 개발 모드에서 effect를 일부러 **mount → unmount → mount** 순서로 한 번 더 실행해서 cleanup이 제대로 되는지 확인해요. 위처럼 abort로 정리하고 있다면 첫 요청은 취소되고 두 번째만 반영되니 문제없습니다. 프로덕션 빌드에서는 한 번만 실행돼요.`,
      },
    ],
  },
  {
    id: 'rebase-abort',
    title: 'rebase 충돌 되돌리기',
    group: '오늘',
    messages: [
      {
        role: 'user',
        text: 'feature 브랜치를 main 위로 rebase 하다가 충돌이 났는데 중간에 꼬인 것 같아요. 처음 상태로 돌아갈 수 있나요?',
      },
      {
        role: 'assistant',
        text: `rebase가 아직 진행 중이면 바로 되돌릴 수 있어요.

\`\`\`
git rebase --abort
\`\`\`

이미 끝났다면 \`reflog\`에서 rebase 직전 커밋을 찾아 돌아가면 됩니다.

1. \`git reflog\`에서 \`rebase (start)\` 바로 아래 줄의 해시를 찾습니다.
2. \`git reset --hard <해시>\`로 브랜치를 그 시점으로 옮깁니다.
3. 다시 할 때는 \`git rebase -i main\`으로 커밋을 정리하면서 진행하면 충돌을 커밋 단위로 나눠 풀 수 있어요.

\`reset --hard\`는 커밋하지 않은 변경을 지우니, 작업 중인 파일이 있다면 먼저 \`git stash\` 해 두세요.`,
      },
    ],
  },
  {
    id: 'pg-index',
    title: 'PostgreSQL 인덱스를 안 타는 이유',
    group: '지난 7일',
    messages: [
      {
        role: 'user',
        text: "created_at에 인덱스를 걸었는데 `WHERE date(created_at) = '2026-11-30'` 쿼리가 계속 Seq Scan으로 나와요.",
      },
      {
        role: 'assistant',
        text: `컬럼에 **함수를 씌우면 일반 B-tree 인덱스를 쓸 수 없어요.** 인덱스는 \`created_at\` 값 순서로 정렬돼 있는데, 조건은 \`date(created_at)\`의 결과를 비교하고 있으니까요.

범위 조건으로 바꾸는 게 가장 간단합니다.

\`\`\`
SELECT *
FROM orders
WHERE created_at >= '2026-11-30'
  AND created_at <  '2026-12-01';
\`\`\`

함수 형태를 유지해야 한다면 표현식 인덱스를 만들 수도 있어요.

\`\`\`
CREATE INDEX orders_created_date_idx ON orders ((created_at::date));
\`\`\`

다만 \`created_at\`이 \`timestamptz\`라면 날짜 변환이 세션 시간대에 따라 달라져서 이 인덱스를 만들 수 없으니 범위 조건을 쓰세요. 바꾼 뒤 \`EXPLAIN ANALYZE\`로 Index Scan이 나오는지 확인하면 됩니다.`,
      },
    ],
  },
  {
    id: 'docker-size',
    title: 'Docker 이미지 용량 줄이기',
    group: '지난 7일',
    messages: [
      { role: 'user', text: 'Node 앱 Docker 이미지가 1.2GB예요. 줄일 방법이 있을까요?' },
      {
        role: 'assistant',
        text: `대부분 **빌드 도구와 devDependencies가 최종 이미지에 남아서** 커져요. 멀티 스테이지 빌드로 빌드 단계와 실행 단계를 나누면 크게 줄어듭니다.

\`\`\`
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /app/dist ./dist
CMD ["node", "dist/server.js"]
\`\`\`

1. 베이스 이미지를 \`-alpine\`이나 \`-slim\`으로 바꿉니다.
2. \`.dockerignore\`에 \`node_modules\`, \`.git\`, 테스트 파일을 넣어 빌드 컨텍스트를 줄입니다.
3. \`docker history <이미지>\`로 어느 레이어가 큰지 확인합니다.

보통 이것만으로 200MB 안팎까지 내려가요.`,
      },
    ],
  },
  {
    id: 'ts-keyof',
    title: 'TypeScript 제네릭 반환 타입',
    group: '지난 7일',
    messages: [
      { role: 'user', text: '객체에서 키로 값을 꺼내는 함수를 만들었는데 반환 타입이 전부 any가 돼요.' },
      {
        role: 'assistant',
        text: `키 인자를 \`string\`으로 받으면 TypeScript가 어떤 속성인지 알 수 없어요. 키를 **\`keyof T\`로 제한**하고 반환 타입을 \`T[K]\`로 두면 됩니다.

\`\`\`
function pick<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key]
}

const user = { id: 1, name: 'Kim' }
const userName = pick(user, 'name') // string
const userId = pick(user, 'id')     // number
\`\`\`

없는 키를 넘기면 컴파일 단계에서 바로 오류가 나서 오타도 잡을 수 있어요.`,
      },
    ],
  },
  {
    id: 'cors-preflight',
    title: 'CORS preflight 403',
    group: '지난 7일',
    messages: [
      { role: 'user', text: '프론트에서 PUT 요청을 보내면 OPTIONS 요청이 403으로 막혀요. GET은 잘 돼요.' },
      {
        role: 'assistant',
        text: `PUT이나 \`Content-Type: application/json\` 요청은 브라우저가 먼저 **preflight(OPTIONS)** 를 보내요. 서버가 OPTIONS에도 인증을 요구하거나 허용 메서드에 PUT이 없으면 403이 납니다.

1. OPTIONS 요청은 인증 미들웨어보다 먼저 통과시킵니다.
2. 응답에 \`Access-Control-Allow-Methods\`로 PUT을, \`Access-Control-Allow-Headers\`로 \`Content-Type, Authorization\`을 허용합니다.
3. 쿠키를 보낸다면 \`Access-Control-Allow-Credentials: true\`와 함께 \`Allow-Origin\`을 \`*\`가 아닌 실제 출처로 지정합니다.

Express라면 \`cors\` 미들웨어를 인증보다 위에 두면 됩니다.

\`\`\`
app.use(cors({ origin: 'https://app.example.com', credentials: true }))
app.use(auth)
\`\`\``,
      },
    ],
  },
]
