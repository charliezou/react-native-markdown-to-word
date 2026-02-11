import type {
  Token,
  ConversionOptions,
  DocumentStyles,
  TextStyle,
  TableRow,
  TableCell,
} from './types';

/**
 * 默认文档样式
 */
const DEFAULT_STYLES: Required<DocumentStyles> = {
  margins: {
    top: 1440,  // 1 inch = 1440 twips
    right: 1440,
    bottom: 1440,
    left: 1440,
  },
  defaultFontSize: 24,  // 12pt = 24 half-points
  headings: {
    h1: {
      fontSize: 48,  // 24pt
      bold: true,
      color: '000000',
      alignment: 'left',
    },
    h2: {
      fontSize: 40,  // 20pt
      bold: true,
      color: '000000',
      alignment: 'left',
    },
    h3: {
      fontSize: 32,  // 16pt
      bold: true,
      color: '000000',
      alignment: 'left',
    },
    h4: {
      fontSize: 28,  // 14pt
      bold: true,
      color: '000000',
      alignment: 'left',
    },
    h5: {
      fontSize: 26,  // 13pt
      bold: true,
      color: '000000',
      alignment: 'left',
    },
    h6: {
      fontSize: 24,  // 12pt
      bold: true,
      color: '000000',
      alignment: 'left',
    },
  },
  paragraph: {
    fontSize: 24,
    alignment: 'left',
    lineSpacing: 360,  // 1.5 line spacing
  },
  codeBlock: {
    fontSize: 20,  // 10pt
    fontFamily: 'Consolas',
    backgroundColor: 'F5F5F5',
    borderColor: 'E0E0E0',
    borderWidth: 1,
  },
  blockquote: {
    fontSize: 24,
    fontFamily: 'Arial',
    borderColor: 'CCCCCC',
    borderWidth: 4,
    backgroundColor: 'F9F9F9',
  },
  list: {
    bulletStyle: 'disc',
    indentSize: 720,  // 0.5 inch
  },
  link: {
    fontSize: 24,
    color: '0066CC',
    underline: true,
  },
  table: {
    headerBackgroundColor: '4472C4',
    cellPadding: 100,
    borderColor: '000000',
    borderWidth: 1,
  },
};

/**
 * DOCX文档生成器类
 * 负责将解析后的Token数组转换为Word文档的XML格式
 */
export class DocxGenerator {
  private styles: Required<DocumentStyles>;
  private options: ConversionOptions;
  private documentBuffer: string[] = [];

  constructor(options: ConversionOptions = {}) {
    this.options = options;
    this.styles = this.mergeStyles(options.styles || {});
  }

  /**
   * 合并用户自定义样式与默认样式
   */
  private mergeStyles(userStyles: DocumentStyles): Required<DocumentStyles> {
    return {
      margins: { ...DEFAULT_STYLES.margins, ...userStyles.margins },
      defaultFontSize: userStyles.defaultFontSize || DEFAULT_STYLES.defaultFontSize,
      headings: {
        h1: { ...DEFAULT_STYLES.headings.h1, ...userStyles.headings?.h1 },
        h2: { ...DEFAULT_STYLES.headings.h2, ...userStyles.headings?.h2 },
        h3: { ...DEFAULT_STYLES.headings.h3, ...userStyles.headings?.h3 },
        h4: { ...DEFAULT_STYLES.headings.h4, ...userStyles.headings?.h4 },
        h5: { ...DEFAULT_STYLES.headings.h5, ...userStyles.headings?.h5 },
        h6: { ...DEFAULT_STYLES.headings.h6, ...userStyles.headings?.h6 },
      },
      paragraph: { ...DEFAULT_STYLES.paragraph, ...userStyles.paragraph },
      codeBlock: { ...DEFAULT_STYLES.codeBlock, ...userStyles.codeBlock },
      blockquote: { ...DEFAULT_STYLES.blockquote, ...userStyles.blockquote },
      list: { ...DEFAULT_STYLES.list, ...userStyles.list },
      link: { ...DEFAULT_STYLES.link, ...userStyles.link },
      table: { ...DEFAULT_STYLES.table, ...userStyles.table },
    };
  }

  /**
   * 将Token数组转换为Word文档XML
   */
  public generate(tokens: Token[]): string {
    this.documentBuffer = [];

    // 生成文档XML
    this.documentBuffer.push(this.generateDocumentHeader());
    this.documentBuffer.push(this.generateBodyStart());

    // 处理每个Token
    tokens.forEach((token) => {
      this.processToken(token);
    });

    this.documentBuffer.push(this.generateBodyEnd());
    this.documentBuffer.push(this.generateDocumentFooter());

    return this.documentBuffer.join('\n');
  }

  /**
   * 处理单个Token
   */
  private processToken(token: Token): void {
    switch (token.type) {
      case 'heading':
        this.generateHeading(token);
        break;
      case 'paragraph':
        this.generateParagraph(token);
        break;
      case 'code':
        this.generateCodeBlock(token);
        break;
      case 'blockquote':
        this.generateBlockquote(token);
        break;
      case 'list':
        this.generateList(token);
        break;
      case 'hr':
        this.generateHorizontalRule();
        break;
      case 'space':
        this.generateEmptyParagraph();
        break;
      case 'table':
        this.generateTable(token);
        break;
    }
  }

  /**
   * 生成文档头
   */
  private generateDocumentHeader(): string {
    const title = this.options.documentTitle || 'Markdown Document';
    const author = this.options.documentAuthor || '';

    return `
      width: 12240,
      height: 15840,
    },
    sections: [{
      properties: {
        page: {
          margin: {
            top: ${this.styles.margins.top},
            right: ${this.styles.margins.right},
            bottom: ${this.styles.margins.bottom},
            left: ${this.styles.margins.left},
          },
        },
      },`;
  }

  /**
   * 生成文档正文开始标记
   */
  private generateBodyStart(): string {
    return 'children: [';
  }

  /**
   * 生成文档正文结束标记
   */
  private generateBodyEnd(): string {
    return '],}]},';
  }

  /**
   * 生成文档尾
   */
  private generateDocumentFooter(): string {
    return '';
  }

  /**
   * 生成标题
   */
  private generateHeading(token: Token): void {
    const level = token.depth || 1;
    const text = this.escapeXml(token.text || '');
    const style = this.styles.headings[`h${level}` as keyof typeof this.styles.headings];

    const safeStyle = style || {
      fontSize: 24,
      bold: true,
      color: '000000',
      alignment: 'left',
    };

    const xml = `
      new Paragraph({
        text: '${text}',
        heading: HeadingLevel.HEADING_${level},
        spacing: {
          after: 240,
        },
        bold: ${safeStyle.bold},
        font: '${safeStyle.fontFamily || 'Arial'}',
        size: ${safeStyle.fontSize},
        color: '${safeStyle.color}',
        alignment: AlignmentType.${safeStyle.alignment?.toUpperCase() || 'LEFT'},
      }),`;

    this.documentBuffer.push(xml);
  }

  /**
   * 生成段落
   */
  private generateParagraph(token: Token): void {
    const text = this.escapeXml(token.text || '');

    const xml = `
      new Paragraph({
        children: [
          new TextRun({
            text: '${text}',
            font: 'Arial',
            size: ${this.styles.paragraph.fontSize},
          }),
        ],
        spacing: {
          line: ${this.styles.paragraph.lineSpacing},
          after: 200,
        },
        alignment: AlignmentType.${this.styles.paragraph.alignment?.toUpperCase()},
      }),`;

    this.documentBuffer.push(xml);
  }

  /**
   * 生成代码块
   */
  private generateCodeBlock(token: Token): void {
    const code = this.escapeXml(token.text || '');
    const language = token.lang || '';

    const xml = `
      new Paragraph({
        children: [
          new TextRun({
            text: '${code}',
            font: '${this.styles.codeBlock.fontFamily || 'Consolas'}',
            size: ${this.styles.codeBlock.fontSize},
          }),
        ],
        shading: {
          type: ShadingType.CLEAR,
          color: 'auto',
          fill: '${this.styles.codeBlock.backgroundColor}',
        },
        border: {
          top: {
            color: '${this.styles.codeBlock.borderColor}',
            space: 1,
            value: ${this.styles.codeBlock.borderWidth},
            size: 6,
            style: BorderStyle.SINGLE,
          },
          bottom: {
            color: '${this.styles.codeBlock.borderColor}',
            space: 1,
            value: ${this.styles.codeBlock.borderWidth},
            size: 6,
            style: BorderStyle.SINGLE,
          },
          left: {
            color: '${this.styles.codeBlock.borderColor}',
            space: 1,
            value: ${this.styles.codeBlock.borderWidth},
            size: 6,
            style: BorderStyle.SINGLE,
          },
          right: {
            color: '${this.styles.codeBlock.borderColor}',
            space: 1,
            value: ${this.styles.codeBlock.borderWidth},
            size: 6,
            style: BorderStyle.SINGLE,
          },
        },
        spacing: {
          before: 200,
          after: 200,
        },
      }),`;

    this.documentBuffer.push(xml);
  }

  /**
   * 生成引用块
   */
  private generateBlockquote(token: Token): void {
    // 递归处理引用块内的内容
    if (token.tokens) {
      token.tokens.forEach((childToken) => {
        const text = this.escapeXml(childToken.text || '');

        const xml = `
      new Paragraph({
        children: [
          new TextRun({
            text: '${text}',
            italics: true,
          }),
        ],
        indent: {
          left: 720,
        },
        shading: {
          type: ShadingType.CLEAR,
          color: 'auto',
          fill: '${this.styles.blockquote.backgroundColor}',
        },
        border: {
          left: {
            color: '${this.styles.blockquote.borderColor}',
            space: 4,
            value: ${this.styles.blockquote.borderWidth},
            size: 24,
            style: BorderStyle.SINGLE,
          },
        },
        spacing: {
          before: 120,
          after: 120,
        },
      }),`;

        this.documentBuffer.push(xml);
      });
    }
  }

  /**
   * 生成列表
   */
  private generateList(token: Token): void {
    if (!token.items || token.items.length === 0) {
      return;
    }

    token.items.forEach((item, index) => {
      const text = this.escapeXml(item.text || '');
      const indent = this.styles.list.indentSize;
      const bulletText = token.ordered ? `${index + 1}.` : '•';

      const xml = `
      new Paragraph({
        children: [
          new TextRun({
            text: '${bulletText} ${text}',
          }),
        ],
        indent: {
          left: ${indent},
        },
        spacing: {
          after: 120,
        },
      }),`;

      this.documentBuffer.push(xml);
    });
  }

  /**
   * 生成分割线
   */
  private generateHorizontalRule(): void {
    const xml = `
      new Paragraph({
        border: {
          bottom: {
            color: 'auto',
            space: 1,
            value: 6,
            size: 6,
            style: BorderStyle.SINGLE,
          },
        },
        spacing: {
          before: 240,
          after: 240,
        },
      }),`;

    this.documentBuffer.push(xml);
  }

  /**
   * 生成空段落
   */
  private generateEmptyParagraph(): void {
    const xml = `
      new Paragraph({
        text: '',
      }),`;

    this.documentBuffer.push(xml);
  }

  /**
   * 生成表格
   */
  private generateTable(token: Token): void {
    if (!token.header || !token.rows) {
      return;
    }

    const headerRows = this.generateTableRow(token.header.map(text => ({ text, alignment: 'center' })), true);
    const dataRows = token.rows.map(row =>
      this.generateTableRow(row.map(text => ({ text, alignment: 'left' })), false)
    ).join('\n');

    const xml = `
      new Table({
        rows: [
          ${headerRows}
          ${dataRows}
        ],
        width: {
          size: 100,
          type: WidthType.PERCENTAGE,
        },
      }),`;

    this.documentBuffer.push(xml);
  }

  /**
   * 生成表格行
   */
  private generateTableRow(cells: TableCell[], isHeader: boolean): string {
    const cellXml = cells.map(cell => {
      const text = this.escapeXml(cell.text);
      const backgroundColor = isHeader ? this.styles.table.headerBackgroundColor : 'FFFFFF';

      return `
            new TableCell({
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: '${text}',
                      bold: ${isHeader},
                    }),
                  ],
                  alignment: AlignmentType.${cell.alignment?.toUpperCase() || 'LEFT'},
                }),
              ],
              shading: {
                fill: '${backgroundColor}',
                type: ShadingType.CLEAR,
                color: 'auto',
              },
              verticalAlign: VerticalAlign.CENTER,
            })`;
    }).join(',');

    return `
          new TableRow({
            children: [${cellXml}
            ],
          }),`;
  }

  /**
   * 转义XML特殊字符
   */
  private escapeXml(text: string): string {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;')
      .replace(/\\/g, '\\\\')
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '\\r')
      .replace(/\t/g, '\\t');
  }
}

export default DocxGenerator;
