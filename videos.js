/*
 * 视频配置
 *
 * 每张 NFC 卡写入的网址是：
 *   https://drsalmon-rj.github.io/nfc-video/?v=视频id
 *
 * 例如：
 *   https://drsalmon-rj.github.io/nfc-video/?v=lcr1
 *
 * 不带 ?v= 的网址播放 defaultId 指定的视频。
 * 只要 id 不变，之后改标题或替换视频文件都不用重写 NFC 卡。
 *
 * 字段：
 *   id          唯一 ID，建议只用小写英文、数字和连字符
 *   title       页面标题
 *   description 可选简介
 *   src         视频路径（推荐 MP4 / H.264 + AAC）
 *   poster      可选封面图路径
 */
window.NFC_VIDEOS = {
  siteTitle: "我的视频",
  defaultId: "lcr1",
  videos: [
    { id: "lcr1", title: "视频 1", src: "videos/lcr1-h264.mp4" }

    // 添加第二个视频后，对应卡片写 ?v=video-2：
    // { id: "video-2", title: "视频 2", src: "videos/2.mp4" },
  ]
};
