import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Highrii",
	subtitle: "及时行乐",
	lang: "zh_CN", // 语言代码，例如 'en', 'zh_CN', 'ja' 等
	themeColor: {
		hue: 250, // 主题颜色的默认色相，范围 0 到 360。例如：红色: 0，蓝绿色: 200，青色: 250，粉色: 345
		fixed: true, // 是否隐藏访客的主题颜色选择器
	},
	banner: {
		enable: true,
		src: "assets/images/banner1.jpg", // 相对于 /src 目录的路径。如果以 '/' 开头则相对于 /public 目录
		position: "center", // 等价于 object-position，仅支持 'top'、'center'、'bottom'，默认为 'center'
		credit: {
			enable: true, // 是否显示横幅图片的署名文本
			text: "pixiv @Lifeline", // 要显示的署名文本
			url: "https://www.pixiv.net/artworks/123872166", // （可选）原始作品或作者页面的链接
		},
	},
	toc: {
		enable: true, // 在文章右侧显示目录
		depth: 2, // 目录显示的最大标题层级，范围 1 到 3
	},
	favicon: [
		// 保持此数组为空以使用默认网站图标
		{
		  src: '/favicon/favicon-light-64.png',    // 网站图标路径，相对于 /public 目录
		//   theme: 'light',              // （可选）'light' 或 'dark'，仅在有不同模式图标时设置
		//   sizes: '64x64',              // （可选）图标尺寸，仅在有多尺寸图标时设置
		}
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		// LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.About,
		// {
		// 	name: "GitHub",
		// 	url: "https://github.com/saicaca/fuwari", // 内部链接不需要包含基础路径，系统会自动添加
		// 	external: true, // 显示外部链接图标并在新标签页中打开
		// },
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/icon-main.png", // 相对于 /src 目录的路径。如果以 '/' 开头则相对于 /public 目录
	name: "Highrii 海裔",
	bio: "理性不是认识世界的唯一方式，幸福一直与我们同在，愿你依旧心怀热爱，珍惜生活。",
	links: [
		{
			name: "Bilibili",
			icon: "fa6-brands:bilibili",
			url: "https://space.bilibili.com/306399149",
		},
		{
			name: "QQ",
			icon: "fa6-brands:qq",
			url: "https://space.bilibili.com/306399149",
		},
		{
			name: "Steam",
			icon: "fa6-brands:steam",
			url: "https://steamcommunity.com/id/Highrii",
		},
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/Highrii",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	// 注意：部分样式（例如背景色）已被覆盖，详见 astro.config.mjs 文件
	// 请选择深色主题，因为本博客主题当前仅支持深色背景
	theme: "github-dark",
};
