import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProjectBySlug,
  getProjectNeighbors,
  projects,
  type Project,
  type ProjectImage,
} from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

function DiagramSection({
  index,
  title,
  image,
  fallback,
}: {
  index: string;
  title: string;
  image?: ProjectImage;
  fallback: string;
}) {
  return (
    <section className="detail-section" aria-labelledby={`${index}-${title}`}>
      <h2 id={`${index}-${title}`}>
        <span>{index}</span>
        {title}
      </h2>

      {image ? (
        <figure className="diagram-figure">
          <img src={image.src} alt={image.alt} loading="lazy" />
          <figcaption>{image.caption ?? fallback}</figcaption>
        </figure>
      ) : (
        <div className="diagram-fallback" role="note">
          <p>{fallback}</p>
        </div>
      )}
    </section>
  );
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="list-block">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

function ProjectToc({ project }: { project: Project }) {
  return (
    <aside className="toc" aria-label="项目目录">
      <h2>目录</h2>
      <ul>
        <li><a href="#overview">01 关卡总览图</a></li>
        <li><a href="#flow">02 玩家动线分析</a></li>
        <li><a href="#rhythm">03 空间节奏剖面</a></li>
        <li><a href="#zoning">04 功能分区与机制映射</a></li>
        <li><a href="#iteration">05 迭代对比</a></li>
        <li><a href="#retro">06 复盘</a></li>
      </ul>
      <p className="toc-role">{project.role}</p>
    </aside>
  );
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "项目不存在" };
  }

  return {
    title: `${project.title} | 关卡作品集`,
    description: project.summary,
  };
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getProjectNeighbors(slug);

  return (
    <div className="page-shell">
      <main className="detail-layout">
        <ProjectToc project={project} />
        <article className="detail-content">
          <Link href="/" className="back-link">返回首页</Link>

          <header className="detail-header">
            <p className="kicker">{project.year}</p>
            <h1>{project.title}</h1>
            <p className="detail-subtitle">{project.subtitle}</p>
            <p>{project.summary}</p>
            <ul className="tag-list">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <figure className="hero-figure">
              <img src={project.hero.src} alt={project.hero.alt} />
              <figcaption>{project.hero.caption}</figcaption>
            </figure>
          </header>

          <section className="detail-section section-grid">
            <ListBlock title="项目目标" items={project.levelGoals} />
            <ListBlock title="设计约束" items={project.constraints} />
          </section>

          <div id="overview">
            <DiagramSection
              index="01"
              title="关卡总览图"
              image={project.overviewMap}
              fallback="请在此替换为关卡平面图或鸟瞰图，并标注关键节点与视线引导。"
            />
          </div>

          <div id="flow">
            <DiagramSection
              index="02"
              title="玩家动线分析"
              image={project.flowDiagram}
              fallback="请在此替换为玩家主路径/支路/回环动线分析图。"
            />
            <ListBlock title="动线策略" items={project.flowStrategy} />
          </div>

          <div id="rhythm">
            <DiagramSection
              index="03"
              title="空间节奏剖面"
              image={project.rhythmSection}
              fallback="请在此替换为节奏剖面图，展示压缩与释放节点。"
            />
            <ListBlock title="节奏说明" items={project.rhythmNotes} />
          </div>

          <div id="zoning">
            <DiagramSection
              index="04"
              title="功能分区与机制映射"
              image={project.zoningMap}
              fallback="请在此替换为功能分区图，并映射对应玩法机制。"
            />
            <div className="mapping-table-wrap">
              <table className="mapping-table">
                <thead>
                  <tr><th>分区</th><th>目的</th><th>机制</th></tr>
                </thead>
                <tbody>
                  {project.zoningMapping.map((row) => (
                    <tr key={row.zone}>
                      <td>{row.zone}</td>
                      <td>{row.purpose}</td>
                      <td>{row.mechanics}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <section id="iteration" className="detail-section" aria-labelledby="iteration-title">
            <h2 id="iteration-title"><span>05</span>迭代对比</h2>
            <div className="iteration-grid">
              {project.iterationStages.map((stage) => (
                <article key={stage.version} className="iteration-card">
                  <h3>{stage.version}</h3>
                  <p><strong>改动：</strong>{stage.change}</p>
                  <p><strong>验证：</strong>{stage.validation}</p>
                  <p><strong>结果：</strong>{stage.result}</p>
                </article>
              ))}
            </div>
          </section>

          <section id="retro" className="detail-section" aria-labelledby="retro-title">
            <h2 id="retro-title"><span>06</span>复盘</h2>
            <div className="section-grid">
              <ListBlock title="做对了什么" items={project.retrospective.wins} />
              <ListBlock title="失误点" items={project.retrospective.misses} />
              <ListBlock title="下一版优化" items={project.retrospective.nextSteps} />
            </div>
          </section>

          <nav className="neighbor-nav" aria-label="案例跳转">
            {prev ? <Link href={`/projects/${prev.slug}`}>上一篇：{prev.title}</Link> : <span>上一篇：无</span>}
            {next ? <Link href={`/projects/${next.slug}`}>下一篇：{next.title}</Link> : <span>下一篇：无</span>}
          </nav>
        </article>
      </main>
    </div>
  );
}
