/**
 * React Native Markdown to Word
 *
 * 一个用于将Markdown文本转换为Word文档的React Native库
 *
 * @example
 * ```typescript
 * import { MarkdownToWord, useMarkdownToWord } from 'react-native-markdown-to-word';
 *
 * // 方法1: 使用Hook
 * const { convert, isConverting, result } = useMarkdownToWord();
 *
 * const handleConvert = async () => {\ *   const result = await convert(markdownContent, {
    /**
 * React Native Markdown to Word
 *
 * 一个用于将Markdown文本转换为Word文档的React Native库
 *
 * @example
 * ```typescript
 * import { MarkdownToWord, useMarkdownToWord } from 'react-native-markdown-to-word';
 *
 * // 方法1: 使用Hook
 * const { convert, isConverting, result } = useMarkdownToWord();
 *
 * const handleConvert = async () => {
 *   const result = await convert(markdownContent, {
 *     documentTitle: '我的文档',
 *     fileName: 'my-document.docx',
 *     autoShare: true,
 *   });
 * };
 *
 * // 方法2: 使用类直接调用
 * const converter = new MarkdownToWord();
 * const result = await converter.convertMarkdown(markdownContent);
 * ```
 */

// 导出核心类
export { MarkdownToWord } from './markdown-to-word';
export { MarkdownParser } from './parser';
export { DocxGenerator } from './docx-generator';
export { SimpleDocxBuilder } from './simple-docx-builder';
export { FileUtils } from './file-utils';

// 导出React Native相关组件和Hooks
export { useMarkdownToWord } from './hooks/useMarkdownToWord';
export { MarkdownToWordButton } from './components/MarkdownToWordButton';
export { MarkdownToWordProvider } from './components/MarkdownToWordProvider';

// 导出类型定义
export type {
  Token,
  MarkdownBlockType,
  MarkdownInlineType,
  DocumentStyles,
  TextStyle,
  ConversionOptions,
  ConversionResult,
  ParserOptions,
  ImageData,
  TableCell,
  TableRow,
  DocumentElement,
} from './types';

// 默认导出
export { default } from './markdown-to-word';
