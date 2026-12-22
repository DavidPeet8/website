import React from "react"
import { MDXProvider } from "@mdx-js/react"
import { config } from "@fortawesome/fontawesome-svg-core"

import CodeBlock from "./src/components/codeBlock"
import GitLink from "./src/components/gitlink"
import Link from "./src/components/link"

import "@fortawesome/fontawesome-svg-core/styles.css"
import "@fontsource-variable/geist"
import "@fontsource-variable/geist-mono"
import "./src/styling/global.sass"

// Font Awesome otherwise adds its CSS with JavaScript, so icons load at full size and then shrink
config.autoAddCss = false

const components = { a: Link, pre: CodeBlock, GitLink }

export const wrapRootElement = ({ element }) => (
	<MDXProvider components={components}>{element}</MDXProvider>
)
