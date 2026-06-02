@echo off
chcp 65001 >nul
title Free Claude Code - Сохранение API ключа
echo ============================================
echo   Сохранение API-ключей (навсегда для тебя)
echo ============================================
echo.
echo Ключи (вставляй какие нужны, остальные пропускай через Enter):
echo   OpenRouter: https://openrouter.ai/keys          (sk-or-v1-...)
echo   Groq:       https://console.groq.com/keys        (gsk_...)
echo   Cerebras:   https://cloud.cerebras.ai            (csk-...)  1M токенов/день
echo   Together:   https://api.together.xyz/settings/api-keys
echo   Gemini:     https://aistudio.google.com/apikey   (AIza...)
echo.

set /p ORKEY="Вставь ключ OpenRouter (Enter чтобы пропустить): "
if not "%ORKEY%"=="" (
    setx OPENROUTER_API_KEY "%ORKEY%" >nul
    echo [OK] OPENROUTER_API_KEY сохранён.
)

echo.
set /p GQKEY="Вставь ключ Groq (Enter чтобы пропустить): "
if not "%GQKEY%"=="" (
    setx GROQ_API_KEY "%GQKEY%" >nul
    echo [OK] GROQ_API_KEY сохранён.
)

echo.
set /p CBKEY="Вставь ключ Cerebras (Enter чтобы пропустить): "
if not "%CBKEY%"=="" (
    setx CEREBRAS_API_KEY "%CBKEY%" >nul
    echo [OK] CEREBRAS_API_KEY сохранён.
)

echo.
set /p TGKEY="Вставь ключ Together (Enter чтобы пропустить): "
if not "%TGKEY%"=="" (
    setx TOGETHER_API_KEY "%TGKEY%" >nul
    echo [OK] TOGETHER_API_KEY сохранён.
)

echo.
set /p GMKEY="Вставь ключ Gemini (Enter чтобы пропустить): "
if not "%GMKEY%"=="" (
    setx GEMINI_API_KEY "%GMKEY%" >nul
    echo [OK] GEMINI_API_KEY сохранён.
)

echo.
echo NVIDIA NIM: 100+ моделей, бесплатные кредиты без карты.
echo Ключ: https://build.nvidia.com  (nvapi-...)
set /p NVKEY="Вставь ключ NVIDIA (Enter чтобы пропустить): "
if not "%NVKEY%"=="" (
    setx NVIDIA_API_KEY "%NVKEY%" >nul
    echo [OK] NVIDIA_API_KEY сохранён.
)

echo.
echo GitHub Models даёт БЕСПЛАТНО Claude/GPT (с суточным лимитом).
echo Токен: https://github.com/settings/tokens (classic, scope: models:read или без scope для personal)
set /p GHKEY="Вставь GitHub-токен (Enter чтобы пропустить): "
if not "%GHKEY%"=="" (
    setx GITHUB_TOKEN "%GHKEY%" >nul
    echo [OK] GITHUB_TOKEN сохранён.
)

echo.
echo ВАЖНО: закрой это окно и ВСЕ открытые окна PowerShell/cmd,
echo затем запускай start-ccr.bat - переменные подхватятся.
echo.
pause
