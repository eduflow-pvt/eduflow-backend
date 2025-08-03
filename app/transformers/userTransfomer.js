module.exports = {
    userTransformer: (data) => {
        if (Array.isArray(data)) {
            data.forEach(d => {
                d.id = d.uuid;
                ['uuid', 'schoolId', 'roleId', 'password'].forEach(e => delete d[e]);
                return d;
            })
            return data;
        }
        else {
            data.id = data.uuid;
            ['uuid', 'schoolId', 'roleId', 'password'].forEach(e => delete data[e]);
            return data;
        }

    }

}