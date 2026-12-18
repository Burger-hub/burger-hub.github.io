---
permalink: /
title: "About Me"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

Hi, I am **Bo Yang (杨博)**. I am currently a Ph.D. student at the **School of Biomedical Engineering, Tsinghua University (THU)**, under the supervision of [Prof. Zhou Li](https://bme.tsinghua.edu.cn/en/info/1073/1136.htm){:target="_blank" rel="noopener noreferrer"}. I received both my bachelor's and master's degrees from the Department of Mechanical Engineering at Tsinghua University, where I conducted my master's research under the supervision of [Prof. Jia Cheng](https://me.tsinghua.edu.cn/en/info/1263/2044.htm){:target="_blank" rel="noopener noreferrer"}.

My research focuses on **wearable sensing, intelligent motion understanding, and human–machine interaction**, as well as their applications in rehabilitation and healthcare. By integrating flexible sensing technologies, multimodal signal processing, and machine learning, I aim to develop intelligent systems that can reliably sense and interpret human motion while enabling natural and intuitive human–machine interaction.

## Research Interests

1. **Wearable and Multimodal Sensing**
2. **Intelligent Motion Understanding**
3. **Human–Machine Interaction and Haptic Feedback**

## News

<div class="academic-news" role="region" aria-labelledby="news" tabindex="0">
  <ul>
    {% for item in site.data.news %}
    <li>
      <time datetime="{{ item.date }}">{{ item.date | replace: '-', '.' }}</time>
      <div>{{ item.text | markdownify | replace: '<a href=', '<a target="_blank" rel="noopener noreferrer" href=' }}</div>
    </li>
    {% endfor %}
  </ul>
</div>

## Education

- **2026.08 – Present:** Ph.D. Student in Biomedical Engineering, Tsinghua University
- **2023.08 – 2026.06:** M.S. in Mechanical Engineering, Tsinghua University
- **2019.08 – 2023.06:** B.Eng. in Mechanical Engineering, Tsinghua University

## Honors & Awards

- **2026.12** — Outstanding Poster Presentation, Third Graduate Academic Forum, School of Biomedical Engineering, Tsinghua University (优秀海报展示)
- <span class="honor-entry"><span class="honor-date"><strong>2026.10</strong> —</span> <span class="honor-description">Selected for the 2026 CAST Young Science and Technology Talent Development Program (Doctoral Student Track)<span class="honor-translation">(2026年中国科协青年科技人才培育工程博士生专项计划)</span></span></span>
- **2026.08** — Future Scholar Scholarship, Tsinghua University (未来学者奖学金)
- **2026.07** — Merit Student, Tsinghua University (清华大学三好学生)
- **2026.06** — Outstanding Master's Thesis, Tsinghua University (优秀硕士学位论文)
- **2026.06** — Outstanding Graduate of Beijing (北京市优秀毕业生)
- **2026.06** — Outstanding Graduate, Tsinghua University (清华大学优秀毕业生)
- **2025.12** — Comprehensive Excellence Scholarship (First Class), Tsinghua University (综合优秀一等奖学金)
