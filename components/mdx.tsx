import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import Image from "next/image";
import { slugify } from "@/lib/projects";

function text(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) return children.map(text).join("");
  if (children && typeof children === "object" && "props" in children) {
    return text((children as { props: { children?: React.ReactNode } }).props.children);
  }
  return "";
}

/** Components available inside every project .mdx file. */
export const mdxComponents: MDXRemoteProps["components"] = {
  h2: ({ children }) => <h2 id={slugify(text(children))}>{children}</h2>,
  a: ({ href = "", children }) => {
    const external = /^https?:/.test(href);
    return (
      <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  },
  img: ({ src = "", alt = "" }) => (
    <Image src={src} alt={alt} width={1200} height={750} className="plate h-auto w-full" sizes="(min-width:1024px) 640px, 100vw" />
  ),
};
