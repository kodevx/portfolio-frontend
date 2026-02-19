
// Get date format as '2025-05-25T18:30:00.000Z' => '25 May 2025'

export const getRefinedDateFormat = (date: string) => {

    const refinedDateFormat = new Date(date).toLocaleDateString('en-GB', { 
        day: 'numeric', 
        month: 'long', 
        year: 'numeric' 
    });

    return refinedDateFormat;

}

export const getRefinedDateStringFormat = (date: string) => {

    const refinedDateFormat = new Date(date).toLocaleDateString('en-GB', { 
        month: 'long', 
        year: 'numeric' 
    });

    return refinedDateFormat?.split(" ")[0]+", "+refinedDateFormat?.split(" ")[1]

} 