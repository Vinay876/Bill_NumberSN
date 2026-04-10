sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'zbillnumber.zbillnumber',
            componentId: 'ZC_SDNUMBER000ObjectPage',
            contextPath: '/ZC_SDNUMBER000'
        },
        CustomPageDefinitions
    );
});