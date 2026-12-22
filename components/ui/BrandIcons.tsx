import type { SVGProps } from "react";

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.648.5.5 5.648.5 12c0 5.084 3.292 9.395 7.86 10.916.575.106.785-.25.785-.555 0-.274-.01-1-.016-1.963-3.197.695-3.872-1.54-3.872-1.54-.523-1.328-1.277-1.682-1.277-1.682-1.044-.713.079-.699.079-.699 1.154.081 1.761 1.185 1.761 1.185 1.026 1.758 2.692 1.25 3.347.956.104-.743.402-1.25.73-1.538-2.553-.29-5.236-1.276-5.236-5.68 0-1.255.448-2.28 1.184-3.085-.119-.29-.513-1.46.112-3.043 0 0 .966-.31 3.164 1.179a11.01 11.01 0 0 1 2.88-.387c.977.005 1.96.132 2.88.387 2.196-1.488 3.16-1.179 3.16-1.179.627 1.584.233 2.753.114 3.043.737.805 1.182 1.83 1.182 3.085 0 4.415-2.688 5.387-5.249 5.672.413.356.78 1.057.78 2.131 0 1.539-.014 2.78-.014 3.158 0 .308.207.667.79.554C20.213 21.39 23.5 17.081 23.5 12 23.5 5.648 18.352.5 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
    </svg>
  );
}

export function LeetCodeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

export function TechBadgeGlyph({ name }: { name: string }) {
  const n = name.toLowerCase();
  if (n.includes("java") && !n.includes("script")) {
    return (
      <span className="font-mono text-[11px] font-bold tracking-tight text-amber-400">
        Jv
      </span>
    );
  }
  if (n.includes("python")) {
    return (
      <span className="font-mono text-[11px] font-bold tracking-tight text-sky-400">
        Py
      </span>
    );
  }
  if (n.includes("javascript")) {
    return (
      <span className="font-mono text-[11px] font-bold tracking-tight text-yellow-300">
        JS
      </span>
    );
  }
  if (n.includes("react")) {
    return (
      <span className="font-mono text-[11px] font-bold tracking-tight text-cyan-400">
        ⚛
      </span>
    );
  }
  if (n.includes("mysql") || n.includes("sql")) {
    return (
      <span className="font-mono text-[10px] font-bold tracking-tight text-blue-400">
        DB
      </span>
    );
  }
  if (n.includes("django")) {
    return (
      <span className="font-mono text-[11px] font-bold tracking-tight text-emerald-400">
        dj
      </span>
    );
  }
  if (n.includes("spring")) {
    return (
      <span className="font-mono text-[11px] font-bold tracking-tight text-green-400">
        SB
      </span>
    );
  }
  if (n.includes("github")) {
    return <GitHubIcon className="h-3.5 w-3.5 text-violet-300" />;
  }
  return (
    <span className="font-mono text-[10px] font-bold text-indigo-300">
      &lt;/&gt;
    </span>
  );
}
