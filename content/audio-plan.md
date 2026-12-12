# 《全频带阻塞干扰》音频方案

按 [定稿分镜](storyboard.md) 的时间试听。每段先放录好的旁白，再比较一小段音乐与干声。表里的时长是本机文件的完整时长，精确秒数见 [音频目录](audio-catalog.json)。TNO 优先，其次是 TFR 的 TFR_mu_tfr_ 系列。候选根据叙事位置、持续时间和你点名的偏好安排，实际听感、进出点与最终选曲留待试听。

## 音乐与留白

| 章节与试听窗口 | 本地文件 | 试听时对照的内容 |
| --- | --- | --- |
| 01–02 · 00:00–03:18 | TNO · [Lost Battle · lost_battle.ogg](/Users/rynt/Desktop/Code/story/full-spectrum-barrage-jamming/temp/TNO_songs/lost_battle.ogg)，3:27.87。TNO · [Briefing Room · Briefing_Room.ogg](/Users/rynt/Desktop/Code/story/full-spectrum-barrage-jamming/temp/TNO_songs/Briefing_Room.ogg)，3:19.26 | 首句留干声，片名停稳后分别试入一种。到 1997 年复核和使馆事件说明时，检查音乐能否退到旁白之后。一次试听可覆盖这两章。 |
| 03 · 03:18–11:53 | TNO · [Cipher · Cipher.ogg](/Users/rynt/Desktop/Code/story/full-spectrum-barrage-jamming/temp/TNO_songs/Cipher.ogg)，3:01.55。TFR · [Fractured Timeline · TFR_mu_tfr_fractured_timeline.ogg](/Users/rynt/Desktop/Code/story/full-spectrum-barrage-jamming/temp/00_tfr_music/TFR_mu_tfr_fractured_timeline.ogg)，4:01.75 | 都试 03.1–03.3 的版本与外交转换。后半可干声。保持兵力数字、政策原文和阿尔巴特回忆的停顿。 |
| 04–05 · 11:53–17:03 | 先试听干声。TNO · [Lost Battle · lost_battle.ogg](/Users/rynt/Desktop/Code/story/full-spectrum-barrage-jamming/temp/TNO_songs/lost_battle.ogg)，3:27.87，可试在 04 转 05 时复用一小段。 | 岩田段、林云和唐纳森转入辩论处、帕克演说处以人声承载。先试两章之间的空白，再比有音乐的版本。 |
| 06–07 · 17:03–21:10 | TNO · [Entropy · Entropy.ogg](/Users/rynt/Desktop/Code/story/full-spectrum-barrage-jamming/temp/TNO_songs/Entropy.ogg)，3:42.51。TNO · [Starward Gaze v2 · starward_gaze.ogg](/Users/rynt/Desktop/Code/story/full-spectrum-barrage-jamming/temp/TNO_songs/starward_gaze.ogg)，8:13.99 | Entropy 可试 06.1 灯熄前的一小段，Starward Gaze v2 可试 07.2 日珥的一小段，开关和收束都由旁白决定。断联处给半拍静默或保留干声。 |
| 08 · 21:10–25:09 | TNO · [Reflection · reflection.ogg](/Users/rynt/Desktop/Code/story/full-spectrum-barrage-jamming/temp/TNO_songs/reflection.ogg)，3:52.41。另留干声版本作对照。 | 试经费卡和初次提到录音的过门。到林云遗言、三段对读和失语时退掉音乐，留给句子自然停顿。 |
| 09–10 · 25:09–27:44 | TNO · [Our Flag Was Still There · our_flag_was_still_there.ogg](/Users/rynt/Desktop/Code/story/full-spectrum-barrage-jamming/temp/TNO_songs/our_flag_was_still_there.ogg)，2:16.33。TNO · [Remnants · Remnants.ogg](/Users/rynt/Desktop/Code/story/full-spectrum-barrage-jamming/temp/TNO_songs/Remnants.ogg)，2:26.45。补充可试听 Ayden_George 合集的 [thepriceofsilence.ogg](/Users/rynt/Desktop/Code/story/full-spectrum-barrage-jamming/temp/Ayden_George/thepriceofsilence.ogg)，1:00.14。 | 两个 TNO 选项都在 10.1 开头与片尾署名之间试放。补充曲目只试约一分钟的结尾，并和干声对照。09 的现实对照先保持干声。 |

## 轨道与入口

| 轨道 | 位置与做法 |
| --- | --- |
| Narration | 先录定稿，用每段实际口播长度锁画。短引由解说自然带出，保留换气与停顿。终混逐段检查数字、专名和话尾的可懂度。 |
| Music | 只挂已选择的进入、退出点。保留单独静音的轨道，便于对照。对白分析、数字和专名密集时，先试降低音量或留空。 |
| Radio | 优先试听 02.1 报错前和 06.1 关灯前。先放两处各约 1–2 秒的低电平片段，检查对旁白的影响。把它当作背景通信听感，无需辨认、转录或加字幕。 |
| Ambience | 04.1 公路画面或 06.2 的技术过门各是一个备选窗口。若选 BF3 加载合成音整段作环境，先单独试听，按听到的声层决定是否留空 Music 和 Radio。 |
| Voice | 样片及现有叙事无需另加士兵语音。若后续明确需要标出某一处不承担情节的环境，才核对 TNO 美军／俄军或 TFR 的 PLA 素材及授权。小说人物的对白留给原文卡和解说。 |

eastern-crisis 的无线电脚本在 348 秒内接续交叉淡化片段，并铺连续低底噪。本片只保留分离的短插入。若复用其片段增益思路，可从旧源增益再降 6 dB 起听，用有声解说作对照确认压低之后的实际效果。06.1 灯灭时退出 Music、Radio，连同同一音源自带的环境声一起退掉。静默长度随实际口播停顿调整。 [eastern-crisis 脚本](</Users/rynt/Desktop/Code/GitHub/remotion/eastern-crisis/scripts/generate-radio-bed.mjs>)

## BF3 候选

| 素材 | 可直接试听的本地文件 | 入口 |
| --- | --- | --- |
| loading_music | [SP_Jet_Music_Loading_01_Wave.wav](/Users/rynt/Desktop/Code/GitHub/BF3-BGM/loading_music/SP_Jet_Music_Loading_01_Wave.wav)，33.82 秒。[SP_Tank_Music_Loading_01_Wave.wav](/Users/rynt/Desktop/Code/GitHub/BF3-BGM/loading_music/SP_Tank_Music_Loading_01_Wave.wav)，64.49 秒 | 比较 06.2 技术过门或 04.1 公路切入。文件名用于定位素材，实际有没有载具、无线电、音乐共存，逐个试听后再标。 |
| RadioChatter | [radio_nonsens_Wave 0 1 0.wav](</Users/rynt/Desktop/Code/GitHub/BF3-BGM/RadioChatter/radio_nonsens_Wave 0 1 0.wav>)，7.64 秒。[radio_nonsens_Wave 0 12 0.wav](</Users/rynt/Desktop/Code/GitHub/BF3-BGM/RadioChatter/radio_nonsens_Wave 0 12 0.wav>)，7.33 秒 | 两段只作试听起点。使用时选择不抢字的短窗口，06.1 关灯后退到静音。 |
| loading_map | 47 个 DDS 贴图 | 点查目录后归入非音频资产。样片使用自绘画面。 |

## 来源与发布权利

- [音频目录](audio-catalog.json) 含 595 个 Ogg 音乐文件（TNO 185、TFR 包 83、Ayden_George 合集 327）和 122 个 BF3 WAV（加载 40、RadioChatter 82）。每项有实际容器、编码及 ffprobe 秒数。名称采用内嵌 Title、已确认曲名或文件名。TFR、Ayden_George 配置的 asset ID 和歌单登记单独保留。缺失发布曲名的项目保留文件名线索。
- TNO 官方 OST 标注 Lost Battle 由 Snow(d)man 作曲，Our Flag Was Still There 由 High Tier Hawaiian 作曲。TFR 官方曲目页也可用于逐曲核对。Ayden_George 合集里可能同时有原创、翻录和改编，逐曲核对作者、原曲及录音使用权。三组素材的公开视频使用许可均待核。 [TNO Lost Battle](https://www.youtube.com/watch?v=WjYv1V3L964) · [TNO Our Flag Was Still There](https://www.youtube.com/watch?v=us1fmhYTlJg) · [TFR 官方曲目示例](https://www.youtube.com/watch?v=6F3RMOvBj9E)
- BF3 以本地 BF3-BGM 为盘点来源，Git origin 指向 BF3-BGM。任务提供的 bf3-dump 地址保留为来源线索。EA 内容政策对数据挖掘和第三方音乐另有限制，这批独立音频的公开使用权仍待核。 [本地对应的 Git 仓库](https://github.com/AaaRynt/BF3-BGM) · [任务提供的来源](https://github.com/AaaRynt/bf3-dump) · [EA 内容政策](https://help.ea.com/en/articles/security-and-rules/ea-content-policy/)

样片为静音。配乐确认后记录对应的文件、试听版本、实际截取区间、作者署名和使用权依据。
