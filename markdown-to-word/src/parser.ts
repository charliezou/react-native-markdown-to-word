import { marked } from 'marked';
import type {
  Token,
  MarkdownBlockType,
  ParserOptions,
  TableRow,
  TableCell,
} from './types';

/**
 * Markdown解析器类
 * 负责将Markdown文本解析为结构化的Token
 */
export class MarkdownParser {
  private options: ParserOptions;

  constructor(options: ParserOptions = {}) {
    this.options = {
      gfm: true,
      breaks: false,
      tables: true,
      sanitize: true,
      ...options,
    };

    // 配置marked解析器
    this.configureMarked();
  }

  /**
   * 配置marked解析器
   */
  private configureMarked(): void {
    marked.setOptions({
      gfm: this.options.gfm,
      breaks: this.options.breaks,
      // 扩展支持表格
      extensions: [
        {
          name: 'table',
          level: 'block',
          start(src: string) {
            return src.match(/\|/)?.index;
          },
          tokenizer(src: string): any {
            const tableRegex = /^\|(.+)\|\n\|([\s\-:]+)\|\n(\|.+\|\n?)*/;
            const match = tableRegex.exec(src);
            if (match) {
              return {
                type: 'table',
                raw: match[0],
                header: match[1].split('|').map((s) => s.trim()),
                align: match[2].split('|').map((s) => {
                  if (s.match(/^\s*:-+:\s*$/)) return 'center';
                  if (s.match(/^\s*-+:\s*$/)) return 'right';
                  return 'left';
                }),
                rows: match[0]
                  .split('\n')
                  .slice(2)
                  .map((row) =>
                    row
                      .replace(/^\|/, '')
                      .replace(/\|$/, '')
                      .split('|')
                      .map((cell) => cell.trim())
                  )
                  .filter((row) => row.length > 0 && row[0] !== ''),
              };
            }
            return undefined;
          },
          renderer(token: any) {
            return token;
          },
        },
      ],
    });
  }

  /**
   * 解析Markdown文本
   * @param markdown Markdown文本内容
   * @returns 解析后的Token数组
   */
  public parse(markdown: string): Token[] {
    if (!markdown || markdown.trim().length === 0) {
      return [];
    }

    const lexer = new marked.Lexer();
    const tokens = lexer.lex(markdown);

    return this.processTokens(tokens);
  }

  /**
   * 处理Token数组
   * @param tokens marked生成的原始Tokens
   * @returns 处理后的Token数组
   */
  private processTokens(tokens: any[]): Token[] {
    return tokens.map((token) => this.processToken(token));
  }

  /**
   * 处理单个Token
   * @param token 原始Token
   * @returns 处理后的Token
   */
  private processToken(token: any): Token {
    const processedToken: Token = {
      type: token.type as MarkdownBlockType,
      raw: token.raw || '',
    };

    switch (token.type) {
      case 'heading':
        processedToken.depth = token.depth;
        processedToken.text = this.extractTextFromInline(token.tokens || []);
        processedToken.tokens = token.tokens;
        break;

      case 'paragraph':
        processedToken.text = this.extractTextFromInline(token.tokens || []);
        processedToken.tokens = token.tokens;
        break;

      case 'code':
        processedToken.text = token.text;
        processedToken.lang = token.lang || '';
        break;

      case 'blockquote':
        processedToken.tokens = this.processTokens(token.tokens || []);
        break;

      case 'list':
        processedToken.ordered = token.ordered || false;
        processedToken.items = (token.items || []).map((item: any) =>
          this.processListItem(item)
        );
        break;

      case 'hr':
        // 分割线没有特殊处理
        break;

      case 'space':
        // 空白行
        break;

      case 'table':
        processedToken.header = token.header || [];
        processedToken.rows = token.rows || [];
        break;

      default:
        // 处理其他未知类型
        if (token.tokens) {
          processedToken.tokens = this.processTokens(token.tokens);
        }
        if (token.text) {
          processedToken.text = token.text;
        }
    }

    return processedToken;
  }

  /**
   * 处理列表项
   * @param item 列表项Token
   * @returns 处理后的Token
   */
  private processListItem(item: any): Token {
    const processedItem: Token = {
      type: 'list_item',
      raw: item.raw || '',
      text: this.extractTextFromInline(item.tokens || []),
    };

    // 处理嵌套列表
    if (item.tokens) {
      processedItem.tokens = this.processTokens(item.tokens);
    }

    return processedItem;
  }

  /**
   * 从行内Token中提取文本
   * @param tokens 行内Token数组
   * @returns 提取的文本
   */
  private extractTextFromInline(tokens: any[]): string {
    if (!tokens || tokens.length === 0) {
      return '';
    }

    return tokens
      .map((token) => {
        switch (token.type) {
          case 'text':
            return token.text || '';
          case 'strong':
          case 'em':
          case 'codespan':
          case 'del':
            return token.text || '';
          case 'link':
            return `${token.text || token.href || ''}`;
          case 'image':
            return '';
          default:
            if (token.tokens) {
              return this.extractTextFromInline(token.tokens);
            }
            return token.text || '';
        }
      })
      .join('');
  }

  /**
   * 解析表格为结构化数据
   * @param token 表格类型的Token
   * @returns 表格行数组
   */
  public parseTable(token: Token): TableRow[] {
    const rows: TableRow[] = [];

    // 处理表头
    if (token.header && token.header.length > 0) {
      rows.push({
        cells: token.header.map((text): TableCell => ({
          text: text || '',
          alignment: 'center',
        })),
        isHeader: true,
      });
    }

    // 处理数据行
    if (token.rows) {
      token.rows.forEach((rowData) => {
        rows.push({
          cells: rowData.map((text): TableCell => ({
            text: text || '',
            alignment: 'left',
          })),
          isHeader: false,
        });
      });
    }

    return rows;
  }

  /**
   * 获取行内元素的样式信息
   * @param tokens 行内Token数组
   * @returns 带有样式的文本片段数组
   */
  public extractInlineTokens(tokens: any[]): Array<{
    type: string;
    text: string;
    href?: string;
    title?: string;
  }> {
    if (!tokens || tokens.length === 0) {
      return [];
    }

    const result: Array<{
      type: string;
      text: string;
      href?: string;
      title?: string;
    }> = [];

    tokens.forEach((token) => {
      switch (token.type) {
        case 'text':
          result.push({ type: 'text', text: token.text });
          break;
        case 'strong':
          result.push({ type: 'strong', text: token.text });
          break;
        case 'em':
          result.push({ type: 'em', text: token.text });
          break;
        case 'codespan':
          result.push({ type: 'codespan', text: token.text });
          break;
          result.push({ type: 'image', text: token.text || token.href });
          break;
        case 'link':
          result.push({
            type: 'link',
            text: token.text || token.href,
            href: token.href,
            title: token.title,
          });
          break;
        case 'del':
          result.push({ type: 'del', text: token.text });
          break;
        default:
          if (token.tokens) {
            result.push(...this.extractInlineTokens(token.tokens));
          }
      }
    });

    return result;
  }
}

export default MarkdownParser;
