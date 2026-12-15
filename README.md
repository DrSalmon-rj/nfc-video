# NFC 视频网页

NFC 标签里写入的不是视频或网页程序，而是一条很小的 **NDEF URL 记录**（通常只有几十字节）。手机贴近标签后，系统读到这个网址并自动用浏览器打开；网页和视频放在 GitHub Pages、服务器或视频平台上。

```
NFC 标签（一个网址） → 手机浏览器 → https://你的地址/ → 播放视频
```

视频不占 NFC 标签容量，只取决于托管服务的带宽和存储。

## 文件说明

| 文件 | 作用 |
| --- | --- |
| `index.html` | 单视频自动播放页面（毛玻璃卡片，按 `?v=视频id` 切换视频） |
| `videos.js` | 视频配置（每个视频的 id、文件路径） |
| `videos/` | 放网页使用的 H.264 视频文件和封面图 |
| `assets/` | 背景图：默认 `background.jpg`，nzy 系列使用 `background-nzy.jpg` |
| `.nojekyll` | 让 GitHub Pages 原样提供文件，不做 Jekyll 处理 |
| `README.md` | 本说明 |

## 一、添加视频

1. 把视频放进 `videos/` 目录，例如 `videos/2.mp4`。
2. 用记事本打开 `videos.js`，按下面格式添加：

   ```js
   window.NFC_VIDEOS = {
     siteTitle: "我的视频",
     defaultId: "lcr1",
     videos: [
       { id: "lcr1", src: "videos/lcr1-h264.mp4" },
       { id: "lcr2", src: "videos/lcr2.mp4" }
     ]
   };
   ```

   - `id`：这个视频的唯一 ID，建议只用小写英文、数字和连字符
   - `src`：视频文件路径（相对路径）
   - `poster`：可选封面图路径
   - `background`：可选，该视频专用背景图路径；不写则使用默认背景
   - `theme`：可选，设为 `dark` 时使用深色磨砂背景层；nzy1–nzy12 使用深色主题
   - `defaultId`：访问不带 `?v=` 的网址时默认播放的视频
   - `siteTitle`：浏览器标签页标题；页面只显示视频，不显示标题/简介

3. 直接双击 `index.html` 即可在电脑上预览。

**视频格式建议：** MP4 容器 + H.264 视频 + AAC 音频。手机拍的 MOV 或 HEVC 视频建议先转成 MP4/H.264，兼容性最好。文件名建议只用英文、数字和连字符。

### 多张 NFC 卡对应不同视频

当前共配置 21 个视频，每张卡写入带 `?v=视频id` 的网址即可：

| 视频 ID | 写入 NFC 的网址 |
| --- | --- |
| `lcr1` | `https://drsalmon-rj.github.io/nfc-video/?v=lcr1` |
| `lcr2` | `https://drsalmon-rj.github.io/nfc-video/?v=lcr2` |
| `lcr3` | `https://drsalmon-rj.github.io/nfc-video/?v=lcr3` |
| `lcr4` | `https://drsalmon-rj.github.io/nfc-video/?v=lcr4` |
| `lcr5` | `https://drsalmon-rj.github.io/nfc-video/?v=lcr5` |
| `lcr6` | `https://drsalmon-rj.github.io/nfc-video/?v=lcr6` |
| `lcr7` | `https://drsalmon-rj.github.io/nfc-video/?v=lcr7` |
| `lcr8` | `https://drsalmon-rj.github.io/nfc-video/?v=lcr8` |
| `lcr9` | `https://drsalmon-rj.github.io/nfc-video/?v=lcr9` |
| `nzy1` | `https://drsalmon-rj.github.io/nfc-video/?v=nzy1` |
| `nzy2` | `https://drsalmon-rj.github.io/nfc-video/?v=nzy2` |
| `nzy3` | `https://drsalmon-rj.github.io/nfc-video/?v=nzy3` |
| `nzy4` | `https://drsalmon-rj.github.io/nfc-video/?v=nzy4` |
| `nzy5` | `https://drsalmon-rj.github.io/nfc-video/?v=nzy5` |
| `nzy6` | `https://drsalmon-rj.github.io/nfc-video/?v=nzy6` |
| `nzy7` | `https://drsalmon-rj.github.io/nfc-video/?v=nzy7` |
| `nzy8` | `https://drsalmon-rj.github.io/nfc-video/?v=nzy8` |
| `nzy9` | `https://drsalmon-rj.github.io/nfc-video/?v=nzy9` |
| `nzy10` | `https://drsalmon-rj.github.io/nfc-video/?v=nzy10` |
| `nzy11` | `https://drsalmon-rj.github.io/nfc-video/?v=nzy11` |
| `nzy12` | `https://drsalmon-rj.github.io/nfc-video/?v=nzy12` |

- 不带 `?v=` 的 `https://drsalmon-rj.github.io/nfc-video/` 会播放 `defaultId` 指定的视频。
- 只要 `id` 不变，以后替换视频文件不用重新写卡；只有改 `id` 才需要重写。

## 二、部署（不用买服务器）

### 方案 A：GitHub Pages（免费，推荐）

只要有 GitHub 账号，就不需要买域名或服务器；GitHub 会免费提供一个子域名。

1. 在 GitHub 新建一个 **Public** 仓库，例如 `nfc-video`；创建时不要勾选 Add a README / .gitignore / license，保持空仓库。
2. 把 `nfc-video-site` 文件夹里的**全部内容**上传到仓库根目录（`index.html` 必须在根目录）。
   - 通过网页上传时，单个文件最大 **25 MB**；更大的文件需要用 Git 或 GitHub Desktop 上传。
   - 通过 Git 上传时，单个文件最大 **100 MB**；整个 Pages 站点建议控制在 **1 GB** 以内。
3. 进入仓库的 **Settings → Pages**，在 **Build and deployment** 下选择 **Deploy from a branch**，Branch 选 `main`（如果仓库默认分支是 `master` 就选 `master`），目录选 `/ (root)`，保存。
4. 等待 1–2 分钟，页面上会显示访问网址，形如：

   ```
   https://<你的GitHub用户名>.github.io/nfc-video/
   ```

5. 用手机**断开 WiFi、使用移动数据**打开这个网址，确认视频能正常播放。

> GitHub Pages 在中国大陆的访问情况可能不稳定，建议先让国内的朋友测试。如果打不开，可以改用方案 B，或者把视频放到 B站并将 B站链接直接写入 NFC。
>
> 参考：[GitHub Pages 限制](https://docs.github.com/zh/pages/getting-started-with-github-pages/github-pages-limits)、[大文件限制](https://docs.github.com/zh/repositories/working-with-files/managing-large-files/about-large-files-on-github)。

### 方案 B：自己的服务器 / 域名

1. 把 `nfc-video-site` 文件夹里的**全部内容**上传到服务器的某个目录，例如 `/var/www/html/nfc/`。
2. 确保可以通过这个网址访问：

   ```
   https://你的域名/nfc/
   ```

   访问时要能看到你的视频页面。
3. 建议使用 **HTTPS**。不要加登录验证，因为 NFC 扫码打开页面时无法替你登录。
4. 用手机**断开 WiFi、使用移动数据**访问一次，确认视频能正常播放。

> 大多数 Nginx / Apache / 对象存储（如阿里云 OSS、腾讯云 COS）都支持 HTTP Range，可直接拖动视频进度。若视频很大，建议放到对象存储或 CDN，不要塞进便宜的虚拟主机。

## 三、把网址写入 NFC 标签（用 iPhone）

### 需要的条件

- **iPhone XS / XR 或更新机型**（当前 App Store 版本的 NFC Tools 要求 iOS 17；官方说明 App 兼容从 iPhone 7 起，但 iPhone 7 / 8 / X 等旧机型可能装不了最新版，需要借安卓手机或电脑读写器写入）。
- App Store 安装 **NFC Tools**：[App Store 页面](https://apps.apple.com/cn/app/nfc-tools/id1252962749)。该 App 支持读取和写入 NFC 标签。
- NFC 标签推荐 **NTAG213 / NTAG215 / NTAG216**（NFC Forum Type 2、支持 NDEF）。只存一条网址，NTAG213 的 144 字节容量就够用，买 NTAG215 更宽裕。**不要买 Mifare Classic**（iPhone 无法正常读取/写入）。

### 写入步骤

1. 打开 NFC Tools，先到 **「读取」** 页面，把 iPhone 顶部靠近标签，确认：
   - 标签类型（例如 NTAG213 / NTAG215）
   - 容量
   - 是否显示可写
2. 进入 **「写入」** 页面 → **「添加记录」** → 选择 **「URL / 网址」**。
3. 填入这张卡对应视频的完整网址，例如 `https://drsalmon-rj.github.io/nfc-video/?v=lcr1`（带上 `https://`，`/` 和 `?v=` 都保留）；不带 `?v=` 的网址也可以，会播放默认视频。
4. 点击 **「写入」**，把 iPhone 顶部贴近标签并保持不动，直到提示写入成功。
5. 用**另一部手机**的相机 / NFC 测试，或直接打开该网址测试。
   - iPhone XS / XR 及更新机型：锁屏后靠近标签即可弹出网址。
   - iPhone 7 / 8 / X：需要用 NFC 应用或控制中心触发读取。
   - 安卓：解锁后靠近标签，一般会直接打开浏览器。
6. 确认无误后，如果需要防止别人改写，可以再执行「锁定 / 设为只读」。**锁定前一定要先测试好**，锁了就不能再改。

### 写入失败的常见原因

- 标签不是 NDEF 类型，或已经被锁定为只读。
- 手机壳太厚、带金属，或没有对准手机顶部 NFC 天线。
- 标签容量不足（换 NTAG215/216 再试）。
- iPhone 系统低于 iOS 17（当前 App 要求），或机型太老；旧款 iPhone 7 / 8 / X 上装不了最新版 App 时，换一部安卓手机写入。
- 标签是 Mifare Classic 或特殊门禁卡，无法按 NDEF 写入。

## 四、常见问题

**扫码没反应？**
先确认标签是 NTAG 系列且未锁定、手机壳不挡、对准顶部。部分老 iPhone 没有后台自动读取，需要打开 NFC 应用。

**网页能打开但视频不播放？**
检查视频路径和大小写；确认视频是 MP4/H.264/AAC；确认托管地址能直接访问该视频文件（浏览器打开 `https://<你的GitHub用户名>.github.io/nfc-video/videos/1.mp4` 应该能下载或播放）。

**以后换视频还要重新写标签吗？**
不用。只要 `id` 不变，换 `videos/` 里的文件或改文件路径都可以，卡片网址保持不变；只有改 `id` 时才需要重写。

**要改网址怎么办？**
标签可写的话，用 NFC Tools 重新写入新网址即可。也可以让旧网址做 301 跳转，这样不用动标签。

**视频页面需要登录吗？**
不要。NFC 触发打开的浏览器没有你的登录状态；而且公开地址才能保证任何人扫码都能看。

**自动播放？**
页面会自动尝试播放。浏览器通常禁止带声音的自动播放，被拦截时会自动改为静音播放，并在视频右上角显示一个“开启声音”按钮；这是浏览器限制，不是页面故障。
