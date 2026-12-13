import React from 'react';
import './Mywork.css';
import theme_pattern from '../../assets/theme_pattern.svg';
import mywork_data from '../../assets/mywork_data';
import arrow_icon from '../../assets/arrow_icon.svg';

const Mywork = () => {
  return (
    <div id="work" className="mywork">
      <div className="mywork-title">
        <h1>Selected work</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="mywork-container">
        {mywork_data.map((work) => (
          <a className={`mywork-card${work.w_no === 0 ? ' mywork-featured' : ''}`} key={work.w_no} href={work.w_link} target="_blank" rel="noreferrer">
            <img src={work.w_img} alt={`Screenshot of ${work.w_name}`} />
            <div className="mywork-text">
              {work.w_no === 0 && <em className="mywork-label">Featured · My own project</em>}
              {work.w_label && <em className="mywork-label">{work.w_label}</em>}
              <h3>{work.w_name}</h3>
              <p>{work.w_desc}</p>
              <span>{work.w_tech}</span>
            </div>
          </a>
        ))}
      </div>
      <a className="mywork-showmore" href="https://github.com/Mark123Tyson" target="_blank" rel="noreferrer">
        <p>More on GitHub</p>
        <img src={arrow_icon} alt="" />
      </a>
    </div>
  );
};

export default Mywork;
