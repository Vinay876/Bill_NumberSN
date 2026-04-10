sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'zbillnumber.zbillnumber',
            componentId: 'ZC_SDNUMBER000List',
            contextPath: '/ZC_SDNUMBER000'
        },
        CustomPageDefinitions
    );
});