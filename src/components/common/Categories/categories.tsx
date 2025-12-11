import React from 'react';
import Button from '../Button';

import type { 
    CategoryType, 
    CategoriesType
} from './types/categories';

const Categories: React.FC<CategoriesType> = (props) => {

    const { 
        categories,
        handleCategoryId,
        activeCategoryId
    } = props;

    const categoryElements = React.useMemo(
        () => categories.map((category: CategoryType) => (
            <div key={category.id} className={'mx-3'}>
                <Button 
                    handleClick={() => handleCategoryId(category.id)}
                    style={`tracking-widest cursor-pointer rounded-full h-10 w-40 transition delay-50 duration-300 ease-out ${activeCategoryId === category.id  ? `${category.color}` : ''}`}
                    type={'button'}
                >
                    {category.name.toUpperCase()}
                </Button>
            </div>
        )), 
        [categories, activeCategoryId, handleCategoryId], 
    );

    return (
        <div className={'flex'}>
            {categoryElements}
        </div>
    )
}

export default Categories;
