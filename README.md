# AI图片生成器 - Stable Diffusion启动器

一款基于React和Stable Diffusion的现代化AI图片生成平台。

## 功能特性

### 🎨 图片生成
- 支持正向和负向提示词
- 可自定义图片尺寸（256-2048px）
- 调节采样步数和CFG Scale
- 实时生成进度显示
- 支持下载生成的图片

### ✏️ 图片编辑
- 上传本地图片进行AI编辑
- 输入编辑提示词
- 可调节编辑强度（0.1-1.0）
- 保留编辑历史

### 📦 批量生成
- 支持多个提示词同时生成
- 可设置每个提示词的生成数量
- 统一参数配置
- 一键下载全部图片

## 技术栈

- **前端框架**: React 18
- **构建工具**: Vite
- **HTTP客户端**: Axios
- **UI设计**: 现代化渐变风格
- **API**: Stable Diffusion WebUI API

## 安装和运行

### 1. 安装依赖

```bash
npm install
```

### 2. 启动Stable Diffusion WebUI

确保您已经安装并启动了Stable Diffusion WebUI，并且启用了API：

```bash
# Windows
webui-user.bat --api

# Linux/macOS
./webui.sh --api
```

### 3. 启动前端应用

```bash
npm run dev
```

访问 http://localhost:3000 即可使用。

## API配置

默认API地址：http://localhost:7860

如果您的Stable Diffusion WebUI运行在不同的端口，请修改 `src/services/sdApi.js` 中的配置。

## 使用说明

### 基础生成
1. 在"图片生成"标签页输入提示词
2. 可选：输入负向提示词排除不需要的元素
3. 调整图片尺寸和参数
4. 点击"生成图片"按钮

### 图片编辑
1. 在"图片编辑"标签页上传图片
2. 输入编辑提示词
3. 调整编辑强度
4. 点击"编辑图片"按钮

### 批量生成
1. 在"批量生成"标签页添加多个提示词
2. 设置每个提示词的生成数量
3. 调整图片尺寸和参数
4. 点击"批量生成"按钮

## 注意事项

- 确保Stable Diffusion WebUI正在运行并启用API
- 生成图片需要一定时间，请耐心等待
- 建议使用NVIDIA GPU以获得最佳性能
- 大尺寸图片生成可能需要更多内存

## 开发

```bash
# 开发模式
npm run dev

# 生产构建
npm run build

# 预览构建结果
npm run preview
```

## 许可证

MIT License