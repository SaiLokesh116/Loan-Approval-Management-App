sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("project6.controller.Welcome", {

        onLogoutPress: function () {

            // Clear session
            localStorage.removeItem("loggedInUser");

            MessageToast.show("Logged Out Successfully");

            this.getOwnerComponent()
                .getRouter()
                .navTo("RouteView1");

        }

    });
});