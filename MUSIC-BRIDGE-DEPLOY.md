# Hogwarts Music Bridge

为 Hogwarts GitHub Pages 游戏提供网易云二维码登录与歌单读取 API。

## 部署
1. 在 Render 选择 New → Blueprint，连接此仓库。
2. Render 会读取根目录的 render.yaml，创建 hogwarts-music-bridge。
3. 等待服务状态变为 Live，打开服务地址加上 /api/health，应看到 {"ok":true,...}。
4. 将服务地址填入游戏「留声室 → 网易云账号」中的服务地址栏。

## 安全
- 不要把网易云密码、Cookie 或 MUSIC_U 写进仓库、Issue 或前端代码。
- 二维码登录后 Cookie 只保存在后端进程内存，浏览器仅保存随机会话标识。
- 当前使用内存会话；后端重启或免费实例休眠后需要重新扫码。
- 仅用于读取账号歌单和歌曲元数据，不提供绕过会员/版权限制的音频下载。
