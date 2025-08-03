module.exports = {
    classSectionTransformer: (classesAndSections) => {
        const transformedData = [];
        if (classesAndSections.length == 0) {
            return transformedData;
        } else {
            //now transform the data here
            classesAndSections.forEach(classSection => {
                let data = {};
                data.id = classSection.uuid;
                data.school = classSection.School.name;
                data.class = classSection.Class.name;
                data.section = classSection.Section.name;
                transformedData.push(data);
            })
            return transformedData;
        }
    }
}