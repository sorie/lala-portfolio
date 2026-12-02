# lala-portfolio

정소리 — Frontend Developer 포트폴리오.

## Live

https://lala-portfolio.vercel.app

## Preview (로컬)

```bash
cd /Users/lala/Developer/lala-portfolio
python3 -m http.server 5173
# http://localhost:5173
# Admin catalog: http://localhost:5173/work/lala-system/preview/
```

포트폴리오 **루트**에서 서버를 띄워야 `/work/lala-system/` CSS가 붙습니다.

## Live links

| Work | URL |
|------|-----|
| Lala Admin | `/work/lala-system/preview/` (이 레포에 포함 → 배포 시 같이 공개) |
| lalaland | https://lalaland-zeta.vercel.app |
| 파당요가 | https://padang-yoga.vercel.app |
| DIAL070 PBX | 첫 화면 이미지 (`images/dial070-pbx-login.png`) — 공개 URL 없음 · 첫 React |
| Soland | https://sorie.github.io/soland |
| crotree | 첫 화면 `images/crotree-login.png` |
| 말톡노트 화상채팅 | https://vc.dial070.co.kr/ |
| 다이얼 · Maaltalk 홈 | 라이브 연결 없음 (현재 사이트 ≠ 제작 당시) |
| 중문요가원 / 바디올로지 제주 | Notion + 아임웹 (`hyogapila`) |

## Admin 소스

배포용 카탈로그는 `work/lala-system/`에 있습니다.  
작업 원본은 `/Users/lala/Developer/lala-system` — 수정 후:

```bash
rsync -a --delete --exclude patterns --exclude .DS_Store \
  /Users/lala/Developer/lala-system/admin/ \
  /Users/lala/Developer/lala-portfolio/work/lala-system/
```

## Structure

```
index.html
css/styles.css
work/lala-system/   # admin catalog (css, tokens, icons, preview)
README.md
```
