import type { Token, DocumentStyles } from './types';

/**
 * 简化的DOCX构建器
 * 手动构建Word文档的ZIP包和XML结构
 */
export class SimpleDocxBuilder {
  /**
   * 构建完整的DOCX文档
   */
  public static async buildDocx(
    documentXml: string,
    stylesXml?: string
  ): Promise<Uint8Array> {
    // DOCX文件实际上是ZIP格式，包含多个XML文件
    // 这里我们构建最小的有效DOCX结构

    const contentTypes = this.generateContentTypesXml();
    const rels = this.generateRelsXml();
    const document = documentXml || this.generateEmptyDocument();
    const styles = stylesXml || this.generateDefaultStyles();
    const appProps = this.generateAppProperties();
    const coreProps = this.generateCoreProperties();

    // 构建ZIP包的文件列表
    const files: Record<string, string> = {
      '[Content_Types].xml': contentTypes,
      '_rels/.rels': rels,
      'word/document.xml': document,
      'word/_rels/document.xml.rels': this.generateDocumentRels(),
      'word/styles.xml': styles,
      'docProps/app.xml': appProps,
      'docProps/core.xml': coreProps,
    };

    // 创建ZIP数据
    return this.createZip(files);
  }

  /**
   * 生成Content_Types.xml
   */
  private static generateContentTypesXml(): string {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
  <Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>
  <Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>
</Types>`;
  }

  /**
   * 生成_rels/.rels
   */
  private static generateRelsXml(): string {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
  <Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>
  <Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>
</Relationships>`;
  }

  /**
   * 生成document.xml.rels
   */
  private static generateDocumentRels(): string {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;
  }

  /**
   * 生成styles.xml
   */
  private static generateDefaultStyles(): string {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
          xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Arial" w:eastAsia="SimSun" w:hAnsi="Arial" w:cs="Arial"/>
        <w:sz w:val="24"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr>
        <w:spacing w:after="200" w:line="360" w:lineRule="auto"/>
      </w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
  
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:pPr>
      <w:spacing w:after="200" w:line="360" w:lineRule="auto"/>
    </w:pPr>
    <w:rPr>
      <w:rFonts w:ascii="Arial" w:eastAsia="SimSun" w:hAnsi="Arial"/>
      <w:sz w:val="24"/>
    </w:rPr>
  </w:style>
  
  <w:style w:type="paragraph" w:styleId="Heading1">
    <w:name w:val="heading 1"/>
    <w:basedOn w:val="Normal"/>
    <w:pPr>
      <w:keepNext/>
      <w:keepLines/>
      <w:outlineLvl w:val="0"/>
    </w:pPr>
    <w:rPr>
      <w:b/>
      <w:sz w:val="48"/>
      <w:szCs w:val="48"/>
    </w:rPr>
  </w:style>
  
  <w:style w:type="paragraph" w:styleId="Heading2">
    <w:name w:val="heading 2"/>
    <w:basedOn w:val="Normal"/>
    <w:pPr>
      <w:keepNext/>
      <w:keepLines/>
      <w:outlineLvl w:val="1"/>
    </w:pPr>
    <w:rPr>
      <w:b/>
      <w:sz w:val="40"/>
      <w:szCs w:val="40"/>
    </w:rPr>
  </w:style>
  
  <w:style w:type="paragraph" w:styleId="Heading3">
    <w:name w:val="heading 3"/>
    <w:basedOn w:val="Normal"/>
    <w:pPr>
      <w:keepNext/>
      <w:keepLines/>
      <w:outlineLvl w:val="2"/>
    </w:pPr>
    <w:rPr>
      <w:b/>
      <w:sz w:val="32"/>
      <w:szCs w:val="32"/>
    </w:rPr>
  </w:style>
  
  <w:style w:type="paragraph" w:styleId="CodeBlock">
    <w:basedOn w:val="Normal"/>
    <w:pPr>
      <w:shd w:fill="F5F5F5" w:val="clear"/>
    </w:pPr>
    <w:rPr>
      <w:rFonts w:ascii="Consolas" w:hAnsi="Consolas"/>
      <w:sz w:val="20"/>
    </w:rPr>
  </w:style>
  
  <w:style w:type="paragraph" w:styleId="Quote">
    <w:basedOn w:val="Normal"/>
    <w:pPr>
      <w:ind w:left="720"/>
      <w:shd w:fill="F9F9F9" w:val="clear"/>
    </w:pPr>
    <w:rPr>
      <w:i/>
    </w:rPr>
  </w:style>
</w:styles>`;
  }

  /**
   * 生成空白文档
   */
  private static generateEmptyDocument(): string {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
            xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:body>
    <w:p>
      <w:pPr>
        <w:pStyle w:val="Normal"/>
      </w:pPr>
      <w:r>
        <w:t></w:t>
      </w:r>
    </w:p>
    <w:sectPr>
      <w:pgSz w:w="12240" w:h="15840"/>
      <w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;
  }

  /**
   * 从Tokens生成document.xml
   */
  public static generateDocumentFromTokens(tokens: Token[]): string {
    const paragraphs = tokens.map(token => this.tokenToParagraph(token)).join('');

    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
            xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <w:body>
${paragraphs}
    <w:sectPr>
      <w:pgSz w:w="12240" w:h="15840"/>
      <w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="720" w:footer="720" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;
  }

  /**
   * 将Token转换为段落XML
   */
  private static tokenToParagraph(token: Token): string {
    switch (token.type) {
      case 'heading':
        return this.generateHeadingXml(token);
      case 'paragraph':
        return this.generateParagraphXml(token);
      case 'code':
        return this.generateCodeBlockXml(token);
      case 'blockquote':
        return this.generateBlockquoteXml(token);
      case 'list':
        return this.generateListXml(token);
      case 'hr':
        return this.generateHorizontalRuleXml();
      case 'space':
        return this.generateEmptyParagraphXml();
      case 'table':
        return this.generateTableXml(token);
      default:
        return this.generateEmptyParagraphXml();
    }
  }

  /**
   * 生成标题XML
   */
  private static generateHeadingXml(token: Token): string {
    const depth = token.depth || 1;
    const styleId = depth <= 3 ? `Heading${depth}` : 'Heading3';
    const text = this.escapeXml(token.text || '');

    return `
    <w:p>
      <w:pPr>
        <w:pStyle w:val="${styleId}"/>
      </w:pPr>
      <w:r>
        <w:t>${text}</w:t>
      </w:r>
    </w:p>`;
  }

  /**
   * 生成段落XML
   */
  private static generateParagraphXml(token: Token): string {
    const text = this.escapeXml(token.text || '');

    return `
    <w:p>
      <w:pPr>
        <w:pStyle w:val="Normal"/>
      </w:pPr>
      <w:r>
        <w:t>${text}</w:t>
      </w:r>
    </w:p>`;
  }

  /**
   * 生成代码块XML
   */
  private static generateCodeBlockXml(token: Token): string {
    const code = this.escapeXml(token.text || '');
    const lines = code.split('\n');

    const lineParagraphs = lines.map(line => `
    <w:p>
      <w:pPr>
        <w:pStyle w:val="CodeBlock"/>
      </w:pPr>
      <w:r>
        <w:t xml:space="preserve">${line}</w:t>
      </w:r>
    </w:p>`).join('');

    return lineParagraphs;
  }

  /**
   * 生成引用块XML
   */
  private static generateBlockquoteXml(token: Token): string {
    if (!token.tokens || token.tokens.length === 0) {
      return this.generateEmptyParagraphXml();
    }

    return token.tokens.map(childToken => `
    <w:p>
      <w:pPr>
        <w:pStyle w:val="Quote"/>
      </w:pPr>
      <w:r>
        <w:t>${this.escapeXml(childToken.text || '')}</w:t>
      </w:r>
    </w:p>`).join('');
  }

  /**
   * 生成列表XML
   */
  private static generateListXml(token: Token): string {
    if (!token.items || token.items.length === 0) {
      return this.generateEmptyParagraphXml();
    }

    return token.items.map(item => `
    <w:p>
      <w:pPr>
        <w:pStyle w:val="Normal"/>
        <w:numPr>
          <w:ilvl w:val="0"/>
          <w:numId w:val="${token.ordered ? '1' : '2'}"/>
        </w:numPr>
      </w:pPr>
      <w:r>
        <w:t>${this.escapeXml(item.text || '')}</w:t>
      </w:r>
    </w:p>`).join('');
  }

  /**
   * 生成分割线XML
   */
  private static generateHorizontalRuleXml(): string {
    return `
    <w:p>
      <w:pPr>
        <w:pBdr>
          <w:bottom w:val="single" w:sz="6" w:space="1" w:color="auto"/>
        </w:pBdr>
      </w:pPr>
      <w:r>
        <w:t></w:t>
      </w:r>
    </w:p>`;
  }

  /**
   * 生成空段落XML
   */
  private static generateEmptyParagraphXml(): string {
    return `
    <w:p>
      <w:r>
        <w:t></w:t>
      </w:r>
    </w:p>`;
  }

  /**
   * 生成表格XML
   */
  private static generateTableXml(token: Token): string {
    if (!token.header || !token.rows) {
      return this.generateEmptyParagraphXml();
    }

    const headerRow = this.generateTableRowXml(token.header, true);
    const dataRows = token.rows.map(row => this.generateTableRowXml(row, false)).join('');

    return `
    <w:tbl>
      <w:tblPr>
        <w:tblW w:w="5000" w:type="pct"/>
        <w:tblBorders>
          <w:top w:val="single" w:sz="4" w:space="0" w:color="000000"/>
          <w:left w:val="single" w:sz="4" w:space="0" w:color="000000"/>
          <w:bottom w:val="single" w:sz="4" w:space="0" w:color="000000"/>
          <w:right w:val="single" w:sz="4" w:space="0" w:color="000000"/>
          <w:insideH w:val="single" w:sz="4" w:space="0" w:color="000000"/>
          <w:insideV w:val="single" w:sz="4" w:space="0" w:color="000000"/>
        </w:tblBorders>
      </w:tblPr>
      <w:tblGrid>
        ${token.header.map(() => '<w:gridCol w:w="2000"/>').join('')}
      </w:tblGrid>
${headerRow}
${dataRows}
    </w:tbl>`;
  }

  /**
   * 生成表格行XML
   */
  private static generateTableRowXml(cells: string[], isHeader: boolean): string {
    const cellXml = cells.map(cell => `
        <w:tc>
          <w:tcPr>
            ${isHeader ? '<w:shd w:fill="4472C4" w:val="clear"/>' : ''}
            <w:tcMar>
              <w:top w:w="100" w:type="dxa"/>
              <w:left w:w="100" w:type="dxa"/>
              <w:bottom w:w="100" w:type="dxa"/>
              <w:right w:w="100" w:type="dxa"/>
            </w:tcMar>
          </w:tcPr>
          <w:p>
            <w:pPr>
              <w:jc w:val="${isHeader ? 'center' : 'left'}"/>
            </w:pPr>
            <w:r>
              ${isHeader ? '<w:rPr><w:b/><w:color w:val="FFFFFF"/></w:rPr>' : ''}
              <w:t>${this.escapeXml(cell)}</w:t>
            </w:r>
          </w:p>
        </w:tc>`).join('');

    return `      <w:tr>${cellXml}
      </w:tr>`;
  }

  /**
   * 生成应用属性
   */
  private static generateAppProperties(): string {
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties">
  <Application>React Native Markdown to Word</Application>
  <DocSecurity>0</DocSecurity>
  <ScaleCrop>false</ScaleCrop>
  <Company></Company>
  <LinksUpToDate>false</LinksUpToDate>
  <SharedDoc>false</SharedDoc>
  <HyperlinksChanged>false</HyperlinksChanged>
  <AppVersion>1.0</AppVersion>
</Properties>`;
  }

  /**
   * 生成核心属性
   */
  private static generateCoreProperties(): string {
    const date = new Date().toISOString();

    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties"
                   xmlns:dc="http://purl.org/dc/elements/1.1/"
                   xmlns:dcterms="http://purl.org/dc/terms/"
                   xmlns:dcmitype="http://purl.org/dc/dcmitype/"
                   xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <dc:title>Markdown Document</dc:title>
  <dc:creator>React Native Markdown to Word</dc:creator>
  <cp:lastModifiedBy>React Native Markdown to Word</cp:lastModifiedBy>
  <cp:revision>1</cp:revision>
  <dcterms:created xsi:type="dcterms:W3CDTF">${date}</dcterms:created>
  <dcterms:modified xsi:type="dcterms:W3CDTF">${date}</dcterms:modified>
</cp:coreProperties>`;
  }

  /**
   * XML转义
   */
  private static escapeXml(text: string): string {
    if (!text) return '';

    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  /**
   * 创建简单的ZIP包
   * 返回Uint8Array格式的ZIP数据
   */
  private static createZip(files: Record<string, string>): Uint8Array {
    // 这是一个简化的ZIP实现
    // 实际使用时，建议引入专业的ZIP库如JSZip

    const encoder = new TextEncoder();
    const parts: Uint8Array[] = [];

    // ZIP文件头签名
    const signature = new Uint8Array([0x50, 0x4B, 0x03, 0x04]);

    const filenames = Object.keys(files);
    const centralDirectory: Uint8Array[] = [];
    let offset = 0;

    filenames.forEach((filename, index) => {
      const content = files[filename];
      const contentBytes = encoder.encode(content);

      // 压缩后的内容（这里使用STORED - 无压缩）
      const compressed = contentBytes;
      const crc = this.calculateCRC32(contentBytes);

      // 本地文件头
      const localHeader = new Uint8Array(30);
      const dv = new DataView(localHeader.buffer);

      // 签名
      localHeader.set(signature, 0);
      // 版本
      dv.setUint16(4, 20, true);
      // 标志
      dv.setUint16(6, 0, true);
      // 压缩方法 (0 = STORED)
      dv.setUint16(8, 0, true);
      // 修改时间
      dv.setUint16(10, 0, true);
      // 修改日期
      dv.setUint16(12, 0, true);
      // CRC32
      dv.setUint32(14, crc, true);
      // 压缩后大小
      dv.setUint32(18, compressed.length, true);
      // 原始大小
      dv.setUint32(22, contentBytes.length, true);
      // 文件名长度
      dv.setUint16(26, filename.length, true);
      // 额外字段长度
      dv.setUint16(28, 0, true);

      // 文件名
      const filenameBytes = encoder.encode(filename);

      parts.push(localHeader);
      parts.push(filenameBytes);
      parts.push(compressed);

      // 中央目录条目
      const cdEntry = new Uint8Array(46 + filename.length);
      const cdv = new DataView(cdEntry.buffer);

      // 签名
      cdEntry.set([0x50, 0x4B, 0x01, 0x02], 0);
      // 创建版本
      cdv.setUint16(4, 20, true);
      // 所需版本
      cdv.setUint16(6, 20, true);
      // 标志
      cdv.setUint16(8, 0, true);
      // 压缩方法
      cdv.setUint16(10, 0, true);
      // 修改时间
      cdv.setUint16(12, 0, true);
      // 修改日期
      cdv.setUint16(14, 0, true);
      // CRC32
      cdv.setUint32(16, crc, true);
      // 压缩后大小
      cdv.setUint32(20, compressed.length, true);
      // 原始大小
      cdv.setUint32(24, contentBytes.length, true);
      // 文件名长度
      cdv.setUint16(28, filename.length, true);
      // 额外字段长度
      cdv.setUint16(30, 0, true);
      // 注释长度
      cdv.setUint16(32, 0, true);
      // 磁盘号
      cdv.setUint16(34, 0, true);
      // 内部属性
      cdv.setUint16(36, 0, true);
      // 外部属性
      cdv.setUint32(38, 0, true);
      // 本地头偏移
      cdv.setUint32(42, offset, true);
      // 文件名
      cdEntry.set(filenameBytes, 46);

      centralDirectory.push(cdEntry);

      offset += localHeader.length + filenameBytes.length + compressed.length;
    });

    // 添加中央目录
    const cdStart = offset;
    let cdSize = 0;

    centralDirectory.forEach((entry) => {
      parts.push(entry);
      cdSize += entry.length;
    });

    // 中央目录结束记录
    const eocd = new Uint8Array(22);
    const eocdDv = new DataView(eocd.buffer);

    // 签名
    eocd.set([0x50, 0x4B, 0x05, 0x06], 0);
    // 磁盘号
    eocdDv.setUint16(4, 0, true);
    // 中央目录磁盘号
    eocdDv.setUint16(6, 0, true);
    // 磁盘条目数
    eocdDv.setUint16(8, filenames.length, true);
    // 总条目数
    eocdDv.setUint16(10, filenames.length, true);
    // 中央目录大小
    eocdDv.setUint32(12, cdSize, true);
    // 中央目录偏移
    eocdDv.setUint32(16, cdStart, true);
    // 注释长度
    eocdDv.setUint16(20, 0, true);

    parts.push(eocd);

    // 合并所有部分
    const totalLength = parts.reduce((sum, part) => sum + part.length, 0);
    const result = new Uint8Array(totalLength);

    let position = 0;
    parts.forEach((part) => {
      result.set(part, position);
      position += part.length;
    });

    return result;
  }

  /**
   * 计算CRC32校验和
   */
  private static calculateCRC32(data: Uint8Array): number {
    const table: number[] = [];
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let j = 0; j < 8; j++) {
        c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
      }
      table[i] = c;
    }

    let crc = 0xFFFFFFFF;
    for (let i = 0; i < data.length; i++) {
      crc = table[(crc ^ data[i]) & 0xFF] ^ (crc >>> 8);
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }
}

export default SimpleDocxBuilder;
