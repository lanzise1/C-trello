// src/utils/images.ts

/**
 * 动态导入所有 assets/images 下的图片
 * import.meta.glob 会在构建时将这部分代码转换为一个静态的映射表
 */
interface ImageModule {
  default: string;
}
const allImages: Record<string, ImageModule>  = import.meta.glob('../assets/images/*.*', { eager: true });

// 创建一个更易于使用的图片映射对象
// key 是文件名（不含扩展名），value 是图片的模块
const images: Record<string, any> = {};

for (const path in allImages) {
    // 从路径中提取文件名，例如 './assets/images/logo.png' -> 'logo'
    const fileName = path.replace(/(.*\/)*([^.]+).*/ig, "$2");
    images[fileName] = allImages[path].default;
}

export default images;