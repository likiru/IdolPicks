
#!/bin/bash
set -euo pipefail

# ====== 설정값 ======
GITUSER="${GITUSER:-likiru}"                # GitHub 사용자명
GITEMAIL="${GITEMAIL:-likiru@example.com}"  # GitHub 이메일 (수정 권장)
DEFAULT_BRANCH="${DEFAULT_BRANCH:-main}"
REPO_BASE="github.com/likiru/IdolPicks.git"

# (옵션) 자동 로그인용 Secrets
# Replit Secrets에 GITHUB_USERNAME, GITHUB_TOKEN 저장 시 자동 사용
GITHUB_USERNAME="${GITHUB_USERNAME:-}"
GITHUB_TOKEN="${GITHUB_TOKEN:-}"
# ====================

echo "==> Git 버전 확인"
git --version

echo "==> Git 사용자 정보 설정"
git config --global user.name  "$GITUSER"
git config --global user.email "$GITEMAIL"

echo "==> Git 저장소 초기화"
[ -d .git ] || git init

echo "==> 원격(origin) 설정"
if [ -n "${GITHUB_TOKEN}" ] && [ -n "${GITHUB_USERNAME}" ]; then
  ORIGIN_URL="https://${GITHUB_USERNAME}:${GITHUB_TOKEN}@${REPO_BASE}"
  echo "   - Replit Secrets 인증 사용"
else
  ORIGIN_URL="https://${REPO_BASE}"
  echo "   - 푸시 시 GitHub 아이디/PAT 입력 필요"
fi

if git remote | grep -q '^origin$'; then
  git remote set-url origin "$ORIGIN_URL"
else
  git remote add origin "$ORIGIN_URL"
fi

echo "==> 브랜치 설정: ${DEFAULT_BRANCH}"
git checkout -B "$DEFAULT_BRANCH"

echo "==> 원격에 초기 파일이 있는지 확인"
if git ls-remote --heads origin "$DEFAULT_BRANCH" >/dev/null 2>&1; then
  git fetch origin "$DEFAULT_BRANCH" || true
  git pull origin "$DEFAULT_BRANCH" --allow-unrelated-histories --no-edit || true
fi

echo "==> 커밋 준비"
git add -A
if git diff --cached --quiet; then
  echo "   - 변경 없음"
else
  git commit -m "Initial commit from Replit ($(date -u +'%F %T') UTC)"
fi

echo "==> GitHub로 푸시"
git push -u origin "$DEFAULT_BRANCH"

echo "==> 완료! 저장소: https://github.com/likiru/IdolPicks"
