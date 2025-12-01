import React from 'react';

const AboutItem = ({ itemTitle, size }) => {
            return <p className={size}>{itemTitle}</p>;
};

export default AboutItem;