import React from 'react';

const Categories: React.FC = (props) => {

    const { categories } = props;

    const categoryElements = React.useMemo(() => (
        <div>
            
        </div>
    ), []);

    return (
        <div>
            {categoryElements}
        </div>
    )
}

export default Categories;
