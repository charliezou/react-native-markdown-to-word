import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import type { ConversionResult } from './types';

/**
 * 文件操作工具类
 * 负责文件的保存、读取和分享功能
 */
export class FileUtils {
  /**
   * 获取文档保存目录
   */
  static async getDocumentsDirectory(): Promise<string> {
    return FileSystem.documentDirectory || '';
  }

  /**
   * 获取临时目录
   */
  static async getTemporaryDirectory(): Promise<string> {
    return FileSystem.cacheDirectory || '';
  }

  /**
   * 获取缓存目录
   */
  static async getCacheDirectory(): Promise<string> {
    return FileSystem.cacheDirectory || '';
  }

  /**
   * 检查文件是否存在
   */
  static async fileExists(filePath: string): Promise<boolean> {
    try {
      const info = await FileSystem.getInfoAsync(filePath);
      return info.exists;
    } catch (error) {
      console.error('检查文件存在性失败:', error);
      return false;
    }
  }

  /**
   * 删除文件
   */
  static async deleteFile(filePath: string): Promise<boolean> {
    try {
      if (await this.fileExists(filePath)) {
        await FileSystem.deleteAsync(filePath);
        return true;
      }
      return false;
    } catch (error) {
      console.error('删除文件失败:', error);
      return false;
    }
  }

  /**
   * 创建目录
   */
  static async createDirectory(directory: string): Promise<boolean> {
    try {
      const info = await FileSystem.getInfoAsync(directory);
      if (!info.exists) {
        await FileSystem.makeDirectoryAsync(directory, { intermediates: true });
      }
      return true;
    } catch (error) {
      console.error('创建目录失败:', error);
      return false;
    }
  }

  /**
   * 以Base64格式读取文件
   */
  static async readFileAsBase64(filePath: string): Promise<string | null> {
    try {
      const exists = await this.fileExists(filePath);
      if (!exists) {
        console.warn('文件不存在:', filePath);
        return null;
      }

      return await FileSystem.readAsStringAsync(filePath, {
        encoding: 'base64',
      });
    } catch (error) {
      console.error('读取文件失败:', error);
      return null;
    }
  }

  /**
   * 获取文件大小（字节）
   */
  static async getFileSize(filePath: string): Promise<number> {
    try {
      const info = await FileSystem.getInfoAsync(filePath);
      return (info as FileSystem.FileInfo & { size: number }).size || 0;
    } catch (error) {
      console.error('获取文件大小失败:', error);
      return 0;
    }
  }

  /**
   * 保存Base64数据到文件
   */
  static async saveBase64ToFile(
    base64Data: string,
    fileName: string,
    directory?: string
  ): Promise<ConversionResult> {
    try {
      const targetDir = directory || (await this.getDocumentsDirectory());
      await this.createDirectory(targetDir);

      const filePath = `${targetDir}${fileName}`;

      // 如果文件已存在，先删除
      if (await this.fileExists(filePath)) {
        await this.deleteFile(filePath);
      }

      // 写入文件
      await FileSystem.writeAsStringAsync(filePath, base64Data, {
        encoding: 'base64',
      });

      // 获取文件大小
      const fileSize = await this.getFileSize(filePath);

      return {
        filePath,
        fileSize,
        success: true,
      };
    } catch (error) {
      console.error('保存文件失败:', error);
      return {
        filePath: '',
        fileSize: 0,
        success: false,
        error: error instanceof Error ? error.message : '未知错误',
      };
    }
  }

  /**
   * 分享文件
   */
  static async shareFile(
    filePath: string,
    title?: string,
    message?: string
  ): Promise<boolean> {
    try {
      const exists = await this.fileExists(filePath);
      if (!exists) {
        console.warn('分享失败：文件不存在');
        return false;
      }

      // 检查分享是否可用
      const isAvailable = await Sharing.isAvailableAsync();
      if (!isAvailable) {
        console.warn('当前平台不支持分享功能');
        return false;
      }

      await Sharing.shareAsync(filePath, {
        mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        dialogTitle: title || '分享文档',
      });
      return true;
    } catch (error) {
      // 用户取消分享不算错误
      if (error instanceof Error && error.message.includes('cancelled')) {
        return true;
      }
      console.error('分享文件失败:', error);
      return false;
    }
  }

  /**
   * 获取文件MIME类型
   */
  static getMimeType(fileName: string): string {
    const extension = fileName.split('.').pop()?.toLowerCase();

    const mimeTypes: Record<string, string> = {
      docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      doc: 'application/msword',
      pdf: 'application/pdf',
      txt: 'text/plain',
      md: 'text/markdown',
      html: 'text/html',
    };

    return mimeTypes[extension || ''] || 'application/octet-stream';
  }

  /**
   * 生成唯一文件名
   */
  static generateFileName(baseName?: string, extension: string = 'docx'): string {
    const timestamp = new Date().getTime();
    const name = baseName || 'document';
    const sanitizedName = name.replace(/[^a-zA-Z0-9\-_\u4e00-\u9fa5]/g, '_');

    return `${sanitizedName}_${timestamp}.${extension}`;
  }

  /**
   * 清空临时目录
   */
  static async clearTempDirectory(): Promise<boolean> {
    try {
      const tempDir = await this.getTemporaryDirectory();
      const dirInfo = await FileSystem.getInfoAsync(tempDir);

      if (dirInfo.exists && dirInfo.isDirectory) {
        const files = await FileSystem.readDirectoryAsync(tempDir);

        for (const fileName of files) {
          const filePath = `${tempDir}${fileName}`;
          const fileInfo = await FileSystem.getInfoAsync(filePath);
          if (fileInfo.isDirectory === false) {
            await FileSystem.deleteAsync(filePath);
          }
        }
      }

      return true;
    } catch (error) {
      console.error('清空临时目录失败:', error);
      return false;
    }
  }

  /**
   * 复制文件到下载目录（Android）或文档目录（iOS）
   */
  static async copyToDownloads(
    sourcePath: string,
    fileName?: string
  ): Promise<ConversionResult> {
    try {
      const targetName = fileName || sourcePath.split('/').pop() || 'document.docx';

      let targetDir: string;
      if (Platform.OS === 'android') {
        // 对于Android，使用文档目录替代下载目录
        targetDir = FileSystem.documentDirectory || '';
      } else {
        targetDir = await this.getDocumentsDirectory();
      }

      const targetPath = `${targetDir}${targetName}`;

      // 复制文件
      await FileSystem.copyAsync({
        from: sourcePath,
        to: targetPath,
      });

      const fileSize = await this.getFileSize(targetPath);

      return {
        filePath: targetPath,
        fileSize,
        success: true,
      };
    } catch (error) {
      console.error('复制文件失败:', error);
      return {
        filePath: '',
        fileSize: 0,
        success: false,
        error: error instanceof Error ? error.message : '未知错误',
      };
    }
  }
}

export default FileUtils;
