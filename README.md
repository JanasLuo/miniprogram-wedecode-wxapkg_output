# wxapkg_output — 微信小程序反编译产物

> **工具**: [wedecode](https://github.com/biggerstar/wedecode) v0.10.6  
> **日期**: 2026-07-17 ~ 2026-07-18  
> **环境**: macOS + 微信 4.x (V1MMWX / V1MMWX v3)

---

## 包含小程序

| AppID | 名称 | 文件数 | 加密方式 |
|-------|------|--------|----------|
| `wxdbb4c5f1b8ee7da1` | 猫眼电影 | 3,050 | 旧版 0xBE 明文 |
| `wx336dcaf6a1ecf632` | 同程旅行 | 9,398 | V1MMWX v3 |
| `wxde8ac0a21135c07d` | — | — | — |
| `wx6daf9d69228c15b1` | — | — | — |
| `wx696a42df4f2456d3` | — | — | — |
| ... | ... | ... | ... |

> 共 **80,685** 个文件

---

## 使用 wedecode 反编译

### 安装

```bash
# 全局安装
npm i wedecode -g

# 或本地安装
git clone https://github.com/biggerstar/wedecode
cd wedecode && npm install
```

### 反编译单个包

```bash
wedecode ./__APP__.wxapkg --out ./output
```

### 反编译全部包（含分包）

```bash
# 把主包和所有分包放同一目录
cp /path/to/微信缓存/wxAppId/版本号/*.wxapkg ./pkg/

# 整体反编译（自动解密 + 跨分包引用解析）
wedecode ./pkg/ --out ./output --clear
```

### GUI 模式

```bash
wedecode ui
# 打开 http://localhost:3000 拖拽上传
```

### 微信小程序包位置

```bash
# macOS 旧版微信（通常为明文 0xBE）
~/Library/Containers/com.tencent.xinWeChat/Data/.wxapplet/packages/<appId>/

# macOS 微信 4.x（V1MMWX v3 加密，wedecode 支持解密）
~/Library/Containers/com.tencent.xinWeChat/Data/Documents/app_data/radium/
  users/<hash>/applet/packages/<appId>/<version>/
```

### 常见问题

| 问题 | 原因 | 解决 |
|------|------|------|
| `❌ 检测到加密包，但无法从路径中提取 wxid` | 路径不含 AppID | 确保路径中包含 `wx` 开头的 AppID |
| 部分分包未反编译 | 分包未放一起 | 把主包+所有分包放同一目录用 `wedecode ./ --out ./output` |
| 页面代码为空壳 `Page({})` | 跨分包引用未解析 | 确保所有分包一起编译 |

---

## 免责声明

本仓库仅用于代码安全审计和学习反编译原理，请遵守国家法律法规，严禁任何非法用途。
