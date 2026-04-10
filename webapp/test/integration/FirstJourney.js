sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheZC_SDNUMBER000List.iSeeThisPage();
            Then.onTheZC_SDNUMBER000List.onFilterBar().iCheckFilterField("Company Code");
            Then.onTheZC_SDNUMBER000List.onFilterBar().iCheckFilterField("Plant");
            Then.onTheZC_SDNUMBER000List.onFilterBar().iCheckFilterField("Distribution Channel");
            Then.onTheZC_SDNUMBER000List.onFilterBar().iCheckFilterField("Billing Type");
            Then.onTheZC_SDNUMBER000List.onFilterBar().iCheckFilterField("Fiscal Year");
            Then.onTheZC_SDNUMBER000List.onTable().iCheckColumns(14, {"CompanyCd":{"header":"Company Code"},"Plant":{"header":"Plant"},"DistriChannel":{"header":"Distribution Channel"},"BillingType":{"header":"Billing Type"},"FiscalYear":{"header":"Fiscal Year"},"IntervalNum":{"header":"Interval Code"},"DateFrom":{"header":"Date From"},"DateTo":{"header":"DateTo"},"Active":{"header":"Active"},"CreatedBy":{"header":"Created By"},"CreatedAt":{"header":"Created At"},"LastChangedBy":{"header":"Last Changed By"},"LastChangedAt":{"header":"Last Changed At"},"LocalLastChangedAt":{"header":"Local Last Changed At"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheZC_SDNUMBER000List.onFilterBar().iExecuteSearch();
            
            Then.onTheZC_SDNUMBER000List.onTable().iCheckRows();

            When.onTheZC_SDNUMBER000List.onTable().iPressRow(0);
            Then.onTheZC_SDNUMBER000ObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});