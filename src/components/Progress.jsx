import React from 'react'

function Progress({ title, percentage, color }) {

    const barStyle = {
        'width': `${percentage}`,
        backgroundColor: color
    };

    return (
        <div className='progress-wrap'>
            <div className="progress-holder">
                <div className="progress-bar" style={barStyle}/>
            </div>
            <div className="progress-text"
                style={{color: color}}
            >{title}</div>
        </div>
    )
}

export default Progress