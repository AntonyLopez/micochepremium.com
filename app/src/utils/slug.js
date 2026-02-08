export const slugify = (text) => {
    return text
        .toString()
        .toLowerCase()
        .normalize('NFD') // Remove accents
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\s+/g, '-') // Spaces to hyphens
        .replace(/[^\w\-]+/g, '') // Remove non-word chars
        .replace(/\-\-+/g, '-') // Collapse hyphens
        .replace(/^-+/, '') // Trim start
        .replace(/-+$/, ''); // Trim end
};

export const generateCarSlug = (car) => {
    const text = `${car.name} ${car.model}`;
    return `${slugify(text)}-${car.id}`;
};

export const getIdFromSlug = (slug) => {
    const parts = slug.split('-');
    return parts[parts.length - 1];
};
