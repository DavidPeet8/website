import { graphql } from "gatsby"

// GraphQL only exposes raw MDX source, so the compiled components are imported via webpack instead
const mdxModules = require.context("../content", true, /\.mdx$/)

export const getContent = (relativePath) => mdxModules(`./${relativePath}`).default

export const query = graphql`
	fragment Entry on Mdx {
		frontmatter {
			title
			company
			url
			team
			time
			location
			roles {
				title
				team
				time
			}
			type
			splash
			image {
				publicURL
				childImageSharp {
					gatsbyImageData(width: 760, formats: [WEBP], placeholder: NONE)
				}
			}
		}
		parent {
			... on File {
				name
				relativePath
			}
		}
	}
`
