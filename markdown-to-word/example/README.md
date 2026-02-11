# React Native Markdown to Word - Example App

这是 `react-native-markdown-to-word` 库的示例应用，展示了如何在 Expo 项目中使用该库。

## 功能展示

- ✅ Markdown 编辑器
- ✅ 实时文档统计
- ✅ 一键导出为 Word
- ✅ 文件分享功能
- ✅ 转换结果显示

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动应用

```bash
npx expo start
```

### 3. 运行

- 按 `i` 在 iOS 模拟器中运行
- 按 `a` 在 Android 模拟器中运行
- 扫描二维码在真机上运行（需要安装 Expo Go）

## 项目结构

```
example/
├── App.tsx              # 主应用组件
├── app.json            # Expo 配置
├── package.json        # 依赖配置
└── README.md          # 本文件
```

## 使用的功能

### 1. useMarkdownToWord Hook

```typescript
const { 
  convert, 
  isConverting, 
  result, 
  getStatistics 
} = useMarkdownToWord();
```

### 2. MarkdownToWordButton 组件

```typescript
<MarkdownToWordButton
  markdown={markdown}
  title="导出为Word文档"
  options={{
    documentTitle: 'Markdown文档',
    fileName: 'markdown-export.docx',
  }}
  onSuccess={(filePath) => console.log('成功:', filePath)}
  onError={(error) => console.error('失败:', error)}
/>
```

### 3. 文档统计

```typescript
const stats = getStatistics(markdown);
// 返回: wordCount, charCount, lineCount, headingCount, etc.
```

## 支持的 Markdown 语法

示例应用展示了以下 Markdown 语法的转换：

- 标题 (H1-H6)
- 粗体、斜体、删除线
- 无序列表和有序列表
- 代码块和行内代码
- 引用块
- 表格
- 分割线

## 自定义

你可以修改 `App.tsx` 来：

- 自定义 UI 样式
- 添加更多功能
- 测试不同的 Markdown 内容
- 调整转换选项

## 技术栈

- **React Native** - 移动应用框架
- **Expo** - 开发工具和平台
- **TypeScript** - 类型安全
- **react-native-markdown-to-word** - Markdown 转 Word 库

## 常见问题

### Q: 为什么在 Expo Go 中可以运行？

A: 因为我们使用了 Expo 的原生模块（`expo-file-system` 和 `expo-sharing`），这些模块在 Expo Go 中是内置的。

### Q: 如何修改文档样式？

A: 在 `convert()` 方法的 `options` 参数中添加 `styles` 配置：

```typescript
await convert(markdown, {
  styles: {
    defaultFontSize: 24,
    headings: {
      h1: { fontSize: 48, bold: true }
    }
  }
});
```

### Q: 生成的文件在哪里？

A: 文件保存在应用的文档目录中。使用 `autoShare: true` 可以让用户选择保存位置或分享到其他应用。

## 反馈

如果你发现任何问题或有改进建议，请在 GitHub 上提交 Issue。

## 许可证

MIT License
