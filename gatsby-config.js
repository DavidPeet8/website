module.exports = {
	siteMetadata: {
		siteUrl: "https://website.davidpeet.me",
	},
	plugins: [
		"gatsby-plugin-sass",
		"gatsby-plugin-image",
		"gatsby-plugin-sitemap",
		{
			resolve: "gatsby-plugin-manifest",
			options: {
				icon: "src/images/favicon.svg",
			},
		},
		"gatsby-plugin-mdx",
		"gatsby-plugin-sharp",
		"gatsby-transformer-sharp",
		{
			resolve: "gatsby-source-filesystem",
			options: {
				name: "images",
				path: "./src/images/",
			},
		},
		{
			resolve: "gatsby-source-filesystem",
			options: {
				name: "content",
				path: "./src/content/",
			},
		},
	],
};
