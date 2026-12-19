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

<div class="academic-news academic-panel" role="region" aria-labelledby="news" tabindex="0">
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

<div class="academic-panel honors-panel">
  {% assign certificates = site.data.honors | map: "certificate" | compact | join: "" | strip %}
  <table class="honors-table" aria-label="Honors and awards">
    <thead>
      <tr>
        <th scope="col">Date</th>
        <th scope="col">Honor or award</th>
        {% if certificates.size > 0 %}<th scope="col" class="honor-link">Certificate</th>{% endif %}
      </tr>
    </thead>
    <tbody>
      {% for award in site.data.honors %}
      <tr>
        <td><time datetime="{{ award.month }}">{{ award.month | replace: '-', '.' }}</time></td>
        <th scope="row">
          {% if award.prefix %}{{ award.prefix | escape }} {% endif %}<strong>{{ award.name | escape }}</strong>{% if award.details %}, {{ award.details | escape }}{% endif %}
          <span class="honor-translation" lang="zh-CN">{{ award.name_zh | escape }}</span>
        </th>
        {% if certificates.size > 0 %}
        <td class="honor-link">
          {% assign certificate = award.certificate | strip %}
          {% if certificate.size > 0 %}
          <a href="{{ certificate | relative_url | escape }}" target="_blank" rel="noopener noreferrer" aria-label="Certificate for {{ award.name | escape }}">Certificate</a>
          {% endif %}
        </td>
        {% endif %}
      </tr>
      {% endfor %}
    </tbody>
  </table>
</div>

## Academic Service

### Youth Editorial Board Member

- [*Science & Technology Review*](https://castjournals.cast.org.cn/joweb/kjdb/CN/home){:target="_blank" rel="noopener noreferrer"} <span lang="zh-CN">（《科技导报》青年编委）</span>

### Journal Reviewer

- [*Frontiers in Neuroscience*](https://www.frontiersin.org/journals/neuroscience){:target="_blank" rel="noopener noreferrer"}
- [*Frontiers in Rehabilitation Sciences*](https://www.frontiersin.org/journals/rehabilitation-sciences){:target="_blank" rel="noopener noreferrer"}
- [*Frontiers in Human Neuroscience*](https://www.frontiersin.org/journals/human-neuroscience){:target="_blank" rel="noopener noreferrer"}
