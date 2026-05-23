import Link from "next/link";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <div className="page-shell">
      <header className="top-nav">
        <div className="brand">Level Design Portfolio</div>
        <nav>
          <a href="#about">关于我</a>
          <a href="#projects">项目</a>
          <a href="#method">方法论</a>
          <a href="#contact">联系</a>
        </nav>
      </header>

      <main className="container">
        <section id="about" className="hero">
          <p className="kicker">建筑学方法驱动</p>
          <h1>关卡策划作品集</h1>
          <p>
            我是建筑学出身的关卡策划，擅长将空间组织、流线分析与剖面节奏方法转化为可落地的游戏关卡设计流程。
          </p>
          <ul className="meta-list">
            <li>方向：动作冒险 / 合作副本</li>
            <li>专长：空间叙事、流线设计、节奏控制</li>
            <li>关键词：可读性、引导性、可迭代验证</li>
          </ul>
        </section>

        <section id="projects" className="section-block">
          <div className="section-heading">
            <h2>项目案例</h2>
            <p>首页快速筛选，详情页采用统一建筑化拆解结构。</p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.slug} className="project-card">
                <p className="card-meta">
                  {project.year} / {project.platform}
                </p>
                <h3>{project.title}</h3>
                <p className="card-subtitle">{project.subtitle}</p>
                <p>{project.summary}</p>
                <ul className="tag-list">
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <Link href={`/projects/${project.slug}`} className="card-link">
                  查看项目详情
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section id="method" className="section-block">
          <div className="section-heading">
            <h2>方法论</h2>
          </div>
          <ol className="method-list">
            <li>
              <span>01</span>
              <p>目标与约束定义：明确体验目标、关卡时长与性能边界。</p>
            </li>
            <li>
              <span>02</span>
              <p>空间原型：先用总览图和分区图验证空间逻辑。</p>
            </li>
            <li>
              <span>03</span>
              <p>动线与节奏：通过流线图和剖面图推演玩家体验。</p>
            </li>
            <li>
              <span>04</span>
              <p>测试迭代：以热力图、停滞点与通关率验证改动价值。</p>
            </li>
          </ol>
        </section>

        <section id="contact" className="section-block">
          <div className="section-heading">
            <h2>联系</h2>
          </div>
          <p>邮箱：yourname@email.com</p>
          <p>微信：your_wechat_id</p>
        </section>
      </main>
    </div>
  );
}
