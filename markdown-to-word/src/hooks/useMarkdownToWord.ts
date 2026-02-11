import { useState, useCallback, useRef } from 'react';
import { MarkdownToWord } from '../markdown-to-word';
import type { ConversionOptions, ConversionResult, ParserOptions, Token } from '../types';

/**
 * useMarkdownToWord Hook
 *
 * 在React组件中方便地使用Markdown到Word的转换功能
 *
 * @example
 * ```tsx
 * const MyComponent = () => {
 *   const { convert, isConverting, result, progress, error } = useMarkdownToWord();
 *
 *   const handleConvert = async () => {
 *     await convert(markdownText, {
 *       documentTitle: '我的文档',
 *       fileName: 'my-doc.docx'
 *     });
 *   };
 *
 *   return (
 *     <Button
 *       title="转换为Word"
 *       onPress={handleConvert}
 *       disabled={isConverting}
 *     />
 *   );
 * };
 * ```
 */
export const useMarkdownToWord = (parserOptions?: ParserOptions) => {
  const [isConverting, setIsConverting] = useState(false);
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const converterRef = useRef(new MarkdownToWord(parserOptions));

  /**
   * 转换Markdown为Word
   */
  const convert = useCallback(async (
    markdown: string,
    options: ConversionOptions = {}
  ): Promise<ConversionResult> => {
    setIsConverting(true);
    setProgress(0);
    setError(null);

    try {
      setProgress(10);  // 开始解析

      // 验证输入
      if (!markdown || markdown.trim().length === 0) {
        throw new Error('Markdown内容不能为空');
      }

      setProgress(30);  // 解析完成

      // 执行转换
      const conversionResult = await converterRef.current.convert(markdown, options);

      setProgress(100);

      if (!conversionResult.success) {
        throw new Error(conversionResult.error || '转换失败');
      }

      setResult(conversionResult);
      return conversionResult;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '未知错误';
      setError(errorMessage);

      const failedResult: ConversionResult = {
        success: false,
        filePath: '',
        fileSize: 0,
        error: errorMessage,
      };

      setResult(failedResult);
      return failedResult;
    } finally {
      setIsConverting(false);
    }
  }, []);

  /**
   * 仅解析Markdown，不生成文档
   */
  const parseOnly = useCallback((markdown: string): Token[] => {
    return converterRef.current.parseMarkdown(markdown);
  }, []);

  /**
   * 获取统计信息
   */
  const getStatistics = useCallback((markdown: string) => {
    return converterRef.current.getStatistics(markdown);
  }, []);

  /**
   * 验证Markdown
   */
  const validate = useCallback((markdown: string): boolean => {
    return converterRef.current.validateMarkdown(markdown);
  }, []);

  /**
   * 清除当前状态和结果
   */
  const clear = useCallback(() => {
    setResult(null);
    setProgress(0);
    setError(null);
    setIsConverting(false);
  }, []);

  /**
   * 重新设置解析器选项
   */
  const updateParserOptions = useCallback((options: ParserOptions) => {
    converterRef.current.setParserOptions(options);
  }, []);

  return {
    // 状态
    isConverting,
    result,
    progress,
    error,

    // 方法
    convert,
    parseOnly,
    getStatistics,
    validate,
    clear,
    updateParserOptions,

    // 原始实例（高级用法）
    converter: converterRef.current,
  };
};

export default useMarkdownToWord;
