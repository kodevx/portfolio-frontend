import React from 'react';
import type { SelectPropType, OptionsType } from './types/select';

const Select = (props: SelectPropType) => {

    const { options, placeholder } = props;

    const optionsList = React.useMemo(
        () => options.map((option: OptionsType) => (
            <option key={option.id} value={option.value}>
                {option.label}
            </option>
        )),
        [options]
    );

    return (
        <select className={props.styles} {...props}>
            <option value="" selected disabled>{placeholder}</option>
            {optionsList}
        </select>
    )
}

export default Select;
