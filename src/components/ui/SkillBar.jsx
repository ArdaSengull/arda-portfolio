import React from 'react';
import styles from './SkillBar.module.css';

const SkillBar = ({ name, level }) => {
    return (
        <div className={styles.skillItem}>
            <div className={styles.skillInfo}>

                <span className={styles.skillName}>{name}</span>
                <span className={styles.skillPercentage}>%{level}</span>
            </div>
            <div className={styles.progressBar}>
                <div
                    className={styles.progressFill}
                    style={{ width: `${level}%` }}
                ></div>
            </div>
        </div>
    );
};

export default SkillBar;