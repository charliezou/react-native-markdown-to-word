import { MarkdownParser } from './parser';
import { SimpleDocxBuilder } from './simple-docx-builder';
import { FileUtils } from './file-utils';
import type {
  ConversionOptions,
  ConversionResult,
  ParserOptions,
  Token,
} from './types';

/**
 * Markdown转Word核心类
 *
 * 主要功能：
 * 1. 解析Markdown文本
 * 2. 生成Word文档
 * 3. 保存文件
 * 4. 分享文档
 */
export class MarkdownToWord {
  private parser: MarkdownParser;
  private parserOptions: ParserOptions;

  /**
   * 构造函数
   * @param parserOptions 解析器选项
   */
  constructor(parserOptions: ParserOptions = {}) {
    this.parserOptions = {
      gfm: true,
      breaks: false,
      tables: true,
      sanitize: true,
      ...parserOptions,
    };

    this.parser = new MarkdownParser(this.parserOptions);
  }

  /**
   * 将Markdown转换为Word文档
   * @param markdown Markdown文本内容
   * @param options 转换选项
   * @returns 转换结果
   */
  public async convert(
    markdown: string,
    options: ConversionOptions = {}
  ): Promise<ConversionResult> {
    try {
      // 1. 解析Markdown
      const tokens = this.parser.parse(markdown);

      // 2. 生成Word文档
      const docxData = await this.generateDocx(tokens, options);

      // 3. 保存文件
      const fileName = options.fileName || FileUtils.generateFileName('document', 'docx');
      const saveResult = await FileUtils.saveBase64ToFile(
        this.arrayBufferToBase64(docxData),
        fileName
      );

      if (!saveResult.success) {
        return saveResult;
      }

      // 4. 自动分享（如果需要）
      if (options.autoShare && saveResult.success) {
        await FileUtils.shareFile(
          saveResult.filePath,
          options.documentTitle,
          '分享Markdown生成的Word文档'
        );
      }

      return saveResult;
    } catch (error) {
      console.error('Markdown转Word失败:', error);
      return {
        filePath: '',
        fileSize: 0,
        success: false,
        error: error instanceof Error ? error.message : '未知错误',
      };
    }
  }

  /**
   * 将Markdown转换为Word并保存
   * @param markdown Markdown文本
   * @param options 转换选项
   * @returns 转换结果
   */
  public async convertMarkdown(
    markdown: string,
    options: ConversionOptions = {}
  ): Promise<ConversionResult> {
    return this.convert(markdown, options);
  }

  /**
   * 解析Markdown为Tokens（调试用）
   * @param markdown Markdown文本
   * @returns Token数组
   */
  public parseMarkdown(markdown: string): Token[] {
    return this.parser.parse(markdown);
  }

  /**
   * 生成DOCX文档数据
   * @param tokens 解析后的Token数组
   * @param options 转换选项
   * @returns DOCX数据（Uint8Array）
   */
  private async generateDocx(
    tokens: Token[],
    options: ConversionOptions
  ): Promise<Uint8Array> {
    // 更新文档生成时的选项
    if (options.documentTitle) {
      // 标题会被包含在核心属性中
    }

    // 生成document.xml内容
    const documentXml = SimpleDocxBuilder.generateDocumentFromTokens(tokens);

    // 构建完整的DOCX文件
    return SimpleDocxBuilder.buildDocx(documentXml);
  }

  /**
   * ArrayBuffer转Base64字符串
   */
  private arrayBufferToBase64(buffer: Uint8Array): string {
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    let binary = '';

    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }

    return btoa(binary);
  }

  /**
   * 设置解析器选项
   * @param options 解析器选项
   */
  public setParserOptions(options: ParserOptions): void {
    this.parserOptions = { ...this.parserOptions, ...options };
    this.parser = new MarkdownParser(this.parserOptions);
  }

  /**
   * 获取当前解析器选项
   */
  public getParserOptions(): ParserOptions {
    return { ...this.parserOptions };
  }

  /**
   * 验证Markdown文本是否有效
   * @param markdown Markdown文本
   * @returns 是否有效
   */
  public validateMarkdown(markdown: string): boolean {
    if (!markdown || typeof markdown !== 'string') {
      return false;
    }

    // 检查是否为非空字符串
    return markdown.trim().length > 0;
  }

  /**
   * 获取Markdown统计信息
   * @param markdown Markdown文本
   * @returns 统计信息
   */
  public getStatistics(markdown: string): {
    wordCount: number;
    charCount: number;
    lineCount: number;
    headingCount: number;
    linkCount: number;
    imageCount: number;
    codeBlockCount: number;
    tableCount: number;
    listCount: number;
  } {
    const tokens = this.parser.parse(markdown);

    return {
      wordCount: this.countWords(tokens),
      charCount: markdown.length,
      lineCount: markdown.split('\n').length,
      headingCount: this.countTokensByType(tokens, 'heading'),
      linkCount: this.countInlineTokens(tokens, 'link'),
      imageCount: this.countInlineTokens(tokens, 'image'),
      codeBlockCount: this.countTokensByType(tokens, 'code'),
      tableCount: this.countTokensByType(tokens, 'table'),
      listCount: this.countTokensByType(tokens, 'list'),
    };
  }

  /**
   * 统计单词数量
   */
  private countWords(tokens: Token[]): number {
    let count = 0;

    tokens.forEach((token) => {
      if (token.text) {
        // 简单的单词计数（按空格分割）
        count += token.text.split(/\s+/).filter((w) => w.length > 0).length;
      }

      if (token.tokens) {
        count += this.countWords(token.tokens);
      }

      if (token.items) {
        count += this.countWords(token.items);
      }
    });

    return count;
  }

  /**
   * 按类型统计Token数量
   */
  private countTokensByType(tokens: Token[], type: string): number {
    let count = 0;

    tokens.forEach((token) => {
      if (token.type === type) {
        count++;
      }

      if (token.tokens) {
        count += this.countTokensByType(token.tokens, type);
      }

      if (token.items) {
        count += this.countTokensByType(token.items, type);
      }
    });

    return count;
  }

  /**
   * 统计行内Token数量
   */
  private countInlineTokens(tokens: Token[], type: string): number {
    let count = 0;

    tokens.forEach((token) => {
      if (token.tokens) {
        token.tokens.forEach((inlineToken) => {
          if (inlineToken.type === type) {
            count++;
          }
        });

        count += this.countInlineTokens(token.tokens, type);
      }

      if (token.items) {
        count += this.countInlineTokens(token.items, type);
      }
    });

    return count;
  }
}

export default MarkdownToWord;
