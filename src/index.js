/**
 * my-cf-cacher | 基于 Cloudflare Workers 的高性能全球缓存代理服务
 * 
 * 使用示例：
 * https://cacher.your-project.workers.dev/cache/https://example.com/image.jpg
 * 
 * @param {Request} request 用户请求对象
 * @param {Object} env 环境变量
 * @param {Object} ctx 执行上下文
 * @returns {Response} 图片响应或错误信息
 */
export default {
  async fetch(request, env, ctx) {
    // --- 配置常量 ---
    const CACHE_PATH_PREFIX = env.CACHE_PATH_PREFIX; // 缓存路径前缀
    const CACHE_TTL = env.CACHE_TTL;  // 缓存时间（秒）
    
    const url = new URL(request.url);
    
    // 验证请求路径格式
    if (!url.pathname.startsWith(CACHE_PATH_PREFIX)) {
      return new Response(
        `请求格式无效。`,//正确格式: ${url.origin}${CACHE_PATH_PREFIX}https://example.com/image.jpg
        { status: 444 }
      );
    }
    
    // 提取目标图片URL
    const imageUrl = url.href.slice(url.href.indexOf(CACHE_PATH_PREFIX) + CACHE_PATH_PREFIX.length);
    
    // 验证图片URL有效性
    if (!imageUrl) return new Response('缺少目标URL', { status: 400 });
    try {
      new URL(imageUrl); // 验证URL格式
    } catch (e) {
      return new Response(`无效的目标URL: ${imageUrl}`, { status: 400 });
    }
    
    // 缓存处理
    const cache = caches.default;
    const cacheRequest = new Request(imageUrl, request);
    let response = await cache.match(cacheRequest);
    
    console.log(`目标URL: ${imageUrl}, 缓存状态: ${response ? '命中' : '未命中'}`);
    
    // 返回缓存响应（如果存在）
    if (response) return response;
    
    // 从源站获取图片
    console.log(`从源站获取: ${imageUrl}`);
    const originResponse = await fetch(imageUrl, {
      cf: { cacheTtl: CACHE_TTL, cacheEverything: true }
    });
    
    // 处理源站错误
    if (!originResponse.ok) {
      return new Response('获取图片失败', { 
        status: originResponse.status,
        statusText: originResponse.statusText
      });
    }
    
    // 创建可缓存响应
    const cacheResponse = new Response(originResponse.body, originResponse);
    cacheResponse.headers.set('Cache-Control', `public, max-age=${CACHE_TTL}`);
    
    // 异步更新缓存
    ctx.waitUntil(cache.put(cacheRequest, cacheResponse.clone()));
    return cacheResponse;
  },
};
