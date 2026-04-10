sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"zbillnumber/zbillnumber/test/integration/pages/ZC_SDNUMBER000List",
	"zbillnumber/zbillnumber/test/integration/pages/ZC_SDNUMBER000ObjectPage"
], function (JourneyRunner, ZC_SDNUMBER000List, ZC_SDNUMBER000ObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('zbillnumber/zbillnumber') + '/test/flp.html#app-preview',
        pages: {
			onTheZC_SDNUMBER000List: ZC_SDNUMBER000List,
			onTheZC_SDNUMBER000ObjectPage: ZC_SDNUMBER000ObjectPage
        },
        async: true
    });

    return runner;
});

