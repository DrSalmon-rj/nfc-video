/*
 * 视频配置
 *
 * 每张 NFC 卡写入的网址是：
 *   https://drsalmon-rj.github.io/nfc-video/?v=视频id
 *
 * 例如：https://drsalmon-rj.github.io/nfc-video/?v=lcr1
 *
 * 不带 ?v= 的网址播放 defaultId 指定的视频。
 * 只要 id 不变，之后替换视频文件不用重写 NFC 卡。
 * 页面只显示视频，不显示标题/简介，并会尝试自动播放。
 *
 * 字段：
 *   id      唯一 ID，建议只用小写英文、数字和连字符
 *   src     视频路径（推荐 MP4 / H.264 + AAC）
 *   poster  可选封面图路径
 *   background 可选背景图路径；不写则使用页面默认背景
 *   theme   可选，设为 "dark" 时使用深色磨砂背景层
 */
window.NFC_VIDEOS = {
  siteTitle: "我的视频",
  defaultId: "lcr1",
  videos: [
    { id: "lcr1", src: "videos/lcr1-h264.mp4" },
    { id: "lcr2", src: "videos/lcr2.mp4" },
    { id: "lcr3", src: "videos/lcr3.mp4" },
    { id: "lcr4", src: "videos/lcr4-h264.mp4" },
    { id: "lcr5", src: "videos/lcr5.mp4" },
    { id: "lcr6", src: "videos/lcr6.mp4" },
    { id: "lcr7", src: "videos/lcr7.mp4" },
    { id: "lcr8", src: "videos/lcr8.mp4" },
    { id: "lcr9", src: "videos/lcr9.mp4" },
    { id: "nzy1", src: "videos/nzy1.mp4", background: "assets/background-nzy.jpg", theme: "dark" },
    { id: "nzy2", src: "videos/nzy2.mp4", background: "assets/background-nzy.jpg", theme: "dark" },
    { id: "nzy3", src: "videos/nzy3.mp4", background: "assets/background-nzy.jpg", theme: "dark" },
    { id: "nzy4", src: "videos/nzy4.mp4", background: "assets/background-nzy.jpg", theme: "dark" },
    { id: "nzy5", src: "videos/nzy5.mp4", background: "assets/background-nzy.jpg", theme: "dark" },
    { id: "nzy6", src: "videos/nzy6.mp4", background: "assets/background-nzy.jpg", theme: "dark" },
    { id: "nzy7", src: "videos/nzy7.mp4", background: "assets/background-nzy.jpg", theme: "dark" },
    { id: "nzy8", src: "videos/nzy8.mp4", background: "assets/background-nzy.jpg", theme: "dark" },
    { id: "nzy9", src: "videos/nzy9.mp4", background: "assets/background-nzy.jpg", theme: "dark" },
    { id: "nzy10", src: "videos/nzy10.mp4", background: "assets/background-nzy.jpg", theme: "dark" },
    { id: "nzy11", src: "videos/nzy11.mp4", background: "assets/background-nzy.jpg", theme: "dark" },
    { id: "nzy12", src: "videos/nzy12.mp4", background: "assets/background-nzy.jpg", theme: "dark" }
  ]
};
