@echo off
setlocal
set NAMIYA_EXIT=0
chcp 65001 >nul
cd /d "%~dp0"
title 解忧杂货铺 · 本地启动器

rem 使用项目内的独立临时目录，避免系统 TEMP 下残留/被占用的 esbuild 临时目录导致构建失败
set "NAMIYA_TMP=%~dp0.tmp\launcher-%RANDOM%-%RANDOM%"
mkdir "%NAMIYA_TMP%" >nul 2>nul
if not exist "%NAMIYA_TMP%" goto :temp_fallback
echo [环境] 临时目录使用项目本地 .tmp\ （隔离 esbuild 临时文件）
set "TEMP=%NAMIYA_TMP%"
set "TMP=%NAMIYA_TMP%"
goto :temp_ready
:temp_fallback
echo [提示] 无法创建项目本地临时目录，将使用系统临时目录。
:temp_ready

echo ============================================================
echo   解忧杂货铺 · Three.js 四季微缩景观 本地启动器
echo ============================================================
echo.

where node >nul 2>nul
if errorlevel 1 goto :no_node
where npm.cmd >nul 2>nul
if errorlevel 1 goto :no_npm

node -e "const [a,b]=process.versions.node.split('.').map(Number);const ok=(a===20&&b>=19)||(a===22&&b>=12)||a>22;process.exit(ok?0:1)"
if errorlevel 1 goto :old_node

if not exist "node_modules\vite\bin\vite.js" goto :install
if not exist "node_modules\typescript\bin\tsc" goto :install
goto :deps_ok

:install
echo.
echo [安装] 首次启动：正在安装依赖（npm ci）...
echo        需要联网，可能需要一两分钟，请稍候...
call npm.cmd ci
if errorlevel 1 goto :install_failed
echo.

:deps_ok
echo [检查] Node.js 与依赖检查通过。
node -v
echo.

if /i "%~1"=="dev" goto :run_dev
if /i "%~1"=="rebuild" goto :do_build

if exist "dist\index.html" goto :use_existing
echo [构建] 未找到 dist\index.html，正在自动构建...
echo.
goto :do_build

:use_existing
echo [Build] Using dist. To rebuild, run start.bat rebuild
echo.
goto :start_preview

:do_build
echo [构建] 正在构建最新版本（npm run build）...
echo.
call npm.cmd run build
if errorlevel 1 goto :build_failed
set NAMIYA_EXIT=1
echo.

:start_preview
echo [启动] 正在启动预览服务器并打开浏览器...
echo        默认地址：http://127.0.0.1:4173/
echo        若 4173 已被占用，Vite 会自动换用下一个端口并打开对应地址。
echo.
echo        请保持本窗口开启；按 Ctrl+C 或关闭窗口即可停止服务。
echo ------------------------------------------------------------
call npm.cmd run preview -- --open
if errorlevel 1 goto :preview_failed
goto :stopped

:run_dev
echo [开发] 正在启动开发服务器并打开浏览器（不构建，直接使用源码）...
echo        默认地址：http://127.0.0.1:5173/
echo        请保持本窗口开启；按 Ctrl+C 或关闭窗口即可停止服务。
echo ------------------------------------------------------------
call npm.cmd run dev -- --open
goto :stopped

:preview_failed
echo [Error] Preview failed. See the message above.
set NAMIYA_EXIT=1
goto :cleanup_exit

:stopped
echo.
echo 服务器已停止。
goto :cleanup_exit

:cleanup_exit
if defined NAMIYA_TMP if exist "%NAMIYA_TMP%" rmdir /s /q "%NAMIYA_TMP%" >nul 2>nul
echo 按任意键关闭此窗口...
pause
exit /b %NAMIYA_EXIT%

:no_node
echo [错误] 没有找到 Node.js。
echo        请先安装 Node.js 22.12 或更高版本：https://nodejs.org/
echo        安装后重新双击本文件。
pause
exit /b 1

:no_npm
echo [错误] 已找到 Node.js，但没有找到 npm.cmd。
echo        请重新安装 Node.js（安装包自带 npm），并确认安装目录已加入 PATH。
pause
exit /b 1

:old_node
echo [错误] 当前 Node.js 版本过低：
node -v
echo        请安装 Node.js 20.19+ 或 22.12+（推荐 22.12 或更高版本）：https://nodejs.org/
pause
exit /b 1

:install_failed
echo.
echo [错误] 依赖安装失败。请检查网络连接后重试，或在项目目录手动执行：
echo        npm ci
pause
exit /b 1

:build_failed
set NAMIYA_EXIT=1
echo.
echo [错误] 构建失败。你可以直接双击 start.bat 使用已有的 dist\ 版本（无需构建）；
echo        如需重新构建，请查看上方报错信息，或手动执行：npm run build
goto :cleanup_exit
