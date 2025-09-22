// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import svgr from 'vite-plugin-svgr';
import vitePluginImp from 'vite-plugin-imp'
import viteCompression from 'vite-plugin-compression';
import basicSsl from '@vitejs/plugin-basic-ssl';

//defineConfig 是 Vite 提供的一个辅助函数，用于定义 Vite 的配置文件。它的主要作用是提供类型推断和自动补全功能，使得在编写配置文件时更加方便和安全。
//使用 defineConfig 可以确保你的配置文件具有正确的类型，并且在编辑器中可以获得更好的开发体验，比如自动补全和类型检查
export default defineConfig({
  base: '/', //用于指定应用程序的基础公共路径，影响资源的请求路径和生成的静态资源路径 默认值就是'/'

  // 配置项目根目录-设置项目的根目录为当前工作目录。 默认值就是process.cwd()
  // 如果 root 设置为 src，那么 Vite 会将 src 目录作为项目的根目录。例如，index.html 文件应该放在 src 目录下，而不是项目的根目录下。
  root: process.cwd(),//用于指定项目的根目录，影响文件的查找路径 （process.cwd()是 Node.js 提供的一个方法，用于返回当前工作目录的绝对路径）
  
  // 配置插件
  plugins: [
    react(), // 使用 React 插件-支持 React 组件和 JSX 语法
    svgr(), // 支持导入 SVG 作为 React 组件
    viteCompression(), // 启用 gzip 压缩-减少打包后的文件体积。
    basicSsl(), //为开发服务器启用 HTTPS 支持。具体来说，它会自动生成一个自签名的 SSL 证书，并将其应用到 Vite 的开发服务器上，使得你可以通过 https:// 协议访问你的开发环境 
        // 如果在 Vite 项目中不安装 @vitejs/plugin-basic-ssl 插件，主要会有以下几个影响：
        // 无法使用 HTTPS：默认情况下，Vite 的开发服务器使用 HTTP 协议。如果你的项目需要在开发环境中使用 HTTPS（例如，测试 HTTPS 特性、使用某些需要 HTTPS 的 API 或服务），你将无法直接通过 Vite 实现这一点。
        // 安全性问题：某些浏览器功能和 API（如 Service Workers、地理位置服务等）要求在 HTTPS 环境下才能使用。如果你的开发环境不支持 HTTPS，这些功能将无法正常工作。
        // 跨域问题：在某些情况下，开发环境中的 HTTP 和生产环境中的 HTTPS 之间可能会出现跨域问题。使用 HTTPS 开发环境可以更好地模拟生产环境，减少这些问题。
        // 第三方服务限制：某些第三方服务（如支付网关、OAuth 提供商等）可能要求回调 URL 使用 HTTPS。如果你的开发环境不支持 HTTPS，你将无法进行相关的集成和测试。
    vitePluginImp({ //用于按需加载组件库中的组件
        libList: [
          {
            libName: '@nutui/nutui-react',
            style: (name) => {
              return `@nutui/nutui-react/dist/esm/${name}/style/css`
            },
            // 按需加载：在需要时才加载资源或模块，通常用于减少初始加载时间，提高性能。
            // 按需引入：只引入和打包实际使用到的模块或函数，通常用于减小打包后的文件大小。
            replaceOldImport: false, //这里可以不设置 默认就是false   true->插件将会自动替换旧的导入语句，以便按需加载组件
            //如果 replaceOldImport 设置为 false，vite-plugin-imp 插件将不会自动替换旧的导入语句。这意味着，如果你在代码中使用了类似 import { PullToRefresh } from '@nutui/nutui-react' 的导入语句，插件不会将其转换为按需加载的形式。这样的导入语句，整个 @nutui/nutui-react 库将被引入，而不仅仅是 PullToRefresh 组件。这会导致打包体积较大，因为整个库都被引入了
            //需要手动编写按需加载的导入语句。例如：
                // import PullToRefresh from '@nutui/nutui-react/dist/esm/pull-to-refresh';
                // import '@nutui/nutui-react/dist/esm/pull-to-refresh/style/css';
            // 如果你希望插件自动处理导入语句，建议将 replaceOldImport 设置为 true。否则，你需要手动确保所有导入语句都按需加载。
            camel2DashComponentName: false, // false->不转换组件名称
          },
          {
            libName: 'lodash',
            libDirectory: '',
            camel2DashComponentName: false,
          },
        ]
      }),
  ],

  // 配置别名
  //path.resolve() 是 Node.js 中 path 模块的一个方法，用于将路径或路径片段解析为绝对路径
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'), // 使用 @ 代表 src 目录     __dirname 是 Node.js 中的一个全局变量，它表示当前模块的目录名
      'components': path.resolve(__dirname, 'src/components'), // 使用 components 代表 src/components 目录
    },
  },

  // 配置开发服务器
  server: {
    open: true, // 自动打开浏览器
    host: 'dev.jd.com', // 允许外部设备访问开发服务器
    port: 3000, //指定开发服务器端口。如果端口被占用，会尝试下一个可用端口（1024以下没有权限会报错）
    strictPort: false, //设置为true时，若端口被占用则会直接退出，不会尝试下一个可用端口
    proxy: {
      '/api': {
        target: 'http://localhost:4000', // 将 /api 请求代理到后端服务
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''), // 重写路径
      },
    },
  },

  // 配置构建选项
  build: {
    // target 默认值是'modules' 它等价于 ['es2020', 'edge88', 'firefox78', 'chrome87', 'safari14']
    // target 常用值esnext(最新的 ECMAScript 标准,这通常适用于现代浏览器和运行时环境，但可能不兼容较旧的浏览器) / es2015(一个较为常见的选择，适用于大多数现代浏览器) / es5(适用于需要支持较旧浏览器的项目，但可能会导致生成的代码体积较大)
    target: 'esnext',//设置最终的浏览器兼容目标
    outDir: 'dist', // 设置构建输出目录为 dist
    sourcemap: true, // 生成 source map 文件--便于调试
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return id.toString().split('node_modules/')[1].split('/')[0].toString();
          }
        },
      },
    },
  },

  // 配置 CSS 选项
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@import "@/styles/variables.scss";`, // 全局引入 SCSS 变量
      },
    },
  },

  // 配置环境变量
  //使用 mode：更适合在 vite.config.ts 中进行简单的环境判断和配置，代码更简洁
  //使用 define：更适合需要在项目的多个地方访问环境变量的情况，提供更大的灵活性。
  define: {
    'process.env': {
      NODE_ENV: JSON.stringify(process.env.NODE_ENV), //定义环境变量process.env.NODE_ENV，便于在代码中使用
    },
  },
});


// defineConfig 还可以接受一个函数，这个函数会接收一个包含 mode 和 command 的参数对象，允许你根据不同的构建模式（如开发模式或生产模式）动态生成配置
// defineConfig 接受一个函数，该函数根据当前的构建模式动态生成配置对象。这种方式非常适合需要根据不同环境进行配置的场景
// import { defineConfig, loadEnv } from 'vite';
// export default defineConfig(({ mode }) => {
//   // 加载环境变量
//   const env = loadEnv(mode, process.cwd());

//   return {
//     base: env.VITE_FILE_DOMAIN,
//     server: {
//       port: 3000,
//     },
//     build: {
//       outDir: 'dist',
//     },
//     // 其他配置项
//   };
// });






// 在 Vite 项目中，.env 文件通常是由开发者手动创建的，而不是系统自动生成的。这些文件用于定义环境变量，可以根据不同的环境（如开发、生产、测试）来配置不同的变量。
    // .env：默认环境变量文件，适用于所有环境。
    // .env.development：仅在开发环境中使用的环境变量。
    // .env.production：仅在生产环境中使用的环境变量。
    // .env.test：仅在测试环境中使用的环境变量。

//代码
    // .env   VITE_API_URL=https://api.example.com
    // .env.development   VITE_API_URL=http://localhost:3000
    // .env.production    VITE_API_URL=https://api.example.com

// 使用环境变量
// 在 Vite 项目中，环境变量需要以 VITE_ 前缀开头，这样 Vite 才会将它们注入到你的应用中。你可以在代码中通过 import.meta.env 访问这些变量。

// .env.development和.env.production中的development和production是根据什么定义的
// 在 Vite 项目中，.env.development 和 .env.production 文件名中的 development 和 production 是根据 Vite 的 mode 定义的。mode 是 Vite 用来区分不同环境的一个概念，常见的模式包括 development、production 和 test。

// mode 的定义和使用
// 1. 默认模式
// 开发模式：当你运行 vite 或 vite serve 时，默认模式是 development。
// 生产模式：当你运行 vite build 时，默认模式是 production。
// 2. 自定义模式
// 你可以通过命令行参数 --mode 来指定自定义模式。例如：
// vite --mode staging
// vite build --mode staging
