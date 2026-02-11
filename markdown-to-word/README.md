# React Native Markdown to Word

一个强大的React Native库，用于将Markdown文本转换为Microsoft Word文档（.docx格式）。

## 功能特性

- ✅ **完整的Markdown支持** - 支持标题、段落、列表、代码块、引用、表格等
- ✅ **样式自定义** - 灵活配置文档样式，包括字体、颜色、边距等
- ✅ **简单易用** - 提供Hook组件和简单的API
- ✅ **Expo支持** - 完全兼容Expo，使用expo-file-system和expo-sharing
- ✅ **TypeScript支持** - 完整的类型定义
- ✅ **跨平台** - 支持iOS和Android平台

## 安装

```bash
npm install react-native-markdown-to-word
# 或
yarn add react-native-markdown-to-word
```

### 依赖安装

本库依赖以下Expo包，请确保同时安装：

```bash
# 使用 Expo
npx expo install expo-file-system expo-sharing

# 或使用 npm
npm install expo-file-system expo-sharing
```

> **注意**: 本库完全支持Expo，可以在Expo Go中直接运行，无需创建开发构建。

## 快速开始

### 方法1: 使用Hook (推荐)

```typescript
import { useMarkdownToWord } from 'react-native-markdown-to-word';
import { Button, View, Text } from 'react-native';

const MyComponent = () => {
  const { convert, isConverting, result } = useMarkdownToWord();

  const handleConvert = async () => {
    const markdown = '# 标题\n\n这是内容。';
    const result = await convert(markdown, {
      documentTitle: '我的文档',
      fileName: 'document.docx',
      autoShare: true,
    });
  };

  return (
    <Button
      title="转换为Word"
      onPress={handleConvert}
      disabled={isConverting}
    />
  );
};
```

### 方法2: 使用组件

```typescript
import { MarkdownToWordButton } from 'react-native-markdown-to-word';

const MyComponent = () => (
  <MarkdownToWordButton
    markdown={markdownContent}
    title="导出为Word"
    options={{ fileName: 'export.docx' }}
    onSuccess={(filePath) => console.log(filePath)}
    onError={(error) => console.error(error)}
  />
);
```

### 方法3: 直接调用

```typescript
import { MarkdownToWord } from 'react-native-markdown-to-word';

const converter = new MarkdownToWord();
const result = await converter.convertMarkdown('# 标题\n\n内容');
```

## 支持的Markdown语法

| 语法 | 状态 |
|------|------|
| 标题 (H1-H6) | ✅ |
| 粗体/斜体 | ✅ |
| 删除线 | ✅ |
| 无序列表 | ✅ |
| 有序列表 | ✅ |
| 表格 | ✅ |
| 代码块 | ✅ |
| 行内代码 | ✅ |
| 引用 | ✅ |
| 分割线 | ✅ |
| 链接 | ✅ |

## Expo 使用指南

本库完全支持 Expo，无需创建开发构建（Development Build），可以直接在 Expo Go 中运行。

### 在 Expo 项目中使用

1. **安装依赖**
```bash
npx expo install react-native-markdown-to-word expo-file-system expo-sharing
```

2. **在代码中使用**
```typescript
import { useMarkdownToWord } from 'react-native-markdown-to-word';

function MyComponent() {
  const { convert, isConverting } = useMarkdownToWord();

  const handleExport = async () => {
    const result = await convert(markdownText, {
      documentTitle: '我的文档',
      fileName: 'export.docx',
      autoShare: true, // 自动打开分享对话框
    });

    if (result.success) {
      console.log('导出成功:', result.filePath);
    }
  };

  return (
    <Button 
      title="导出为Word" 
      onPress={handleExport}
      disabled={isConverting}
    />
  );
}
```

3. **运行项目**
```bash
npx expo start
```

### 文件保存位置

- **iOS**: 文件保存在应用的文档目录中
- **Android**: 文件保存在应用的文档目录中

使用 `autoShare: true` 选项可以在转换完成后自动打开系统分享对话框，用户可以选择保存到文件、分享到其他应用等。

## API文档

### useMarkdownToWord Hook

React Hook，提供完整的 Markdown 转 Word 功能。

```typescript
const {
  convert,           // 转换函数
  isConverting,      // 是否正在转换
  result,            // 转换结果
  progress,          // 转换进度 (0-100)
  error,             // 错误信息
  clear,             // 清除结果
  getStatistics,     // 获取统计信息
  validate,          // 验证 Markdown
} = useMarkdownToWord(parserOptions);
```

#### 方法说明

**convert(markdown: string, options?: ConversionOptions): Promise<ConversionResult>**

转换 Markdown 为 Word 文档。

```typescript
const result = await convert(markdownText, {
  documentTitle: '文档标题',
  fileName: 'my-document.docx',
  autoShare: true,
});
```

**getStatistics(markdown: string)**

获取 Markdown 文档的统计信息。

```typescript
const stats = getStatistics(markdownText);
// 返回: { wordCount, charCount, lineCount, headingCount, ... }
```

### ConversionOptions

```typescript
interface ConversionOptions {
  styles?: DocumentStyles;      // 文档样式
  documentTitle?: string;       // 文档标题
  documentAuthor?: string;      // 文档作者
  fileName?: string;            // 文件名
  autoShare?: boolean;          // 自动分享
}
```

### ConversionResult

```typescript
interface ConversionResult {
  filePath: string;    // 文件路径
  fileSize: number;    // 文件大小（字节）
  success: boolean;    // 是否成功
  error?: string;      // 错误信息
}
```

### MarkdownToWordButton 组件

即用型按钮组件。

```typescript
<MarkdownToWordButton
  markdown={markdownText}
  title="导出为Word"
  options={{
    documentTitle: '我的文档',
    fileName: 'export.docx',
    autoShare: true,
  }}
  onSuccess={(filePath) => console.log('成功:', filePath)}
  onError={(error) => console.error('失败:', error)}
  buttonStyle={{ backgroundColor: '#007AFF' }}
  textStyle={{ color: '#FFFFFF' }}
/>
```

### MarkdownToWord 类

直接使用类进行转换（不使用 React）。

```typescript
import { MarkdownToWord } from 'react-native-markdown-to-word';

const converter = new MarkdownToWord();

// 转换
const result = await converter.convert(markdownText, options);

// 获取统计
const stats = converter.getStatistics(markdownText);

// 验证
const isValid = converter.validateMarkdown(markdownText);
```

## 高级用法

### 自定义文档样式

```typescript
const result = await convert(markdown, {
  styles: {
    margins: {
      top: 1440,    // 1英寸 = 1440 twips
      right: 1440,
      bottom: 1440,
      left: 1440,
    },
    defaultFontSize: 24,  // 12pt = 24 half-points
    headings: {
      h1: {
        fontSize: 48,
        bold: true,
        color: '#000000',
      },
    },
    paragraph: {
      lineSpacing: 240,  // 行间距
    },
  },
});
```

### 获取文档统计

```typescript
const { getStatistics } = useMarkdownToWord();

const stats = getStatistics(markdown);
console.log(`
  单词数: ${stats.wordCount}
  字符数: ${stats.charCount}
  标题数: ${stats.headingCount}
  表格数: ${stats.tableCount}
`);
```

## 示例项目

查看 `example` 目录获取完整的示例应用。

```bash
cd example
npm install
npx expo start
```

## 常见问题

### Q: 支持哪些平台？
A: 支持 iOS 和 Android，完全兼容 Expo。

### Q: 需要创建开发构建吗？
A: 不需要！本库使用 Expo 的原生模块，可以直接在 Expo Go 中运行。

### Q: 生成的文件保存在哪里？
A: 文件保存在应用的文档目录中。使用 `autoShare: true` 可以让用户选择保存位置。

### Q: 支持图片吗？
A: 当前版本暂不支持图片，将在未来版本中添加。

### Q: 如何自定义样式？
A: 通过 `ConversionOptions.styles` 参数自定义文档样式。

## 许可证

MIT License