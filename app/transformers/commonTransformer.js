module.exports = {
    commonTransformer: (data) => { //either data will be an object or array of objects
        if (Array.isArray(data)) {
            data.forEach(d => {
                d.id = d.uuid;
                ['uuid', 'schoolId', 'classId', 'sectionId', 'classSectionId', 'userId','testId'].forEach(e => delete d[e]);
                return d;
            })
            return data;
        }
        else {
            data.id = data.uuid;
            ['uuid', 'schoolId', 'sectionId', 'classId', 'classSectionId', 'userId','testId'].forEach(e => delete data[e]);
            return data;
        }

    }

}