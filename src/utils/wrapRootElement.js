import React from "react"
import { MDXProvider } from "@mdx-js/react"

import { Custom } from "../components/customMarkdown"
import GitLink from "../components/gitlink"

const shortcodes = {
	...Custom,
	GitLink,
}

// Wraps every page, since Gatsby also builds a standalone page for each .mdx file in src/pages
export const wrapRootElement = ({ element }) => (
	<MDXProvider components={shortcodes}>{element}</MDXProvider>
);
