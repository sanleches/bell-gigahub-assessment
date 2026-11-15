"format register";
System.register("lib/modemUI/modem-ui", ["lib/modemUI/controller", "lib/modemUI/uiHelper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var controller = require("lib/modemUI/controller");
  var uiHelper = require("lib/modemUI/uiHelper");
  var slideoutHelper = uiHelper.slideouts;
  var consoles = require("lib/modemUI/debug").getConsoleCollection("modem-ui.js");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  module.exports = function($) {
    slideoutHelper.hideSlideOutContainer(true);
    $(".main-nav-item").click(function(e) {
      var thisNavItem = this;
      var currentNavItemID = $(thisNavItem).attr("id");
      var performSlideOutAction = function(navItemID) {
        var $navItem = $("#" + navItemID);
        if ($navItem.hasClass("service-unavailable")) {
          uiHelper.openExternalLink(slideoutHelper.getServiceUnavailableLink($navItem));
        } else {
          if ($navItem.hasClass("selected")) {
            slideoutHelper.hideSlideOutContainer();
          } else {
            slideoutHelper.hideSlideOutContainer();
            slideoutHelper.getJqSlideOutContainer().promise().done(function() {
              var controllerPath = slideoutHelper.getSlideOutAppContextPath($navItem);
              if (controllerPath != null) {
                slideoutHelper.loadSlideOutContainer(controllerPath, function() {
                  slideoutHelper.showSlideOutContainer($navItem);
                });
              }
            });
          }
        }
      };
      performSlideOutAction(currentNavItemID);
    });
    $("#app-nav-slideout").on("click", ".ind-device-wrapper", function(e) {
      slideoutHelper.hideSlideOutContainer(true);
    });
  };
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/dashboard/myusage", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/debug", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var debug = require("lib/modemUI/debug");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/dashboard/myusage",
    parent: "#myUsage"
  };
  controller.registerView(view);
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/dashboard/speedtest", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/debug", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var debug = require("lib/modemUI/debug");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/dashboard/speedtest",
    parent: "#speedTest"
  };
  controller.registerView(view);
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/dashboard/modempreferences", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/debug", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var debug = require("lib/modemUI/debug");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/dashboard/modempreferences",
    parent: "#modemPreferences"
  };
  controller.registerView(view);
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/dashboard/advancedtools", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/debug", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var debug = require("lib/modemUI/debug");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/dashboard/advancedtools",
    parent: "#advancedSettings"
  };
  controller.registerView(view);
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/plume/PlumeStates", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  exports.PlumeState = {
    Enabled: "FullControl",
    Disabled: "ReducedControl"
  };
  function testPlumeSupported(state) {
    return testPlumeEnabled(state) || testPlumeDisabled(state);
  }
  exports.testPlumeSupported = testPlumeSupported;
  function testPlumeEnabled(state) {
    return state === exports.PlumeState.Enabled;
  }
  exports.testPlumeEnabled = testPlumeEnabled;
  function testPlumeDisabled(state) {
    return state === exports.PlumeState.Disabled;
  }
  exports.testPlumeDisabled = testPlumeDisabled;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/plume/consoles", ["lib/architecture/ConsoleIdentifiers", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var ConsoleIdentifiers_1 = require("lib/architecture/ConsoleIdentifiers");
  var debug = require("lib/modemUI/debug");
  var consoles = debug.getConsoleCollection(ConsoleIdentifiers_1.PlumeConsole);
  exports.console = consoles.info;
  exports.infoConsole = consoles.info;
  exports.errorConsole = consoles.error;
  exports.warningConsole = consoles.warning;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/speedtest/speedtest", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/speedTestHelper", "lib/modemUI/modalHelper", "lib/modemUI/localization", "app/lib/popup/PopupHelper", "lib/modemUI/debug", "lib/modemUI/template"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var speedTestHelper = require("lib/modemUI/speedTestHelper");
  var modalHelper = require("lib/modemUI/modalHelper");
  var localization = require("lib/modemUI/localization");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var Template = require("lib/modemUI/template");
  Template.importTemplate("partials/popup/speedtest/speedtest-table");
  var view = {
    path: "layout/popup/speedtest/speedtest",
    parent: "#content"
  };
  controller.registerView(view);
  var SPEED_TEST_HISTORY_TABLE_TEMPLATE = "partials/popup/speedtest/speedtest-table";
  var appContext = null;
  var isSubscribedToFibeTV = null;
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCloseButtonClick = function(event) {
    view.popupHelper.redirect();
  };
  view.getClearHistoryButton = function() {
    return $("#clearHistoryButton");
  };
  view.getStartTestButton = function() {
    return $("#startTestButton");
  };
  view.getSpeedTestHistoryResultsTable = function() {
    return $("table#speedTestHistoryTable tbody");
  };
  view.handleClearHistoryButtonClick = function(event) {
    event.preventDefault();
    if (!$(this).is(":disabled")) {
      speedTestHelper.clearHistory();
    }
  };
  view.handleDeleteRecordButtonClick = function() {
    var timestamp = $(this).attr("timestamp");
    var parent = $(this).parent().parent();
    var L10n = localization.getTranslationsForLanguage();
    modalHelper.modalConfirm([L10n.maintenance.speed_test_confirm_delete_item], function() {
      getAppContext().removeHistory(timestamp).done(function(data) {
        $(parent).remove();
        if (view.getSpeedTestHistoryResultsTable().find("tr").length == 0) {
          disableButton(view.getClearHistoryButton(), true);
        }
      }).fail(function(err) {
        errorConsole.error("Unable to remove the speed test history", err);
        modalHelper.modalSuccessError([L10n.validation.generic_failure], modalHelper.TYPES.ERROR);
      });
    }, function() {});
  };
  view.handleStartTestButtonClick = function(event) {
    event.preventDefault();
    speedTestHelper.runTest(isSubscribedToFibeTV);
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    appContext = data.appContext;
    view.popupHelper = new PopupHelper(view, data);
    view.getCloseButton().unbind("click").click(view.handleCloseButtonClick);
    isSubscribedToFibeTV = data.contextData.isSubscribedToFibeTV;
    view.getClearHistoryButton().click(view.handleClearHistoryButtonClick);
    view.getStartTestButton().click(view.handleStartTestButtonClick);
    view.getSpeedTestHistoryResultsTable().on("click", ".deleteButton", view.handleDeleteRecordButtonClick);
    var isInternetUp = data.contextData.isInternetUp;
    var speedTestStatus = data.contextData.speedTestStatus;
    var histories = data.contextData.history;
    var isSpeedTestRunning = speedTestHelper.isSpeedTestRunning(speedTestStatus);
    speedTestHelper.init(isInternetUp, isSpeedTestRunning, histories, SPEED_TEST_HISTORY_TABLE_TEMPLATE, view.getSpeedTestHistoryResultsTable());
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
    speedTestHelper.removeListeners();
  };
  function getAppContext() {
    return appContext;
  }
  function disableButton(button, disabled) {
    $(button).attr("disabled", disabled);
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("lib/wrapper/moment", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  module.exports = moment;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/bandwidthUsage/BandwidthUsageErrors", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  exports.RETRIEVE_DATA_ERROR = "data_error";
  exports.PARSE_FAILURE = "parse_lines_failed";
  exports.NO_LINES = "no_lines";
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/bandwidthUsage/BandwidthUsageColumns", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  exports.SERIAL_NUMBER = 0;
  exports.HOST_MAC = 1;
  exports.ACCESS_DATE = 2;
  exports.DOWNSTREAM = 3;
  exports.UPSTREAM = 4;
  exports.DEVICE_TYPE = 5;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/bandwidthUsage", ["lib/architecture/dataHelper/client", "js/bundled/q", "lib/architecture/bandwidthUsage/BandwidthUsageErrors", "lib/architecture/bandwidthUsage/BandwidthUsageColumns", "lib/wrapper/jquery", "lib/architecture/modemUI/models/deviceCustom", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var client = require("lib/architecture/dataHelper/client");
  var Q = require("js/bundled/q");
  var BandwidthUsageErrors = require("lib/architecture/bandwidthUsage/BandwidthUsageErrors");
  var BandwidthUsageColumns = require("lib/architecture/bandwidthUsage/BandwidthUsageColumns");
  var $ = require("lib/wrapper/jquery");
  var deviceCustomModel = require("lib/architecture/modemUI/models/deviceCustom");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var BandwidthUsageRepository = (function() {
    function BandwidthUsageRepository() {}
    BandwidthUsageRepository.prototype.retrieveFile = function(fileName) {
      var deferred = Q.defer();
      $.get(fileName).done(function(data) {
        deferred.resolve(data);
      }).fail(function(jqXHR, textStatus, errorThrown) {
        errorConsole.error("Could not retrieve bandwidth usage data file: %o", errorThrown);
        deferred.reject("Could not retrieve bandwidth usage data file.");
      });
      return deferred.promise;
    };
    BandwidthUsageRepository.prototype.parseLine = function(line) {
      if (line.length > 1) {
        var lineObj = {
          mac: line[BandwidthUsageColumns.HOST_MAC],
          date: line[BandwidthUsageColumns.ACCESS_DATE],
          downstreamUsage: line[BandwidthUsageColumns.DOWNSTREAM],
          upstreamUsage: line[BandwidthUsageColumns.UPSTREAM]
        };
        return lineObj;
      } else {
        return null;
      }
    };
    BandwidthUsageRepository.prototype.parseFileIntoLines = function(csv) {
      return $.csv.toArrays(csv);
    };
    BandwidthUsageRepository.prototype.rpcBandwidthUsage = function(params) {
      var myParams = $.extend({}, {
        successCallback: null,
        failedCallback: null,
        rpcEventCallback: null,
        rpcParams: {}
      }, params);
      var deferred = Q.defer();
      this._rpcBandwidthUsage(myParams.rpcParams, function() {
        infoConsole.log("RPC event handler for rpcBandwidthUsage: %o", arguments);
        if ($.isFunction(myParams.rpcEventCallback)) {
          myParams.rpcEventCallback.apply(this, arguments);
        }
      }).then(function(data) {
        deferred.resolve(data.data);
      }).fail(function(e) {
        errorConsole.error("RPC call failed for rpcBandwidthUsage: %O", e);
        deferred.reject("RPC call failed for rpcBandwidthUsage.");
      });
      return deferred.promise;
    };
    BandwidthUsageRepository.prototype.rpcClearBandwidthUsage = function(params) {
      var myParams = $.extend({}, {
        successCallback: null,
        failedCallback: null,
        rpcEventCallback: null,
        rpcParams: {}
      }, params);
      var deferred = Q.defer();
      this._rpcClearBandwidthUsage(myParams.rpcParams, function() {
        infoConsole.log("RPC event handler for rpcClearBandwidthUsage: %o", arguments);
        if ($.isFunction(myParams.rpcEventCallback)) {
          myParams.rpcEventCallback.apply(this, arguments);
        }
      }).then(function(data) {
        deferred.resolve(data.data);
      }).fail(function(e) {
        errorConsole.error("RPC call failed for rpcClearBandwidthUsage: %O", e);
        deferred.reject("RPC call failed for rpcClearBandwidthUsage.");
      });
      return deferred.promise;
    };
    BandwidthUsageRepository.prototype._rpcBandwidthUsage = function(params, callback, actionOptions, requestOptions) {
      return client.doRpc("uploadBMStatisticsFile", "Device", params, callback, actionOptions, requestOptions);
    };
    BandwidthUsageRepository.prototype._rpcClearBandwidthUsage = function(params, callback, actionOptions, requestOptions) {
      return client.doRpc("clearAllBMStatistics", "Device", params, callback, actionOptions, requestOptions);
    };
    BandwidthUsageRepository.prototype.retrieveDataFileLines = function(fileName) {
      var _this = this;
      return this.retrieveFile(fileName).then(function(data) {
        return _this.parseFileIntoLines(data);
      }).fail(function(err) {
        errorConsole.error("Could not retrieve bandwidth usage data file: %o", err);
        return Q.reject("Could not retrieve bandwidth usage data file.");
      });
    };
    BandwidthUsageRepository.prototype.parseLines = function(unparsedLines) {
      var _this = this;
      var parsedLines = [];
      $.each(unparsedLines, function(i, line) {
        var parsedLine = _this.parseLine(line);
        parsedLine.upstreamUsage = parseInt(parsedLine.upstreamUsage);
        parsedLine.downstreamUsage = parseInt(parsedLine.downstreamUsage);
        parsedLines.push(parsedLine);
      });
      var haveParsedLines = false;
      var parsingLinesFailed = false;
      var numLines = parsedLines.length;
      var numEmptyLines = 0;
      var numParseFailures = 0;
      var haveNoLines = false;
      if (parsedLines.length) {
        haveParsedLines = true;
        $.each(parsedLines, function(i, line) {
          if (!line) {
            numEmptyLines++;
          } else if (isNaN(line.upstreamUsage) || isNaN(line.downstreamUsage) || line.name == "" || line.date == "" || line.mac == "" || line.upstreamUsage === "" || line.downstreamUsage === "") {
            numParseFailures++;
          }
        });
      }
      if (numEmptyLines == numLines) {
        haveNoLines = true;
      } else if (numParseFailures > 0 || (numEmptyLines > 0 && numEmptyLines != numLines)) {
        parsingLinesFailed = true;
      }
      if (haveParsedLines && !parsingLinesFailed && !haveNoLines) {
        return parsedLines;
      } else if (haveParsedLines && parsingLinesFailed) {
        return {code: BandwidthUsageErrors.PARSE_FAILURE};
      } else {
        return {code: BandwidthUsageErrors.NO_LINES};
      }
    };
    BandwidthUsageRepository.prototype.consolidateLineObjects = function(lineObjects) {
      var consolidatedLines = [];
      $.each(lineObjects, function(i, line) {
        var foundMatch = false;
        if (consolidatedLines.length) {
          $.each(consolidatedLines, function(j, compareLine) {
            if (compareLine.mac.toLowerCase() == line.mac.toLowerCase()) {
              foundMatch = true;
              consolidatedLines[j].upstreamUsage += line.upstreamUsage;
              consolidatedLines[j].downstreamUsage += line.downstreamUsage;
            }
          });
        }
        if (!foundMatch) {
          consolidatedLines.push(line);
        }
      });
      return consolidatedLines;
    };
    BandwidthUsageRepository.prototype.calculateUsageTotals = function(lineObjects) {
      var totalsObj = {
        upstream: 0,
        downstream: 0
      };
      $.each(lineObjects, function(i, line) {
        totalsObj.upstream += line.upstreamUsage;
        totalsObj.downstream += line.downstreamUsage;
      });
      return totalsObj;
    };
    BandwidthUsageRepository.prototype.reorderLinesArray = function(lineObjects) {
      var lineCompare = function(a, b) {
        var aTotalUsage = parseInt(a.upstreamUsage) + parseInt(a.downstreamUsage);
        var bTotalUsage = parseInt(b.upstreamUsage) + parseInt(b.downstreamUsage);
        if (aTotalUsage < bTotalUsage) {
          return 1;
        } else if (aTotalUsage > bTotalUsage) {
          return -1;
        } else {
          return 0;
        }
      };
      return lineObjects.sort(lineCompare);
    };
    BandwidthUsageRepository.prototype.addDeviceFieldsToLineObjects = function(lineObjects) {
      var deferred = Q.defer();
      deviceCustomModel.getCachedDeviceListing().then(function(data) {
        var devices = data.devices,
            mappings = data.mappings;
        var deviceByMAC = mappings.deviceByMAC;
        $.each(lineObjects, function(i, line) {
          var device = deviceByMAC[line.mac.toLowerCase()];
          if (device) {
            line.name = device.displayName;
            line.icon = device.deviceIcon();
            line.uid = device.uid;
          }
          if (!line.name) {
            line.name = line.mac;
          }
        });
        deferred.resolve("Done looping");
      }).fail(function(err) {
        errorConsole.error("Failed to retrieve devices for dataMapper.bandwidthUsage.addDeviceFieldsToLineObjects: %o", err);
        deferred.reject("Failed to retrieve devices for dataMapper.bandwidthUsage.addDeviceFieldsToLineObjects");
      });
      return deferred.promise;
    };
    BandwidthUsageRepository.prototype.refreshAndRetrieveUsageData = function(dates) {
      var _this = this;
      var params = {rpcParams: dates};
      return this.rpcBandwidthUsage(params).then(function(data) {
        return _this.retrieveDataFileLines(data).fail(function(err) {
          errorConsole.error("Failed retrieving bandwidth usage data file lines: %o", err);
          return Q.reject("Failed retrieving bandwidth usage data file lines.");
        });
      }).fail(function(err) {
        errorConsole.error("rpcBandwidthUsage failed: %o", err);
        return Q.reject("rpcBandwidthUsage failed.");
      });
    };
    return BandwidthUsageRepository;
  }());
  var instance = new BandwidthUsageRepository();
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/modemUI/modalFormHelper", ["lib/wrapper/jquery", "lib/modemUI/utilities", "lib/modemUI/formatHelper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var utilities = require("lib/modemUI/utilities");
  var formatHelper = require("lib/modemUI/formatHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("modalFormHelper.js");
  var console = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var modalFormHelper = {
    isThereAnyChangeInTheForm: function(updatedForm, currentForm) {
      for (var i = 0; i < updatedForm.length; i += 1) {
        var currentProperty = updatedForm[i].name;
        if (typeof currentForm[currentProperty] != "undefined") {
          if (updatedForm[i].value != currentForm[currentProperty]) {
            return true;
          }
        }
      }
      return false;
    },
    isThereAnyChangeInTheObject: function(current, original) {
      var isDifferent = false;
      $.each(original, function(index, key) {
        if (current.hasOwnProperty(index)) {
          if (typeof original[index] == "object") {
            $.each(original[index], function(secondIndex) {
              if (original[index][secondIndex] != current[index][secondIndex]) {
                isDifferent = true;
                return ;
              }
            });
          } else {
            if (original[index] != current[index]) {
              isDifferent = true;
              return ;
            }
          }
        }
      });
      return isDifferent;
    },
    populateIpSegments: function(selector, ip) {
      if (typeof ip !== undefined && ip != null && ip != "") {
        var ipSegs = ip.split(".");
        for (var i = 0; i < ipSegs.length; i++) {
          $(selector + ' :input[name="ip-seg-' + (i + 1) + '"]').val(ipSegs[i]);
        }
      }
    },
    getIpFromSegments: function(selector) {
      var ip = "";
      $(selector + " :input.ipSegment").each(function(index, input) {
        var value = $.trim($(input).val());
        if (value == "") {
          value = "0";
        }
        ip += value + ".";
      });
      ip = ip.substring(0, ip.length - 1);
      return ip;
    },
    initNumericInput: function(selector, opts) {
      var options = $.extend({
        valueRadix: 10,
        regExp: /[^0-9]/g
      }, opts);
      $(selector).on("keyup", ".number-input", function(event) {
        var $this = $(this),
            maxlength = parseInt($this.data("maxlength"), 10),
            max = parseInt($this.data("max"), 10),
            min = parseInt($this.data("min"), 10),
            oldvalue = this.value,
            newvalue = oldvalue.replace(options.regExp, ""),
            currentlength = newvalue.length;
        if (currentlength > maxlength)
          newvalue = newvalue.substring(currentlength - maxlength);
        newvalue = parseInt(newvalue, options.valueRadix);
        if (isNaN(newvalue))
          this.value = "";
        else {
          newvalue = newvalue > max ? max : newvalue < min ? min : newvalue;
          this.value = newvalue.toString(options.valueRadix);
        }
      }).on("blur", ".number-input", function(event) {
        var $this = $(this),
            val = $this.val(),
            minlength = parseInt($this.data("minlength")) || 0,
            diff = minlength - val.length;
        while (diff > 0) {
          val = 0 + val;
          diff -= 1;
        }
        $this.val(val);
      });
    },
    isNotEmpty: function(field) {
      if (field.val() != undefined && field.val().trim() != "") {
        return true;
      }
      return false;
    },
    convertArrayToObject: function(array) {
      if (array == null) {
        return null;
      } else {
        var data = {};
        for (var i = 0; i < array.length; i += 1) {
          data[array[i].name] = array[i].value;
        }
        return data;
      }
    }
  };
  module.exports = modalFormHelper;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/timeZone", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/dataMapper/boundPropertyMode", "lib/architecture/features", "lib/modemUI/localization"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var BoundPropertyMode = require("lib/architecture/dataMapper/boundPropertyMode");
  var Features = require("lib/architecture/features");
  var localization = require("lib/modemUI/localization");
  var MODEL_NAME = "timeZone";
  var ADMIN_USER_ID = 4;
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device",
    localTimeZone: {
      path: "./Time/LocalTimeZone",
      defaultValue: "",
      requiredFeatures: [Features.TimeZone],
      mode: BoundPropertyMode.read | BoundPropertyMode.write
    }
  });
  var TimeZoneModel = (function(_super) {
    __extends(TimeZoneModel, _super);
    function TimeZoneModel(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.ADMIN_USER_ID = ADMIN_USER_ID;
      _this.AVAILABLE_TIME_ZONES = {
        NEWFOUNDLAND: "NST3:30NDT,M3.2.0,M11.1.0",
        ATLANTIC: "AST4ADT,M3.2.0,M11.1.0",
        EASTERN: "EST5EDT,M3.2.0,M11.1.0",
        CENTRAL: "CST6CDT,M3.2.0,M11.1.0",
        MOUTAIN: "MST7MDT,M3.2.0,M11.1.0",
        PACIFIC: "PST8PDT,M3.2.0,M11.1.0"
      };
      _this.timePrototype = {localTimeZone: null};
      return _this;
    }
    TimeZoneModel.prototype.timeZoneName = function(timeZone) {
      var _name = null;
      $.each(this.AVAILABLE_TIME_ZONES, function(name, value) {
        if (timeZone == value) {
          _name = name;
        }
      });
      return _name;
    };
    TimeZoneModel.prototype.addTimeZonesToTheList = function(viewName, currentTimeZone) {
      var l10n = localization.getTranslationsForLanguage();
      var element = viewName;
      $.each(this.AVAILABLE_TIME_ZONES, function(val, text) {
        var displayString = null;
        switch (val) {
          case "EASTERN":
            {
              displayString = l10n.common.timeZones.easternTime;
              break;
            }
          case "ATLANTIC":
            {
              displayString = l10n.common.timeZones.atlanticTime;
              break;
            }
          case "NEWFOUNDLAND":
            {
              displayString = l10n.common.timeZones.newfoundlandTime;
              break;
            }
          case "CENTRAL":
            {
              displayString = l10n.common.timeZones.centralTime;
              break;
            }
          case "MOUTAIN":
            {
              displayString = l10n.common.timeZones.mountainTime;
              break;
            }
          case "PACIFIC":
            {
              displayString = l10n.common.timeZones.pacificTime;
              break;
            }
        }
        var isSelected = text === currentTimeZone;
        element.append($("<option></option>").html(displayString).val(text).attr("selected", isSelected));
      });
    };
    TimeZoneModel.prototype.getSingle = function(prototype) {
      return this.dataMapper.getSingle(this.modelName, prototype);
    };
    TimeZoneModel.prototype.update = function(obj) {
      return this.dataMapper.update(MODEL_NAME, obj);
    };
    TimeZoneModel.prototype.getAllTimeZones = function() {
      return this.AVAILABLE_TIME_ZONES;
    };
    return TimeZoneModel;
  }(Repository));
  var instance = new TimeZoneModel(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/mynetwork/managedevice", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/uiHelper", "lib/modemUI/modalFormHelper", "lib/modemUI/modalHelper", "lib/modemUI/utilities", "lib/modemUI/localization", "app/lib/popup/PopupHelper", "app/lib/activity/ActivityHelper", "app/lib/currentApplication", "lib/modemUI/template", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var uiHelper = require("lib/modemUI/uiHelper");
  var modalFormHelper = require("lib/modemUI/modalFormHelper");
  var modalHelper = require("lib/modemUI/modalHelper");
  var utilities = require("lib/modemUI/utilities");
  var formHelper = uiHelper.form;
  var localization = require("lib/modemUI/localization");
  var IpSubnetCalculator = window.IpSubnetCalculator;
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var ActivityHelper = require("app/lib/activity/ActivityHelper");
  var currentApplication = require("app/lib/currentApplication");
  var Template = require("lib/modemUI/template");
  Template.importTemplate("partials/popup/mynetwork/device-settings");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var infoConsole = consoles.info;
  var view = {
    path: "layout/popup/mynetwork/managedevice",
    parent: "#content"
  };
  controller.registerView(view);
  var CURRENT_URL = "mynetwork/device";
  var dhcpRanges = null;
  var device = null;
  var appContext = null;
  var originalContext = null;
  var MODEMPREFERENCES_URL = "modempreferences";
  var UNSAVED_DEVICE_DETAILS = "manage-device-unsaved-details";
  $.cookie(UNSAVED_DEVICE_DETAILS, null);
  view.activityHandler = ActivityHelper.pageActivityHandler();
  view.startActivity = function() {
    view.activityHandler.startActivity();
  };
  view.stopActivity = function() {
    view.activityHandler.stopActivity();
  };
  view.getTitle = function() {
    return $(".modalHeading .title h1");
  };
  view.getDeviceIcons = function() {
    return $("#deviceIcons");
  };
  view.getTemporaryOverrideCheckbox = function() {
    return $("input#temporaryOverride");
  };
  view.getModemPreferencesLink = function() {
    return $("#modemPreferencesLink");
  };
  view.getBlockPerSchedulePanel = function() {
    return $("#blockPerSchedulePanel");
  };
  view.handleModemPreferencesClick = function(event) {
    event.preventDefault();
    currentApplication().goToPage(MODEMPREFERENCES_URL, {previousUrl: CURRENT_URL});
  };
  view.handleDeviceIconClick = function() {
    var $thisIconList = $(this).parents(view.getDeviceIcons());
    var $thisIcon = $(this);
    var thisIconName = $thisIcon.attr("icon");
    $("li", $thisIconList).removeClass("selected");
    $thisIcon.addClass("selected");
    $thisIconList.attr("selectedIcon", thisIconName);
  };
  view.getHasDHCPReservation = function() {
    return $('input[name="hasDHCPReservation"]');
  };
  view.getIPNotAssignedSection = function() {
    return $(".ipNotAssigned");
  };
  view.handleHasDHCPReservationChange = function() {
    if (view.getHasDHCPReservation().filter(":checked").val().toLowerCase() == "false") {
      updateIPFieldsDisabledness(true);
    } else {
      updateIPFieldsDisabledness(false);
    }
  };
  view.getIPAssignedSection = function() {
    return $("#ipAssigned");
  };
  view.getIPAddress = function() {
    return $("#ipAddress input");
  };
  view.handleIPAddressBlur = function() {
    var ipAddress = view.getIPAddress();
    var ip_int = IpSubnetCalculator.toDecimal(uiHelper.getIpAddress(ipAddress)());
    if (ip_int > IpSubnetCalculator.toDecimal(dhcpRanges.rangeEnd)) {
      $(ipAddress).last().val(dhcpRanges.rangeEnd.split(".").slice(-1));
    } else if (ip_int < IpSubnetCalculator.toDecimal(dhcpRanges.rangeStart)) {
      $(ipAddress).last().val(dhcpRanges.rangeStart.split(".").slice(-1));
    }
  };
  view.getDeviceSettingsForm = function() {
    return $("form#deviceSettingsForm");
  };
  view.getCancelButton = function() {
    return $("#popup-overlay button#cancelManageDevice");
  };
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCancelClick = function(event) {
    event.preventDefault();
    view.popupHelper.close();
  };
  view.getSaveButton = function() {
    return $("#popup-overlay button#save");
  };
  view.handleSaveClick = function(event) {
    event.preventDefault();
    $.cookie(UNSAVED_DEVICE_DETAILS, null);
    formHelper.clearAllFieldFormMessages();
    var L10n = localization.getTranslationsForLanguage();
    var updatedDevice = view.getUpdatedDevice();
    view.startActivity();
    getAppContext().save(updatedDevice).then(function() {
      view.stopActivity();
      view.updateSaveState();
      modalHelper.modalSuccessError([L10n.validation.save_success], modalHelper.TYPES.SUCCESS);
    }).fail(function(err) {
      view.stopActivity();
      if (err.code == utilities.errors.SAVE_ERROR || err.code == utilities.errors.SAVE_INCOMPLETE) {
        modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
      }
      if (err.validationErrors && err.validationErrors.length > 0) {
        var validationMap = formHelper.generateValidationFieldMap(err.validationErrors, {
          ip: "ip-error",
          alias: "alias",
          deviceIcon: "deviceIcon",
          ipType: "ipType"
        }, {});
        formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
      }
    });
  };
  view.getUpdatedDevice = function() {
    var deviceSettingsArray = getDeviceSettingsFormArray();
    deviceSettingsArray.push({
      name: "iconURL",
      value: view.getDeviceIcons().find(".selected").attr("icon")
    });
    var updatedDevice = modalFormHelper.convertArrayToObject(deviceSettingsArray);
    updatedDevice.hasDHCPReservation = updatedDevice.hasDHCPReservation == "true";
    updatedDevice.isIpChanged = device.ip != updatedDevice.ip || device.hasDHCPReservation != updatedDevice.hasDHCPReservation;
    updatedDevice.isGuest = device.isGuest;
    updatedDevice.uid = device.uid;
    updatedDevice.mac = device.mac;
    return updatedDevice;
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.popupHelper = new PopupHelper(view, data);
    dhcpRanges = data.contextData.dhcpRanges;
    device = data.contextData.device;
    appContext = data.appContext;
    originalContext = data.contextData.originalContext;
    view.getDeviceIcons().on("click", "li", view.handleDeviceIconClick);
    view.getHasDHCPReservation().change(view.handleHasDHCPReservationChange);
    view.getIPAddress().on("blur", view.handleIPAddressBlur);
    view.getModemPreferencesLink().click(view.handleModemPreferencesClick);
    view.getCancelButton().click(view.handleCancelClick);
    view.getCloseButton().unbind("click").click(view.handleCancelClick);
    view.getSaveButton().click(view.handleSaveClick);
    if (!data.contextData.isUSB) {
      uiHelper.initNumericInput("#ipAddress");
      view.handleHasDHCPReservationChange();
      modalFormHelper.populateIpSegments("#ipAddress", device.ip);
      if (device.isFibeTVReceiver) {
        disableIPSelection();
      }
    }
    selectDeviceIcon(device);
    if (device.addressSource != "DHCP") {
      view.getIPAssignedSection().show();
      view.getIPNotAssignedSection().remove();
      view.getIPAddress().prop("disabled", true);
    } else {
      view.getIPAssignedSection().remove();
    }
    if ($.cookie(UNSAVED_DEVICE_DETAILS)) {
      setTimeout(function() {
        $("input#formHasChanged").keyup().data("initialValue", "").keyup();
      }, 500);
      $.cookie(UNSAVED_DEVICE_DETAILS, null);
    }
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  function getAppContext() {
    return appContext;
  }
  function updateIPFieldsDisabledness(isShow) {
    $(".ipSegment.toEnable").attr("disabled", isShow);
  }
  function disableIPSelection() {
    view.getIPAddress().attr("disabled", true);
    view.getHasDHCPReservation().attr("disabled", true);
  }
  function selectDeviceIcon(device) {
    var icon = $("#deviceIcons .deviceIcon[icon='" + device.iconURL + "']");
    if (icon.length == 0) {
      icon = $(".deviceIcon.unknownDevice");
    }
    icon.addClass("selected");
    view.getDeviceIcons().attr("selectedIcon", icon.attr("icon"));
  }
  function getDeviceSettingsFormArray() {
    var deviceSettingsArray = view.getDeviceSettingsForm().serializeArray();
    deviceSettingsArray.push({
      name: "ip",
      value: modalFormHelper.getIpFromSegments("#ipAddress")
    });
    return deviceSettingsArray;
  }
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/passpointState", ["lib/architecture/repository", "lib/architecture/dataMapper"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  exports.__esModule = true;
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var MODEL_NAME = "passpoint-state";
  dataMapper.registerModelMapping(MODEL_NAME, {
    passpointEnabled: {
      path: "Device/Services/BellNetworkCfg/Passpoint/Enable",
      defaultValue: false
    },
    displayInUI: {
      path: "Device/Services/BellNetworkCfg/Passpoint/DisplayInUI",
      defaultValue: false
    }
  });
  var PasspointStateRepository = (function(_super) {
    __extends(PasspointStateRepository, _super);
    function PasspointStateRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {
        passpointEnabled: null,
        displayInUI: null
      };
      return _this;
    }
    PasspointStateRepository.prototype.getSingle = function(prototype) {
      if (prototype === void 0) {
        prototype = this.advancedPrototype;
      }
      return this.dataMapper.getSingle(this.modelName, prototype);
    };
    PasspointStateRepository.prototype.update = function(obj) {
      return this.dataMapper.update(this.modelName, obj);
    };
    PasspointStateRepository.prototype.validate = function(obj) {
      return this.dataMapper.validate(this.modelName, obj);
    };
    return PasspointStateRepository;
  }(Repository));
  var instance = new PasspointStateRepository(dataMapper);
  exports["default"] = instance;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/advancedtools", ["lib/wrapper/jquery", "lib/modemUI/controller", "app/lib/popup/PopupHelper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/advancedtools/advancedtools",
    parent: "#content"
  };
  controller.registerView(view);
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCloseButtonClick = function(event) {
    view.popupHelper.redirect();
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.popupHelper = new PopupHelper(view, data);
    view.getCloseButton().unbind("click").click(view.handleCloseButtonClick);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/networking", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/modalHelper", "lib/modemUI/localization", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var modalHelper = require("lib/modemUI/modalHelper");
  var localization = require("lib/modemUI/localization");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/advancedtools/networking",
    parent: "#networking"
  };
  controller.registerView(view);
  var appContext = null;
  view.getUpnpOnOffToggle = function() {
    return $("#upnpContainer .onOffToggle");
  };
  view.getDlnaOnOffToggle = function() {
    return $("#dlnaContainer .onOffToggle");
  };
  view.getIPV6OnOffToggle = function() {
    return $("#ipv6Container .onOffToggle");
  };
  view.getSipAlgOnOffToggle = function() {
    return $("#sipAlgContainer .onOffToggle");
  };
  view.getPasspointOnOffToggle = function() {
    return $("#passpointContainer .onOffToggle");
  };
  view.handleUpnpOnOffToggleClick = function() {
    var $thisToggle = $(this);
    var currentState = $thisToggle.attr("state");
    var upnp = {upnpEnabled: currentState == "on" ? false : true};
    getAppContext().saveUpnpStatus(upnp).done(function() {
      updateToggle(upnp.upnpEnabled, view.getUpnpOnOffToggle());
    });
  };
  view.handleDlnaOnOffToggleClick = function() {
    var $thisToggle = $(this);
    var currentState = $thisToggle.attr("state");
    var dlna = {dlnaEnabled: currentState == "on" ? false : true};
    getAppContext().saveDlnaStatus(dlna).done(function() {
      updateToggle(dlna.dlnaEnabled, view.getDlnaOnOffToggle());
    });
  };
  view.handleIPV6OnOffToggleClick = function() {
    var $thisToggle = $(this);
    var currentState = $thisToggle.attr("state");
    var ipv6 = {enabled: currentState == "on" ? false : true};
    getAppContext().saveIPv6Status(ipv6).done(function() {
      updateToggle(ipv6.enabled, view.getIPV6OnOffToggle());
    });
  };
  view.handleSipAlgOnOffToggleClick = function() {
    var $thisToggle = $(this);
    var currentToggleState = $thisToggle.attr("state");
    var L10n = localization.getTranslationsForLanguage();
    var newSipAlgState = {algEnabled: currentToggleState == "on" ? false : true};
    getAppContext().saveSipAlgState(newSipAlgState).then(function() {
      updateToggle(newSipAlgState.algEnabled, view.getSipAlgOnOffToggle());
    }).fail(function() {
      modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
    });
  };
  view.handlePassPointOnOffToggleClick = function() {
    var $thisToggle = $(this);
    var currentToggleState = $thisToggle.attr("state");
    var L10n = localization.getTranslationsForLanguage();
    var newPasspointState = {passpointEnabled: currentToggleState == "on" ? false : true};
    getAppContext().savePasspointState(newPasspointState).then(function() {
      updateToggle(newPasspointState.passpointEnabled, view.getPasspointOnOffToggle());
    }).fail(function() {
      modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
    });
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    appContext = data.appContext;
    var upnp = data.contextData.upnp;
    var dlna = data.contextData.dlna;
    var ipv6 = data.contextData.ipv6;
    var isIPv6Allowed = data.contextData.isIPv6Allowed;
    var sipAlgState = data.contextData.sipAlgState;
    var passpointState = data.contextData.passpointState;
    var isPasspointEnable = data.contextData.isPasspointEnable;
    var displayPasspoint = passpointState.displayInUI;
    var passpointAllowed = displayPasspoint && isPasspointEnable;
    view.getDlnaOnOffToggle().click(view.handleDlnaOnOffToggleClick);
    view.getUpnpOnOffToggle().click(view.handleUpnpOnOffToggleClick);
    updateToggle(dlna.dlnaEnabled, view.getDlnaOnOffToggle());
    updateToggle(upnp.upnpEnabled, view.getUpnpOnOffToggle());
    if (isIPv6Allowed) {
      view.getIPV6OnOffToggle().click(view.handleIPV6OnOffToggleClick);
      updateToggle(ipv6.enabled, view.getIPV6OnOffToggle());
    }
    view.getSipAlgOnOffToggle().click(view.handleSipAlgOnOffToggleClick);
    updateToggle(sipAlgState.algEnabled, view.getSipAlgOnOffToggle());
    if (passpointAllowed) {
      var passpointToggle = view.getPasspointOnOffToggle();
      passpointToggle.click(view.handlePassPointOnOffToggleClick);
      updateToggle(passpointState.passpointEnabled, passpointToggle);
      if (isPasspointEnable) {
        passpointToggle[0].classList.remove("ui-disabled");
      } else {
        passpointToggle[0].classList.add("ui-disabled");
      }
    }
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  function getAppContext() {
    return appContext;
  }
  function updateToggle(enabled, toggle) {
    toggle.attr("state", enabled ? "on" : "off");
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/wifi", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/advancedtools/wifi",
    parent: "#wifi"
  };
  controller.registerView(view);
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/modem", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var infoConsole = consoles.info;
  var view = {
    path: "layout/popup/advancedtools/modem",
    parent: "#modem"
  };
  controller.registerView(view);
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/tools", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/advancedtools/tools",
    parent: "#tools"
  };
  controller.registerView(view);
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/upnp", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var MODEL_NAME = "upnp";
  dataMapper.registerModelMapping(MODEL_NAME, {upnpEnabled: {
      path: "Device/UPnP/Device/UPnPIGD",
      defaultValue: false
    }});
  var UpnpRepository = (function(_super) {
    __extends(UpnpRepository, _super);
    function UpnpRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {upnpEnabled: null};
      return _this;
    }
    UpnpRepository.prototype.getSingle = function(prototype) {
      return this.dataMapper.getSingle(this.modelName, prototype);
    };
    UpnpRepository.prototype.update = function(obj) {
      return this.dataMapper.update(this.modelName, obj);
    };
    UpnpRepository.prototype.validate = function(obj) {
      return this.dataMapper.validate(this.modelName, obj);
    };
    return UpnpRepository;
  }(Repository));
  var instance = new UpnpRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/dlna", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var MODEL_NAME = "dlna";
  dataMapper.registerModelMapping(MODEL_NAME, {dlnaEnabled: {
      path: "Device/UPnP/Device/UPnPMediaServer",
      defaultValue: false
    }});
  var DlnaRepository = (function(_super) {
    __extends(DlnaRepository, _super);
    function DlnaRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {dlnaEnabled: null};
      return _this;
    }
    DlnaRepository.prototype.getSingle = function(prototype) {
      return this.dataMapper.getSingle(this.modelName, prototype);
    };
    DlnaRepository.prototype.update = function(obj) {
      return this.dataMapper.update(this.modelName, obj);
    };
    DlnaRepository.prototype.validate = function(obj) {
      return this.dataMapper.validate(this.modelName, obj);
    };
    return DlnaRepository;
  }(Repository));
  var instance = new DlnaRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/sipAlgState", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  exports.__esModule = true;
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var infoConsole = consoles.info,
      errorConsole = consoles.error,
      warningConsole = consoles.warning;
  var console = infoConsole;
  var MODEL_NAME = "sip-alg-state";
  dataMapper.registerModelMapping(MODEL_NAME, {algEnabled: {
      path: "Device/NAT/X_SAGEMCOM_SIPALGEnable",
      defaultValue: false
    }});
  var SipAlgStateRepository = (function(_super) {
    __extends(SipAlgStateRepository, _super);
    function SipAlgStateRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {algEnabled: null};
      return _this;
    }
    SipAlgStateRepository.prototype.getSingle = function(prototype) {
      if (prototype === void 0) {
        prototype = this.advancedPrototype;
      }
      return this.dataMapper.getSingle(this.modelName, prototype);
    };
    SipAlgStateRepository.prototype.update = function(obj) {
      return this.dataMapper.update(this.modelName, obj);
    };
    SipAlgStateRepository.prototype.validate = function(obj) {
      return this.dataMapper.validate(this.modelName, obj);
    };
    return SipAlgStateRepository;
  }(Repository));
  exports.sipAlgStateRepository = new SipAlgStateRepository(dataMapper);
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/wifi/isMacFilteringDevice", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  function isMacFilteringDevice(device) {
    return device.isWiFi && !device.isFibeTVReceiver && !device.isVAP && device.status;
  }
  exports.isMacFilteringDevice = isMacFilteringDevice;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/wifi/macfiltering", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/uiHelper", "lib/modemUI/modalHelper", "lib/modemUI/utilities", "lib/modemUI/tableHelper", "app/lib/popup/PopupHelper", "lib/architecture/capability/formatValidator", "app/lib/activity/ActivityHelper", "lib/modemUI/template", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var uiHelper = require("lib/modemUI/uiHelper");
  var formHelper = uiHelper.form;
  var modalHelper = require("lib/modemUI/modalHelper");
  var utilities = require("lib/modemUI/utilities");
  var tableHelper = require("lib/modemUI/tableHelper");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var formatValidator = require("lib/architecture/capability/formatValidator");
  var ActivityHelper = require("app/lib/activity/ActivityHelper");
  var Template = require("lib/modemUI/template");
  Template.importTemplate("partials/popup/advancedtools/wifi/macfiltering-device-list");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  console = infoConsole = window.console;
  var DEVICE_SELECTED_TEMPLATE = "partials/popup/advancedtools/wifi/macfiltering-device-list";
  var appContext = null;
  var filteredMacs = [];
  var view = {
    path: "layout/popup/advancedtools/wifi/macfiltering",
    parent: "#content"
  };
  controller.registerView(view);
  view.activityHandler = ActivityHelper.pageActivityHandler();
  view.startActivity = function() {
    view.activityHandler.startActivity();
  };
  view.stopActivity = function() {
    view.activityHandler.stopActivity();
  };
  view.isMacFilteringEnabled = function() {
    return getAppContext().isMacFilteringEnabled();
  };
  view.doNothing = function() {};
  view.isWpsEnabled = function() {
    return getAppContext().isWpsEnabled();
  };
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.getOverlay = function() {
    return $(".overlay");
  };
  view.getHideDevice = function() {
    return $("#hideDevice");
  };
  view.getAllowedDevicesList = function() {
    return $("#allowedDevices .deviceList");
  };
  view.getOnOffToggle = function() {
    return $("#MACFiltering-Settings .onOffToggle");
  };
  view.getAllDevicesList = function() {
    return $("#allDevices .deviceList");
  };
  view.getMacAddressField = function() {
    return $("#macAddressField");
  };
  view.getAddManuallyButton = function() {
    return $("#addDeviceManually");
  };
  view.getCancelButton = function() {
    return $("#cancelMacFilteringSettings");
  };
  view.getSaveButton = function() {
    return $("#save");
  };
  view.handleOnOffToggleClick = function() {
    var $thisToggle = $(this);
    var currentState = $thisToggle.attr("state") == "on" ? false : true;
    if (view.isWpsEnabled() && currentState) {
      var L10n = localization.getTranslationsForLanguage();
      modalHelper.modalConfirm([L10n.advanced_wifi.mac_filtering_and_wps, L10n.advanced_wifi.turn_off_wps], function() {
        updateToggle(currentState);
      }, function() {});
    } else {
      updateToggle(currentState);
    }
  };
  view.handleAllowedDevicesClick = function() {
    var $thisDevice = $(this);
    $thisDevice.remove();
  };
  view.handleAllDevicesClick = function() {
    var $thisDevice = $(this);
    var thisDeviceMAC = $thisDevice.attr("deviceMAC");
    addMacAddress(thisDeviceMAC);
  };
  view.handleMacAddressFieldKeyUp = function(e) {
    var value = $(this).val();
    var disabled = true;
    if (value.length > 0) {
      disabled = false;
    }
    view.getAddManuallyButton().attr("disabled", disabled);
  };
  view.handleAddManuallyClick = function(e) {
    e.preventDefault();
    if (!$(this).is("disabled")) {
      var mac = $.trim(view.getMacAddressField().val());
      formHelper.clearAllFieldFormMessages();
      if (mac == "" || !formatValidator.mac.pattern.test(mac)) {
        var L10n = localization.getTranslationsForLanguage();
        var validationMap = formHelper.generateValidationFieldMap([{
          fieldName: "mac",
          validationType: "custom"
        }], {mac: "manual-mac-address"}, {messageOverrides: {mac: {custom: L10n.validation.format_mac}}});
        formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
      } else {
        addMacAddress(mac);
        view.getMacAddressField().val("");
      }
    }
  };
  view.handleCancelButtonClick = function(event) {
    event.preventDefault();
    view.popupHelper.close();
  };
  view.handleSaveButtonClick = function(event) {
    event.preventDefault();
    view.startActivity();
    var L10n = localization.getTranslationsForLanguage();
    var enabled = view.getOnOffToggle().attr("state") === "on";
    var macAddresses = [];
    view.getAllowedDevicesList().find(".device").each(function(index, device) {
      macAddresses.push($(device).attr("deviceMAC"));
    });
    getAppContext().saveMACFiltering(enabled, macAddresses).then(function(result) {
      filteredMacs = macAddresses;
      modalHelper.modalSuccessError([L10n.validation.save_success], modalHelper.TYPES.SUCCESS);
      view.updateSaveState();
      view.stopActivity();
    }).fail(function(err) {
      var msg = null;
      if (err.code === utilities.errors.SAVE_ERROR) {
        if (view.isMacFilteringEnabled()) {
          msg = L10n.validation.enable_general_failed.replace("%s", L10n.advanced_wifi.mac_filtering);
        } else {
          msg = L10n.validation.disable_general_failed.replace("%s", L10n.advanced_wifi.mac_filtering);
        }
      } else {
        msg = L10n.validation.save_failed;
      }
      view.stopActivity();
      modalHelper.modalSuccessError([msg], modalHelper.TYPES.ERROR);
    });
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    appContext = data.appContext;
    filteredMacs = data.contextData.filteredMacs;
    view.popupHelper = new PopupHelper(view, data);
    view.getAllowedDevicesList().on("click", ".device", view.handleAllowedDevicesClick);
    view.getAllDevicesList().on("click", ".device", view.handleAllDevicesClick);
    view.getMacAddressField().keyup(view.handleMacAddressFieldKeyUp);
    view.getAddManuallyButton().click(view.handleAddManuallyClick);
    view.getCancelButton().click(view.handleCancelButtonClick);
    view.getSaveButton().click(view.handleSaveButtonClick);
    view.getCloseButton().unbind("click").click(view.handleCancelButtonClick);
    updateToggle(view.isMacFilteringEnabled());
    addMacAddressList(filteredMacs);
    truncateDeviceNames();
    updateViewBasedOnPlumeState(data.contextData.isReducedControl);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  function getAppContext() {
    return appContext;
  }
  function truncateDeviceNames() {
    tableHelper.truncate(view.getDeviceList().find(".deviceName"));
    tableHelper.truncate(view.getAllowedDeviceList().find(".deviceName"));
  }
  view.getDeviceList = function() {
    return $("#allDevices");
  };
  view.getAllowedDeviceList = function() {
    return $("#allowedDevices");
  };
  function updateToggle(enabled) {
    if (enabled) {
      view.getOverlay().removeClass("disabled");
    } else {
      view.getOverlay().addClass("disabled");
    }
    view.getOnOffToggle().attr("state", enabled ? "on" : "off");
  }
  function updateViewBasedOnPlumeState(isReducedControl) {
    if (isReducedControl) {
      view.getOverlay().removeClass("disabled");
      view.getOnOffToggle().click(view.handleOnOffToggleClick);
    } else {
      view.getOverlay().addClass("disabled");
      view.getOnOffToggle().click(view.doNothing);
    }
  }
  function addMacAddressList(macAddresses) {
    $.each(macAddresses, function(index, macAddress) {
      if (view.getAllowedDevicesList().find("[deviceMAC = '" + macAddress + "']").length == 0) {
        var selectedDevice = view.getAllDevicesList().find("[deviceMAC='" + macAddress + "']");
        if (selectedDevice != null && selectedDevice.length > 0) {
          var $deviceClone = selectedDevice.clone();
          applySelectedDeviceCSSClass($deviceClone);
          view.getAllowedDevicesList().append($deviceClone);
        } else {
          view.getHideDevice().modemUI_loadTemplate(DEVICE_SELECTED_TEMPLATE, {
            L10n: localization.getTranslationsForLanguage(),
            displayName: localization.translate("device.unknown_device"),
            mac: macAddress,
            deviceIcon: "unknownDevice"
          });
          view.getAllowedDevicesList().append(view.getHideDevice().find(".device"));
          selectedDevice = view.getAllowedDevicesList().find("[deviceMAC='" + macAddress + "']");
          applySelectedDeviceCSSClass(selectedDevice);
        }
      }
    });
  }
  function addMacAddress(mac) {
    addMacAddressList([mac]);
  }
  function applySelectedDeviceCSSClass(device) {
    $(device).children(".deviceIcon").removeClass("deviceIcon").addClass("deviceIconSolid");
    $(device).children(".transferArrow").removeClass("transferArrow").addClass("removeXButton");
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/managewifi/pageBaseDef", ["lib/modemUI/controller"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var controller = require("lib/modemUI/controller");
  exports.pageBaseDef = {
    path: "managewifi",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "managewifi/managewifi-new"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "dashboard"
    }
  };
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/plume/plumeRepository", ["lib/architecture/modemUI/models/plume"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var repository = require("lib/architecture/modemUI/models/plume");
  exports.plumeRepository = repository;
  exports.fetchPlumeData = function(dataPrototype) {
    if (dataPrototype === void 0) {
      dataPrototype = exports.plumeRepository.fullPrototype;
    }
    return exports.plumeRepository.getSingle(dataPrototype);
  };
  exports.savePlumeData = function(data) {
    return exports.plumeRepository.update(data);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/managewifi/toSecurityModeSettings", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  exports.toSecurityModeSettings = function(_a) {
    var uid = _a.uid,
        securityMode = _a.securityMode;
    return {
      uid: uid,
      securityMode: securityMode
    };
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/popup/selectors", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  exports.MainContainer = "#popup-container";
  exports.CloseButton = "#closePopup";
  global.define = __define;
  return module.exports;
});

System.register("app/lib/popup/removeOverlay", ["lib/modemUI/backgroundOverlayHelper", "app/lib/popup/selectors"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var backgroundOverlayHelper = require("lib/modemUI/backgroundOverlayHelper");
  var selectors_1 = require("app/lib/popup/selectors");
  exports.removeOverlay = function(containerSelector) {
    if (containerSelector === void 0) {
      containerSelector = selectors_1.MainContainer;
    }
    return backgroundOverlayHelper.removeOverlay(containerSelector);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/popup/clearContents", ["lib/wrapper/jquery", "app/lib/popup/selectors"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var $ = require("lib/wrapper/jquery");
  var selectors_1 = require("app/lib/popup/selectors");
  exports.clearContents = function(containerSelector) {
    if (containerSelector === void 0) {
      containerSelector = selectors_1.MainContainer;
    }
    return $(containerSelector).empty();
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/popup/showNavigationConfirmation", ["lib/modemUI/modalHelper", "lib/architecture/localization/helper"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var modalHelper = require("lib/modemUI/modalHelper");
  var helper_1 = require("lib/architecture/localization/helper");
  var doNothing = function() {
    return undefined;
  };
  exports.showNavigationConfirmation = function(navigateHandler, cancelHandler) {
    if (cancelHandler === void 0) {
      cancelHandler = doNothing;
    }
    return modalHelper.modalConfirm([helper_1.translate('dashboard.confirm_cancel')], navigateHandler, cancelHandler);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/common/flexTabs/bindFlexTabs", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var CurrentClass = "current";
  var TabProperty = "tab";
  var TabSetContainerSelector = ".flex-tab-container";
  var TabSelector = ".flex-tab";
  var TabButtonSelector = ".flex-tab-button";
  var dataSelector = function(propertyName, value) {
    return "[data-" + propertyName + "=" + value + "]";
  };
  var selectTab = function(tabName, parentSelector) {
    $(TabSelector, parentSelector).removeClass(CurrentClass);
    $(TabSelector, parentSelector).filter(dataSelector(TabProperty, tabName)).addClass(CurrentClass);
  };
  var handleTabClick = function(_a) {
    var target = _a.target;
    var $tab = $(target);
    var $container = $tab.parents(TabSetContainerSelector);
    var tabName = $tab.data("tab");
    selectTab(tabName, $container);
  };
  exports.bindFlexTabs = function(initialTabName, parentSelector) {
    if (initialTabName)
      selectTab(initialTabName, parentSelector);
    $(TabButtonSelector, parentSelector).on("click", handleTabClick);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/managewifi/bindCancelButton", ["lib/wrapper/jquery"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var $ = require("lib/wrapper/jquery");
  var CancelButtonSelector = "#form-cancel";
  var cancelButton;
  exports.bindCancelButton = function(handler) {
    cancelButton = $(CancelButtonSelector).on("click", handler);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/ui/OnOffToggle", ["lib/wrapper/jquery", "js/bundled/events", "app/lib/consoles"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  exports.__esModule = true;
  var $ = require("lib/wrapper/jquery");
  var events_1 = require("js/bundled/events");
  var consoles_1 = require("app/lib/consoles");
  var TOGGLE_STATE_ATTR = "state";
  var TOGGLE_STATE_ON = "on";
  var TOGGLE_STATE_OFF = "off";
  var OnOffToggle = (function(_super) {
    __extends(OnOffToggle, _super);
    function OnOffToggle(selector, onValue, offValue) {
      if (onValue === void 0) {
        onValue = true;
      }
      if (offValue === void 0) {
        offValue = false;
      }
      var _this = _super.call(this) || this;
      _this.setToggleElement(selector);
      return _this;
    }
    OnOffToggle.prototype.getToggle = function() {
      if (!this.toggleElement) {
        consoles_1.errorConsole.error("No toggle element specified");
        throw new Error("No toggle element specified");
      }
      return this.toggleElement;
    };
    OnOffToggle.prototype.setToggleElement = function(selector) {
      this.toggleElement = $(selector);
      this.bindClickHandler();
    };
    OnOffToggle.prototype.bindClickHandler = function() {
      var self = this;
      this.getToggle().on("click", function() {
        self.toggleState();
      });
    };
    OnOffToggle.prototype.toggleState = function(suppressEvent) {
      if (suppressEvent === void 0) {
        suppressEvent = false;
      }
      return this.setState(!this.isOn(), suppressEvent);
    };
    OnOffToggle.prototype.toggleOn = function(suppressEvent) {
      if (suppressEvent === void 0) {
        suppressEvent = false;
      }
      return this.setState(true, suppressEvent);
    };
    OnOffToggle.prototype.toggleOff = function(suppressEvent) {
      if (suppressEvent === void 0) {
        suppressEvent = false;
      }
      return this.setState(false, suppressEvent);
    };
    OnOffToggle.prototype.setState = function(isOn, suppressEvent) {
      if (suppressEvent === void 0) {
        suppressEvent = false;
      }
      this.getToggle().attr(TOGGLE_STATE_ATTR, isOn ? TOGGLE_STATE_ON : TOGGLE_STATE_OFF);
      if (!suppressEvent) {
        this.emit("toggle", isOn);
      }
      return this;
    };
    OnOffToggle.prototype.syncState = function(isOn) {
      return this.setState(isOn, true);
    };
    OnOffToggle.prototype.getState = function() {
      return this.getToggle().attr(TOGGLE_STATE_ATTR) === TOGGLE_STATE_ON;
    };
    OnOffToggle.prototype.isOn = function() {
      return this.getState();
    };
    OnOffToggle.prototype.isOff = function() {
      return !this.isOn();
    };
    return OnOffToggle;
  }(events_1.EventEmitter));
  exports.OnOffToggle = OnOffToggle;
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/common/form/Overlay", ["lib/wrapper/jquery"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var $ = require("lib/wrapper/jquery");
  var OverlayClass = "with-overlay";
  exports.addOverlay = function(selector) {
    return $(selector).addClass(OverlayClass);
  };
  exports.removeOverlay = function(selector) {
    return $(selector).removeClass(OverlayClass);
  };
  exports.hasOverlay = function(selector) {
    return $(selector).hasClass(OverlayClass);
  };
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/wifi/helpers/cleanUndefined", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  exports.cleanUndefined = function(obj) {
    Object.keys(obj).forEach(function(key) {
      return obj[key] === undefined && delete obj[key];
    });
    return obj;
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/common/controller/reloadPage", ["lib/modemUI/controller"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var controller = require("lib/modemUI/controller");
  exports.reloadPage = function() {
    return controller.reloadCurrentAppContext();
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/managewifi/applySecurityModeSettings", ["app/lib/wifi/desktop/managewifi/formState"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __assign = (this && this.__assign) || Object.assign || function(t) {
    for (var s,
        i = 1,
        n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s)
        if (Object.prototype.hasOwnProperty.call(s, p))
          t[p] = s[p];
    }
    return t;
  };
  exports.__esModule = true;
  var formState_1 = require("app/lib/wifi/desktop/managewifi/formState");
  exports.applySecurityModeSettings = function(settings) {
    var securityModeSettings = getSecurityModeSettings(settings.uid);
    return __assign({}, settings, securityModeSettings);
  };
  var getSecurityModeSettings = function(searchUid) {
    return formState_1.formState.securityModeState.getState().filter(function(_a) {
      var uid = _a.uid;
      return uid === searchUid;
    }).pop() || {};
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/settings/enforcedClone/isEnforcedClone", ["app/lib/wifi/settings/enforcedClone/hasEnforcedMain"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var hasEnforcedMain_1 = require("app/lib/wifi/settings/enforcedClone/hasEnforcedMain");
  exports.isEnforcedClone = hasEnforcedMain_1.hasEnforcedMain;
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/common/form/WithUid", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  exports.includeByUid = function(uids) {
    return function(_a) {
      var uid = _a.uid;
      return uids.indexOf(uid) >= 0;
    };
  };
  exports.excludeByUid = function(uids) {
    return function(_a) {
      var uid = _a.uid;
      return uids.indexOf(uid) < 0;
    };
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/popup/goToPage", ["app/lib/currentApplication"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var currentApplication = require("app/lib/currentApplication");
  exports.goToPage = function(toUrl, fromUrl) {
    currentApplication().goToPage(toUrl);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/managewifi/viewDef", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  exports.viewDef = {
    path: "managewifi/managewifi-new",
    parent: "#content"
  };
  exports.viewHandlers = {
    appContextDidLoad: function(_event, data) {},
    appContextDidUnload: function() {}
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/advancedsettings/pageBaseDef", ["lib/modemUI/controller"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var controller = require("lib/modemUI/controller");
  exports.pageBaseDef = {
    path: "managewifi/advancedsettings",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "managewifi/advancedsettings-new"}]
      }]},
    parent: {
      base: "body",
      path: "managewifi",
      backUrl: "managewifi"
    }
  };
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/wifi/consoles", ["lib/architecture/ConsoleIdentifiers", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var ConsoleIdentifiers_1 = require("lib/architecture/ConsoleIdentifiers");
  var debug = require("lib/modemUI/debug");
  var consoles = debug.getConsoleCollection(ConsoleIdentifiers_1.WifiConsole);
  exports.console = consoles.info;
  exports.infoConsole = consoles.info;
  exports.errorConsole = consoles.error;
  exports.warningConsole = consoles.warning;
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/form/ChannelBandwidthValues", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var ChannelBandwidthValues;
  (function(ChannelBandwidthValues) {
    ChannelBandwidthValues["Auto"] = "AUTO";
    ChannelBandwidthValues["MHz20"] = "20MHZ";
    ChannelBandwidthValues["MHz40"] = "40MHZ";
    ChannelBandwidthValues["MHz80"] = "80MHZ";
    ChannelBandwidthValues["MHz160"] = "160MHZ";
    ChannelBandwidthValues["MHz320_1"] = "320MHZ_1";
    ChannelBandwidthValues["MHz320_2"] = "320MHZ_2";
  })(ChannelBandwidthValues = exports.ChannelBandwidthValues || (exports.ChannelBandwidthValues = {}));
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/settings/getOptionsForChannel", ["app/lib/wifi/settings/AdvancedNetworkSettings"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var AdvancedNetworkSettings_1 = require("app/lib/wifi/settings/AdvancedNetworkSettings");
  exports.getOptionsForChannel = function(availableChannels) {
    return [{
      value: AdvancedNetworkSettings_1.NetworkChannelAuto,
      label: "Auto"
    }].concat(availableChannels.split(",").map(channelToOption));
  };
  var channelToOption = function(channel) {
    var value = channel.trim();
    return {
      label: value,
      value: value
    };
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/advancedsettings/formState", ["app/lib/wifi/common/form/useSimpleState", "npm:underscore@1.8.3"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var useSimpleState_1 = require("app/lib/wifi/common/form/useSimpleState");
  var _ = require("npm:underscore@1.8.3");
  var formStateEventHandlers = [];
  exports.formState = {formInputState: useSimpleState_1.useSimpleState({})};
  exports.formStateArray = function() {
    return _.toArray(exports.formState);
  };
  exports.isFormStateChanged = function() {
    return exports.formStateArray().some(function(state) {
      return state.isStateChanged();
    });
  };
  exports.triggerFormStateChange = function() {
    formStateEventHandlers.forEach(function(handler) {
      return handler();
    });
  };
  exports.bindFormStateChangeHandler = function(handler) {
    formStateEventHandlers.push(function() {
      handler();
    });
  };
  exports.resetFormStateChangeHandlers = function() {
    formStateEventHandlers = [];
  };
  exports.initializeState = function(formData, _a) {
    exports.formState.formInputState = useSimpleState_1.useSimpleState(formData, exports.triggerFormStateChange);
  };
  exports.cleanupState = function() {
    exports.resetFormStateChangeHandlers();
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/advancedsettings/bindCancelButton", ["lib/wrapper/jquery"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var $ = require("lib/wrapper/jquery");
  var CancelButtonSelector = "#form-cancel";
  var cancelButton;
  exports.bindCancelButton = function(handler) {
    cancelButton = $(CancelButtonSelector).on("click", handler);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/settings/AdvancedNetworkUpdateSettings", ["lib/architecture/wifi/helpers/cleanUndefined", "app/lib/wifi/settings/BasicNetworkUpdateSettings", "app/lib/wifi/settings/AdvancedNetworkSettings"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __assign = (this && this.__assign) || Object.assign || function(t) {
    for (var s,
        i = 1,
        n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s)
        if (Object.prototype.hasOwnProperty.call(s, p))
          t[p] = s[p];
    }
    return t;
  };
  exports.__esModule = true;
  var cleanUndefined_1 = require("lib/architecture/wifi/helpers/cleanUndefined");
  var BasicNetworkUpdateSettings_1 = require("app/lib/wifi/settings/BasicNetworkUpdateSettings");
  var AdvancedNetworkSettings_1 = require("app/lib/wifi/settings/AdvancedNetworkSettings");
  exports.advancedUpdateToNetworkPrototype = function(update) {
    var securityMode = update.securityMode,
        selectedChannel = update.selectedChannel,
        channelBandwidth = update.channelBandwidth,
        transmitPower = update.transmitPower,
        broadcastSSID = update.broadcastSSID;
    var isAutoChannel = selectedChannel === AdvancedNetworkSettings_1.NetworkChannelAuto;
    return __assign({}, BasicNetworkUpdateSettings_1.basicUpdateToNetworkPrototype(update), cleanUndefined_1.cleanUndefined({
      securityMode: securityMode,
      networkChannel: isAutoChannel ? undefined : selectedChannel,
      networkChannelAuto: selectedChannel ? isAutoChannel : undefined,
      networkChannelBandwidth: channelBandwidth,
      transmitPower: transmitPower,
      broadcastSSID: Boolean(broadcastSSID)
    }));
  };
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/wifi/saveIsCommonPrimarySsid", ["lib/architecture/wifi/iCommonSsidPrototype", "lib/architecture/wifi/commonSsidRepository"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var iCommonSsidPrototype_1 = require("lib/architecture/wifi/iCommonSsidPrototype");
  var commonSsidRepository_1 = require("lib/architecture/wifi/commonSsidRepository");
  exports.saveIsCommonPrimarySsid = function(isEnabled) {
    return commonSsidRepository_1.saveCommonSsidData(iCommonSsidPrototype_1.prototypeFromBoolean(isEnabled));
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/form-new/bindSliderHandlers", ["lib/wrapper/jquery"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var $ = require("lib/wrapper/jquery");
  var noUiSlider = window.noUiSlider;
  var wNumb = window.wNumb;
  var SliderWrapperSelector = (".sliderWrapper");
  var SliderSelector = (".slider");
  var DisplaySpanSelector = (".sliderValue");
  var HiddenInputSelector = (".hiddenSliderValue");
  exports.bindSliderHandlers = function() {
    $(SliderSelector, SliderWrapperSelector).each(function(_index, element) {
      var $slider = $(element);
      var slider = $slider[0];
      var $wrapper = $slider.closest(SliderWrapperSelector);
      var $displaySpan = $wrapper.find(DisplaySpanSelector);
      var $hiddenInput = $wrapper.find(HiddenInputSelector);
      noUiSlider.create(slider, {
        start: [50],
        step: 10,
        range: {
          min: [10],
          max: [100]
        },
        format: wNumb({decimals: 0})
      });
      slider.noUiSlider.set($hiddenInput.val());
      slider.noUiSlider.on("slide", function(values, handle) {
        var power = values[handle];
        $displaySpan.text(power);
        $hiddenInput.val(power);
        $hiddenInput.trigger("input");
      });
    });
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/advancedsettings/bindSecurityModeSelect", ["lib/wrapper/jquery", "lib/architecture/wifi/helpers/getPasswordHint", "lib/architecture/wifi/helpers/SecurityMode/doesSecurityModeRequirePassword"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var $ = require("lib/wrapper/jquery");
  var getPasswordHint_1 = require("lib/architecture/wifi/helpers/getPasswordHint");
  var doesSecurityModeRequirePassword_1 = require("lib/architecture/wifi/helpers/SecurityMode/doesSecurityModeRequirePassword");
  var PanelSelector = ".wireless-panel-content";
  var SecurityModeContainerSelector = "[data-field='securityMode']";
  var PasswordSelector = "[data-field='password'] input";
  var PasswordHintSelector = ".caption";
  var PasswordCache = "cached";
  exports.bindSecurityModeSelect = function() {
    $("select", SecurityModeContainerSelector).on("input", exports.handleSecurityModeChanged).each(synchronizePasswordDisabledState);
  };
  exports.handleSecurityModeChanged = function(_a) {
    var target = _a.target;
    var $select = $(target);
    var securityMode = $select.val();
    var isPasswordRequired = doesSecurityModeRequirePassword_1.doesSecurityModeRequirePassword(securityMode);
    if (isPasswordRequired) {
      restorePasswordIfCached(target);
    } else {
      cacheAndClearPassword(target);
    }
    disablePasswordIfNotRequired(target, isPasswordRequired);
    updatePasswordHint(target, securityMode);
  };
  var synchronizePasswordDisabledState = function(_index, target) {
    disablePasswordIfNotRequired(target, doesSecurityModeRequirePassword_1.doesSecurityModeRequirePassword(getSecurityMode(target)));
  };
  var getSecurityMode = function(target) {
    return $(target).val();
  };
  var cacheAndClearPassword = function(target) {
    var $password = getPasswordInput(target);
    var currPassword = $password.val();
    if (currPassword) {
      $password.data(PasswordCache, currPassword);
      $password.val("");
    }
  };
  var restorePasswordIfCached = function(target) {
    var $password = getPasswordInput(target);
    var prevPassword = $password.data(PasswordCache);
    if (prevPassword) {
      $password.val(prevPassword);
      $password.data(PasswordCache, "");
    }
  };
  var disablePasswordIfNotRequired = function(target, isRequired) {
    getPasswordInput(target).prop("disabled", !isRequired);
  };
  var getPasswordInput = function(target) {
    return $(target).closest(PanelSelector).find(PasswordSelector);
  };
  var updatePasswordHint = function(target, securityMode) {
    $(target).parent().find(PasswordHintSelector).text(getPasswordHint_1.getPasswordHint(securityMode));
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/advancedsettings/SettingsPanel", ["app/lib/wifi/common/form/Overlay"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var Overlay_1 = require("app/lib/wifi/common/form/Overlay");
  var SettingsPanel;
  (function(SettingsPanel) {
    SettingsPanel["All"] = "all";
    SettingsPanel["Authentication"] = "authentication";
    SettingsPanel["Radio"] = "radio";
  })(SettingsPanel = exports.SettingsPanel || (exports.SettingsPanel = {}));
  exports.setPanelOverlay = function(panelId, isVisible) {
    return isVisible ? exports.addPanelOverlay(panelId) : exports.removePanelOverlay(panelId);
  };
  exports.addPanelOverlay = function(panelId) {
    return Overlay_1.addOverlay(exports.getPanelSelector(panelId));
  };
  exports.removePanelOverlay = function(panelId) {
    return Overlay_1.removeOverlay(exports.getPanelSelector(panelId));
  };
  exports.panelHasOverlay = function(panelId) {
    return Overlay_1.hasOverlay(exports.getPanelSelector(panelId));
  };
  exports.getPanelSelector = function(panelId) {
    return "#" + exports.getPanelElementId(panelId);
  };
  exports.getPanelElementId = function(_a) {
    var uid = _a.uid,
        _b = _a.panel,
        panel = _b === void 0 ? SettingsPanel.All : _b;
    return "settings-" + panel + "-" + uid;
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/settings/enforcedClone/getManageablePrimarySsids", ["lib/architecture/wifi/helpers/networkIds", "app/lib/wifi/settings/enforcedClone/isManageablePrimarySsid"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var networkIds_1 = require("lib/architecture/wifi/helpers/networkIds");
  var isManageablePrimarySsid_1 = require("app/lib/wifi/settings/enforcedClone/isManageablePrimarySsid");
  exports.getManageablePrimarySsids = function() {
    return networkIds_1.getPrimaryNetworkIds().filter(isManageablePrimarySsid_1.isManageablePrimarySsid);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/common/form/pushValueToInput", ["npm:underscore@1.8.3", "app/lib/wifi/common/form/bindFormInputs"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var underscore_1 = require("npm:underscore@1.8.3");
  var bindFormInputs_1 = require("app/lib/wifi/common/form/bindFormInputs");
  exports.pushValueToInput = function(target, value) {
    if (bindFormInputs_1.isCheckbox(target)) {
      $(target).prop("checked", !underscore_1.isEmpty(value));
    } else if (bindFormInputs_1.isSelect(target)) {
      if (bindFormInputs_1.isSelectOption(target, value)) {
        $(target).val(value);
      }
    } else {
      $(target).val(value);
    }
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/common/form/getArrayInputDetails", ["app/lib/wifi/common/form/bindFormInputs", "app/lib/wifi/common/form/ArrayFieldParser"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var bindFormInputs_1 = require("app/lib/wifi/common/form/bindFormInputs");
  var ArrayFieldParser_1 = require("app/lib/wifi/common/form/ArrayFieldParser");
  exports.getArrayInputDetails = function(target) {
    var name = bindFormInputs_1.getInputName(target);
    var value = bindFormInputs_1.getInputValue(target);
    var _a = ArrayFieldParser_1.parseArrayFieldName(name),
        uid = _a.uid,
        fieldName = _a.fieldName;
    return {
      uid: uid,
      fieldName: fieldName,
      value: value
    };
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/settings/enforcedClone/getMainToCloneMapping", ["lib/architecture/wifi/helpers/networkIds", "app/lib/wifi/settings/enforcedClone/getEnforcedMain"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var networkIds_1 = require("lib/architecture/wifi/helpers/networkIds");
  var getEnforcedMain_1 = require("app/lib/wifi/settings/enforcedClone/getEnforcedMain");
  exports.getMainToCloneMapping = function() {
    var map = {};
    networkIds_1.getPrimaryNetworkIds().forEach(function(cloneId) {
      var mainId = getEnforcedMain_1.getEnforcedMain(cloneId);
      if (mainId)
        map[mainId] = cloneId;
    });
    return map;
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/form-new/getInputProperty", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  exports.getInputProperty = function(selector) {
    return $(selector).data("property");
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/common/form/EmptyUid", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  exports.EmptyUid = NaN;
  exports.isEmptyUid = function(uid) {
    return isNaN(uid);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/settings/enforcedClone/getUnmanageablePrimarySsids", ["npm:underscore@1.8.3", "lib/architecture/wifi/helpers/networkIds", "app/lib/wifi/settings/enforcedClone/getManageablePrimarySsids"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var underscore_1 = require("npm:underscore@1.8.3");
  var networkIds_1 = require("lib/architecture/wifi/helpers/networkIds");
  var getManageablePrimarySsids_1 = require("app/lib/wifi/settings/enforcedClone/getManageablePrimarySsids");
  exports.getUnmanageablePrimarySsids = function() {
    var primaryIds = networkIds_1.getPrimaryNetworkIds();
    var managedIds = getManageablePrimarySsids_1.getManageablePrimarySsids();
    return underscore_1.difference(primaryIds, managedIds);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/advancedsettings/viewDef", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  exports.viewDef = {
    path: "managewifi/advancedsettings-new",
    parent: "#content"
  };
  exports.viewHandlers = {
    appContextDidLoad: function(_event, data) {},
    appContextDidUnload: function() {}
  };
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/portForwarding", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/capability/requiredValidator", "lib/architecture/capability/maxLengthValidator", "lib/architecture/capability/minValueValidator", "lib/architecture/capability/maxValueValidator", "lib/architecture/capability/formatValidator"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var RequiredValidator = require("lib/architecture/capability/requiredValidator");
  var MaxLengthValidator = require("lib/architecture/capability/maxLengthValidator");
  var MinValueValidator = require("lib/architecture/capability/minValueValidator");
  var MaxValueValidator = require("lib/architecture/capability/maxValueValidator");
  var FormatValidator = require("lib/architecture/capability/formatValidator");
  var MODEL_NAME = "portForwarding";
  var PORT_RANGE_MAX = 65535;
  var PORT_RANGE_MIN = 1;
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device/NAT/PortMappings/PortMapping",
    name: {
      path: "./Description",
      defaultValue: ""
    },
    enabledStatus: {
      path: "./Enable",
      defaultValue: false
    },
    _protocol: {
      path: "./Protocol",
      defaultValue: ""
    },
    internalport: {
      path: "./InternalPort",
      defaultValue: ""
    },
    externalport: {
      path: "./ExternalPort",
      defaultValue: ""
    },
    _externalportendrange: {
      path: "./ExternalPortEndRange",
      defaultValue: 0
    },
    localIP: {
      path: "./InternalClient",
      defaultValue: ""
    },
    alias: {
      path: "./Alias",
      defaultValue: ""
    },
    service: {
      path: "./Service",
      defaultValue: ""
    },
    creator: {
      path: "./Creator",
      defaultValue: ""
    },
    getProtocol: function() {
      return this._protocol == "BOTH" ? "both" : this._protocol;
    },
    setProtocol: function(value) {
      this._protocol = value == "both" ? "BOTH" : value;
    },
    getExternalportendrange: function() {
      return this.hasExternalportendrange() ? this._externalportendrange : "";
    },
    setExternalportendrange: function(value) {
      this._externalportendrange = value;
    },
    getInternalportendrange: function() {
      if (this.hasExternalportendrange()) {
        return parseInt(this.internalport) + parseInt(this._externalportendrange) - parseInt(this.externalport);
      }
      return null;
    },
    hasExternalportendrange: function() {
      return this._externalportendrange != "0" && this._externalportendrange != "";
    },
    validate: function(appender) {
      this.validateName(appender);
      this.validateInternalPort(appender);
      this.validateExternalPort(appender);
      this.validateExternalportendrange(appender);
      this.validateLocalIp(appender);
    },
    validateName: function(appender) {
      new RequiredValidator(appender).validate(this.name, "name");
      new MaxLengthValidator(appender, 64).validate(this.name, "name");
    },
    validateInternalPort: function(appender) {
      new MinValueValidator(appender, PORT_RANGE_MIN).validate(this.internalport, "internalport");
      new MaxValueValidator(appender, PORT_RANGE_MAX).validate(this.internalport, "internalport");
    },
    validateExternalPort: function(appender) {
      if (this.hasExternalportendrange()) {
        new MinValueValidator(appender, PORT_RANGE_MIN).validate(this._externalportendrange, "externalportendrange");
        new MaxValueValidator(appender, PORT_RANGE_MAX).validate(this._externalportendrange, "externalportendrange");
        if (this.isValidPortRange(this._externalportendrange) && this.isValidPortRange(this.externalport)) {
          if (Number(this.externalport) > Number(this._externalportendrange)) {
            appender.append({
              fieldName: "externalport",
              validationType: "freeform",
              validationParam: undefined,
              message: "external port must be greater than or equal to port range"
            });
          }
        }
      }
      new MinValueValidator(appender, PORT_RANGE_MIN).validate(this.externalport, "externalport");
      new MaxValueValidator(appender, PORT_RANGE_MAX).validate(this.externalport, "externalport");
    },
    validateExternalportendrange: function(appender) {
      if (this.isValidPortRange(this._externalportendrange) && this.isValidPortRange(this.externalport) && this.isValidPortRange(this.internalport)) {
        var externalPort = Number(this._externalportendrange) - Number(this.externalport);
        var limit = PORT_RANGE_MAX - Number(this.internalport);
        new MaxValueValidator(appender, limit).validate(externalPort, "externalportendrange_custom");
      }
    },
    validateLocalIp: function(appender) {
      new RequiredValidator(appender).validate(this.localIP, "localIP");
      new FormatValidator(appender, FormatValidator.IPv4).validate(this.localIP, "localIP");
    },
    isValidPortRange: function(port) {
      return port >= PORT_RANGE_MIN && port <= PORT_RANGE_MAX;
    }
  });
  var PortForwardingRepository = (function(_super) {
    __extends(PortForwardingRepository, _super);
    function PortForwardingRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {
        uid: null,
        name: null,
        enabledStatus: null,
        protocol: null,
        internalport: null,
        externalport: null,
        externalportendrange: null,
        internalportendrange: null,
        localIP: null,
        alias: null,
        service: null,
        creator: null
      };
      return _this;
    }
    PortForwardingRepository.prototype.find = function(prototype) {
      return this.dataMapper.getAllObjects(this.modelName, prototype);
    };
    PortForwardingRepository.prototype.create = function(data) {
      delete data.creator;
      return this.dataMapper.create(this.modelName, data);
    };
    PortForwardingRepository.prototype.update = function(data) {
      delete data.creator;
      return this.dataMapper.update(this.modelName, data);
    };
    PortForwardingRepository.prototype.remove = function(uid) {
      return this.dataMapper.remove(this.modelName, {"Device/NAT/PortMappings/PortMapping": {"@uid": uid}});
    };
    PortForwardingRepository.prototype.getCapabilities = function(prototype, parameters) {
      return this.dataMapper.getCapabilities(this.modelName, prototype, [parameters]);
    };
    PortForwardingRepository.prototype.filterOutDefaultDMZRule = function(rules) {
      return rules.filter(function(r) {
        return !(r.alias == "BELL_API_DMZ" && r.service == "DMZ");
      });
    };
    PortForwardingRepository.prototype.replaceDeviceName = function(ports) {
      ports.rules.forEach(function(r) {
        var device = ports.devices.filter(function(d) {
          return d.ip == r.localIP;
        })[0] || {};
        r.devicename = device.displayName ? device.displayName : device.ip;
        r.internalportrange = [r.internalport, r.internalportendrange].filter(function(x) {
          return x != "" && x != 0 && x != "0" && x != null;
        }).join(" - ");
        r.externalportrange = [r.externalport, r.externalportendrange].filter(function(x) {
          return x != "" && x != 0 && x != "0" && x != null;
        }).join(" - ");
      });
      return ports;
    };
    PortForwardingRepository.prototype.validate = function(obj) {
      return this.dataMapper.validate(this.modelName, obj);
    };
    return PortForwardingRepository;
  }(Repository));
  var instance = new PortForwardingRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/networking/portforwarding", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/uiHelper", "lib/modemUI/modalHelper", "lib/modemUI/oneOfHelper", "lib/modemUI/modalFormHelper", "lib/modemUI/utilities", "lib/modemUI/tableHelper", "app/lib/activity/ActivityHelper", "app/lib/popup/PopupHelper", "lib/modemUI/debug", "lib/modemUI/template"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var uiHelper = require("lib/modemUI/uiHelper");
  var formHelper = uiHelper.form;
  var modalHelper = require("lib/modemUI/modalHelper");
  var oneOfHelper = require("lib/modemUI/oneOfHelper");
  var modalFormHelper = require("lib/modemUI/modalFormHelper");
  var utilities = require("lib/modemUI/utilities");
  var tableHelper = require("lib/modemUI/tableHelper");
  var ActivityHelper = require("app/lib/activity/ActivityHelper");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var Template = require("lib/modemUI/template");
  Template.importTemplate("partials/popup/advancedtools/networking/portforwarding-table");
  var view = {
    path: "layout/popup/advancedtools/networking/portforwarding",
    parent: "#content"
  };
  view.activityHandler = ActivityHelper.pageActivityHandler();
  view.startActivity = function() {
    view.activityHandler.startActivity();
  };
  view.stopActivity = function() {
    view.activityHandler.stopActivity();
  };
  controller.registerView(view);
  var ADD_RULE_TEMPLATE = "partials/popup/advancedtools/networking/portforwarding-table";
  var appContext = null;
  var modemLANIP = null;
  var existingRules = [];
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getPortForwardingRules = function() {
    return $("table#rulesTable");
  };
  view.getRulesContainer = function() {
    return $("div#rules");
  };
  view.getCreateNewRuleHeader = function() {
    return $("#createNewRuleHeader");
  };
  view.getCreateNewRuleDevice = function() {
    return $("#chooseDeviceName");
  };
  view.getCreateNewRuleSection = function() {
    return $("#createNewRule");
  };
  view.getSaveRuleButton = function() {
    return $("#saveRule");
  };
  view.getCancelRuleButton = function() {
    return $("#cancelRule");
  };
  view.getProtocolSelect = function() {
    return $("#chooseProtocol");
  };
  view.getCreateNewRulePorts = function() {
    return $(".port:not(#intPort2)");
  };
  view.getCreateNewRuleInternalEndPort = function() {
    return $("#intPort2");
  };
  view.getCreateNewRuleName = function() {
    return $("#ruleName");
  };
  view.getHideNewRuleContainer = function() {
    return $("#hideRuleContainer");
  };
  view.getSaveButton = function() {
    return $("#save");
  };
  view.getCancelButton = function() {
    return $("#portForwardingCancel");
  };
  view.handleCreateNewRuleClick = function() {
    var L10n = localization.getTranslationsForLanguage();
    view.getSaveRuleButton().text(L10n.networkSettings.portForwarding.create);
    view.getCancelRuleButton().text(L10n.networkSettings.portForwarding.clear);
    var parent = $(this);
    var toggleStatus = parent.attr("status");
    if (toggleStatus == "open" && view.getCreateNewRuleSection().is(":visible")) {
      view.getCreateNewRuleSection().hide();
      view.getRulesContainer().addClass("panelClosed");
      parent.attr("status", "closed");
    } else {
      view.getCreateNewRuleSection().show();
      view.getRulesContainer().removeClass("panelClosed");
      parent.attr("status", "open");
    }
  };
  view.handleSaveRuleButtonClick = function(event) {
    event.preventDefault();
    var contextData = {};
    contextData.localIP = "";
    view.getCreateNewRuleSection().find("input, select").each(function(index, field) {
      var name = field.name;
      if (!$(field).hasClass("ipField") && !field.disabled) {
        if (field.name == "devicename") {
          contextData[field.name] = $(field).find("option:selected").text();
          name = "localIP";
        } else if ($(field).hasClass("port") && field.value == "") {
          field.value = "0";
        }
        contextData[name] = field.value;
      } else if (field.disabled && name == "internalportendrange") {
        contextData[name] = field.value;
      }
    });
    contextData["creatorLabel"] = localization.language.toLowerCase() === "fr" ? "Utilisateur" : "User";
    contextData.internalportrange = contextData.internalport;
    if (contextData.internalportendrange != 0) {
      contextData.internalportrange += " - " + contextData.internalportendrange;
    }
    contextData.externalportrange = contextData.externalport;
    if (contextData.externalportendrange != 0) {
      contextData.externalportrange += " - " + contextData.externalportendrange;
    }
    if (contextData.localIP == "") {
      contextData.localIP = modalFormHelper.getIpFromSegments("#ipDeviceName");
    }
    var index = view.getCreateNewRuleSection().attr("index");
    if (index != undefined) {
      contextData.uid = view.getPortForwardingRules().find("tr[ruleid]").eq(index).attr("ruleID");
    }
    contextData.index = index;
    formHelper.clearAllFieldFormMessages();
    isValidRule(contextData).done(function() {
      if (contextData.index != undefined) {
        var tr = view.getPortForwardingRules().find("tr[ruleid]").eq(contextData.index);
        updateRow(tr, contextData);
        view.getPortForwardingRules().append("<tr class='ListItem hidden'></tr>");
      } else {
        $.extend(contextData, {
          L10n: localization.getTranslationsForLanguage(),
          enabledStatus: true
        });
        view.getHideNewRuleContainer().modemUI_loadTemplate(ADD_RULE_TEMPLATE, contextData);
        view.getPortForwardingRules().find("tbody").append(view.getHideNewRuleContainer().find("tr"));
        view.getHideNewRuleContainer().empty();
      }
      clearNewRuleFields();
      if ($("tr.hiddenForEdit").length > 0) {
        var createNewRuleSection = view.getCreateNewRuleSection();
        var createNewRuleHeader = view.getCreateNewRuleHeader();
        $("tr.hiddenForEdit").show().removeClass("hiddenForEdit");
        var editRowContainer = createNewRuleSection.closest("tr");
        createNewRuleSection.find("td").css("padding-top", "0");
        createNewRuleSection.insertAfter(createNewRuleHeader);
        editRowContainer.remove();
        createNewRuleHeader.show().attr("status", "closed");
        view.getRulesContainer().addClass("panelClosed");
        createNewRuleSection.hide();
        $("td.colAction span").show();
      }
    }).fail(function(err) {
      if (err.genericError) {
        modalHelper.modalSuccessError(err.genericError, modalHelper.TYPES.ERROR);
      }
      if (err.validationError) {
        var L10n = localization.getTranslationsForLanguage();
        var validationMap = formHelper.generateValidationFieldMap(err.validationError, {
          name: "name",
          internalport: "internalport",
          externalport: "externalport",
          externalportendrange: "externalportendrange",
          externalportendrange_custom: "externalportendrange",
          localIP: "ip-seg-4"
        }, {messageOverrides: {
            name: {"min-length": function(error) {
                if (error.validationParam == 1) {
                  return L10n.validation.requiredField;
                } else {
                  return L10n.validation.min_length;
                }
              }},
            internalport: {custom: L10n.validation.invalid_port},
            externalport: {freeform: L10n.validation.invalid_port_range},
            externalportendrange_custom: {"max-value-inclusive": L10n.validation.port_range_too_large},
            localIP: {"reg-exp": L10n.validation.format_ipv4}
          }});
        formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
      }
    });
  };
  view.handleCancelRuleButtonClick = function(event) {
    event.preventDefault();
    clearNewRuleFields();
    formHelper.clearAllFieldFormMessages();
    if ($("tr.hiddenForEdit").length > 0) {
      var createNewRuleSection = view.getCreateNewRuleSection();
      var createNewRuleHeader = view.getCreateNewRuleHeader();
      formHelper.clearAllFieldFormMessages();
      $("tr.hiddenForEdit").show().removeClass("hiddenForEdit");
      var editRowContainer = createNewRuleSection.closest("tr");
      createNewRuleSection.find("td").css("padding-top", "0");
      createNewRuleSection.insertAfter(createNewRuleHeader);
      editRowContainer.remove();
      createNewRuleHeader.show().attr("status", "closed");
      view.getRulesContainer().addClass("panelClosed");
      createNewRuleSection.hide();
      $("td.colAction span").show();
    }
  };
  view.handleCreateNewRuleCalculateInternalPortEnd = function() {
    var PORT_RANGE_MAX = 65535;
    var PORT_RANGE_MIN = 1;
    var externalPortEnd = view.getCreateNewRulePorts().filter("#extPort2").val();
    var internalPort = view.getCreateNewRulePorts().filter("#intPort1").val();
    var externalPort = view.getCreateNewRulePorts().filter("#extPort1").val();
    var internalPortEndField = view.getCreateNewRuleInternalEndPort();
    if (externalPortEnd == "" || isNaN(externalPortEnd) || internalPort == "" || isNaN(internalPort) || externalPort == "" || isNaN(externalPort)) {
      internalPortEndField.val("");
    } else {
      var internalPortEnd = parseInt(internalPort) + parseInt(externalPortEnd) - parseInt(externalPort);
      if (internalPortEnd < PORT_RANGE_MIN || internalPortEnd > PORT_RANGE_MAX) {
        internalPortEndField.val("");
      } else {
        internalPortEndField.val(internalPortEnd);
      }
    }
  };
  view.handleRemoveLeadingTrailingSpace = function(event) {
    var $this = $(this);
    if (event.type == "blur") {
      var val = $this.val();
      $this.val(val.trim());
    }
    if (event.type == "paste") {
      setTimeout(function() {
        var val = $this.val();
        $this.val(val.trim());
      }, 100);
    }
  };
  view.handleEnableSaveRuleButton = function() {
    var device = view.getCreateNewRuleDevice().val();
    var ip = modalFormHelper.getIpFromSegments("#ipDeviceName");
    if (device != "" || ip != "0.0.0.0") {
      disableSaveRuleButton(false);
    } else {
      disableSaveRuleButton(true);
    }
  };
  view.handleCreateNewRuleDeviceChange = function() {
    view.handleEnableSaveRuleButton();
    var device = view.getCreateNewRuleDevice().val();
    if (device != "") {
      view.getCreateNewRuleSection().find(".ipField").prop("disabled", true);
    } else {
      view.getCreateNewRuleSection().find(".ipField").prop("disabled", false);
    }
  };
  view.handleIPChange = function() {
    view.handleEnableSaveRuleButton();
    var ip = modalFormHelper.getIpFromSegments("#ipDeviceName");
    if (ip != "0.0.0.0") {
      view.getCreateNewRuleDevice().prop("disabled", true);
    } else {
      view.getCreateNewRuleDevice().prop("disabled", false);
    }
  };
  view.handleDeleteRule = function() {
    var $thisRule = $(this).parents("tr");
    $thisRule.remove();
  };
  view.handleRuleEnabledClick = function() {
    var $thisToggle = $(this);
    var currentState = $thisToggle.attr("state") == "on" ? "off" : "on";
    $thisToggle.attr("state", currentState);
    var $parent = $thisToggle.parent().parent();
    var uid = $parent.attr("ruleID");
    if (currentState == "on") {
      $parent.removeClass("disabled");
    } else {
      $parent.addClass("disabled");
    }
    if (uid.length > 0) {
      $parent.addClass("updated");
    }
  };
  view.disableRulesOnPageLoad = function() {
    $(".ListItem").each(function() {
      var $thisRow = $(this);
      var $thisToggle = $(this).find(".onOffToggle");
      var currentState = $thisToggle.attr("state");
      if (currentState == "off") {
        $thisRow.addClass("disabled");
      }
    });
  };
  view.handleSaveButtonClick = function(event) {
    event.preventDefault();
    var portForwarding = {
      newRules: createListRules(getNewRules()),
      editedRules: createListRules(getEditedRules()),
      removedRules: getRemovedRules()
    };
    var L10n = localization.getTranslationsForLanguage();
    var self = $(this);
    if (!self.hasClass("submitted")) {
      self.addClass("submitted");
      view.startActivity();
      getAppContext().saveRules(portForwarding).done(function() {
        controller.goToAppContext("advancedtools/portforwarding", $.extend({})).done(function() {
          view.stopActivity();
          modalHelper.modalSuccessError([L10n.validation.save_success], modalHelper.TYPES.SUCCESS);
        });
      }).fail(function(err) {
        view.stopActivity();
        self.removeClass("submitted");
        modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
      });
    }
  };
  view.handleEditButtonClick = function() {
    clearNewRuleFields();
    formHelper.clearAllFieldFormMessages();
    var createNewRuleSection = view.getCreateNewRuleSection();
    var createNewRuleHeader = view.getCreateNewRuleHeader();
    var tr = $(this).parent().parent();
    tr.addClass("hiddenForEdit").hide();
    var editRowContainer = $('<tr><td style="padding: 0 !important"></td></tr>');
    editRowContainer.insertAfter(tr);
    createNewRuleSection.appendTo(editRowContainer.find("td"));
    createNewRuleSection.find("td").css("padding-top", "10px");
    createNewRuleHeader.hide();
    $("td.colAction span").hide();
    view.getRulesContainer().addClass("panelClosed");
    var L10n = localization.getTranslationsForLanguage();
    view.getSaveRuleButton().text(L10n.common.save);
    view.getCancelRuleButton().text(L10n.common.cancel);
    createNewRuleSection.find("input, select").each(function(index, field) {
      var name = field.name;
      var value = null;
      var column = $(tr).find("[" + name + "]");
      if (column.length > 0) {
        value = column.attr(name);
      }
      if (name == "protocol") {
        value = value.toUpperCase();
        $(field).val(value);
      } else {
        field.value = value;
      }
      if (name == "devicename" || name.indexOf("ip-seg-") != -1) {
        field.disabled = false;
      }
    });
    var deviceName = tr.find(".colLocalAddress").attr("devicename");
    var localIP = tr.attr("localIP");
    if (deviceName.length > 0) {
      view.getCreateNewRuleDevice().val(localIP);
    } else {
      modalFormHelper.populateIpSegments("#ipDeviceName", localIP);
    }
    if (!createNewRuleSection.is(":visible")) {
      createNewRuleSection.show();
      view.getRulesContainer().addClass("panelClosed");
    }
    createNewRuleSection.attr("index", $(tr).index());
    disableSaveRuleButton(false);
  };
  view.handleCancelButtonClick = function(event) {
    event.preventDefault();
    view.popupHelper.close();
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.popupHelper = new PopupHelper(view, data);
    appContext = data.appContext;
    var protocols = data.contextData.protocols;
    modemLANIP = data.contextData.modemLANIP;
    existingRules = data.contextData.portForwarding.rules;
    view.getCreateNewRuleHeader().click(view.handleCreateNewRuleClick);
    view.getSaveRuleButton().click(view.handleSaveRuleButtonClick);
    view.getCancelRuleButton().click(view.handleCancelRuleButtonClick);
    view.getCreateNewRuleDevice().change(view.handleCreateNewRuleDeviceChange);
    view.getCreateNewRuleSection().find(".ipField").blur(view.handleIPChange);
    view.getPortForwardingRules().on("click", ".removeXButton", view.handleDeleteRule);
    view.getPortForwardingRules().on("click", ".onOffToggle", view.handleRuleEnabledClick);
    view.getPortForwardingRules().on("click", ".editButton", view.handleEditButtonClick);
    view.getSaveButton().click(view.handleSaveButtonClick);
    view.getCancelButton().click(view.handleCancelButtonClick);
    view.getCloseButton().unbind("click").click(view.handleCancelButtonClick);
    view.getCreateNewRulePorts().on("blur", view.handleCreateNewRuleCalculateInternalPortEnd);
    view.getCreateNewRuleName().on("blur paste", view.handleRemoveLeadingTrailingSpace);
    modalFormHelper.initNumericInput(view.getCreateNewRuleSection());
    populateProtocolSelect(protocols);
    truncateTable();
    view.disableRulesOnPageLoad();
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  function getAppContext() {
    return appContext;
  }
  function clearNewRuleFields() {
    view.getCreateNewRuleSection().removeAttr("index");
    view.getCreateNewRuleSection().find("input").val("");
    view.getCreateNewRuleDevice().find("option").removeAttr("selected");
    view.getProtocolSelect().find("option").removeAttr("selected");
    view.getCreateNewRuleDevice().find("option").first().attr("selected", "selected");
    view.getCreateNewRuleDevice().attr("disabled", false);
    view.getCreateNewRuleSection().find(".ipField").attr("disabled", false);
    view.getProtocolSelect().find("option").first().attr("selected", "selected");
    disableSaveRuleButton(true);
  }
  function populateProtocolSelect(protocols) {
    oneOfHelper.populateSelectFromOptionsArray(protocols, "#chooseProtocol");
    oneOfHelper.arrangeAsFirstOption(view.getProtocolSelect(), "both");
    view.getProtocolSelect().find("option").first().attr("selected", "selected");
  }
  function disableSaveRuleButton(disabled) {
    view.getSaveRuleButton().attr("disabled", disabled);
  }
  function isValidRule(rule) {
    var d = utilities.genDeferred();
    var L10n = localization.getTranslationsForLanguage();
    var error = {
      genericError: null,
      validationError: []
    };
    if (rule.localIP == modemLANIP) {
      error.genericError = L10n.validation.pf_forbidden_case_three;
      d.reject(error);
    } else {
      $.each(view.getPortForwardingRules().find("tr[ruleid]"), function(key, row) {
        var existingRow = createRuleObject(row);
        if (existingRow.index == rule.index) {
          return ;
        }
        if (rule.externalport == existingRow.externalport) {
          error.genericError = L10n.validation.pf_forbidden_case_one;
        }else if((rule.externalportendrange != "0") && (rule.externalportendrange == existingRow._externalportendrange)){
          error.genericError = L10n.validation.pf_forbidden_case_one;
        } else if (rule.localIP == existingRow.localIP && rule.internalport == existingRow.internalport) {
          error.genericError = L10n.validation.pf_forbidden_case_two;
        }
      });
    }
    if (error.genericError == null) {
      getAppContext().validateRule(rule).done(function() {
        d.resolve();
      }).fail(function(err) {
        error.validationError = err.validationErrors;
        d.reject(error);
      });
    } else {
      d.reject(error);
    }
    return d.promise();
  }
  function createRuleObject(row) {
    return {
      name: $(row).find(".colName").attr("name"),
      enabledStatus: $(row).find(".onOffToggle").attr("state") == "on" ? true : false,
      _protocol: $(row).find(".colProtocol").attr("protocol").toUpperCase(),
      externalport: $(row).find(".colExternalPort").attr("externalport"),
      _externalportendrange: $(row).find(".colExternalPort").attr("externalportendrange"),
      internalport: $(row).find(".colInternalPort").attr("internalport"),
      creator: $(row).find(".colCreator").attr("creator"),
      localIP: $(row).attr("localIP"),
      uid: $(row).attr("ruleID"),
      index: $(row).index()
    };
  }
  function createListRules(trs) {
    var rules = [];
    if (trs != null && trs.length > 0) {
      $.each(trs, function(index, tr) {
        rules.push(createRuleObject(tr));
      });
    }
    return rules;
  }
  function getNewRules() {
    return view.getPortForwardingRules().find("tr[ruleID='']");
  }
  function getEditedRules() {
    return view.getPortForwardingRules().find("tr[ruleid].updated");
  }
  function getRemovedRules() {
    var deleted = [];
    if (existingRules.length > 0) {
      $.each(existingRules, function(index, rule) {
        var exist = view.getPortForwardingRules().find("tr[ruleID='" + rule.uid + "']").length > 0;
        if (!exist) {
          deleted.push(rule);
        }
      });
    }
    return deleted;
  }
  function updateRow(tr, contextData) {
    var L10n = localization.getTranslationsForLanguage();
    $(tr).attr("localIP", contextData.localIP);
    $(tr).find(".colName").attr("name", contextData.name);
    $(tr).find(".colName").text(contextData.name);
    var translatedProtocol = contextData.protocol;
    if (translatedProtocol == "BOTH") {
      translatedProtocol = L10n.networkSettings.portForwarding.both;
    }
    $(tr).find(".colProtocol").attr("protocol", contextData.protocol);
    $(tr).find(".colProtocol").text(translatedProtocol);
    $(tr).find(".colInternalPort").attr("internalport", contextData.internalport);
    $(tr).find(".colInternalPort").attr("internalportendrange", contextData.internalportendrange);
    $(tr).find(".colInternalPort").text([contextData.internalport, contextData.internalportendrange].filter(function(x) {
      return x != "" && x != 0 && x != "0" && x != null;
    }).join(" - "));
    $(tr).find(".colExternalPort").attr("externalport", contextData.externalport);
    $(tr).find(".colExternalPort").attr("externalportendrange", contextData.externalportendrange);
    $(tr).find(".colExternalPort").text([contextData.externalport, contextData.externalportendrange].filter(function(x) {
      return x != "" && x != 0 && x != "0" && x != null;
    }).join(" - "));
    var deviceOrIP = contextData.devicename;
    if (!contextData.devicename) {
      deviceOrIP = contextData.localIP;
      $(tr).find(".colLocalAddress").attr("devicename", "");
    } else {
      $(tr).find(".colLocalAddress").attr("devicename", contextData.devicename);
    }
    $(tr).find(".colLocalAddress").text(deviceOrIP);
    if (contextData.uid) {
      $(tr).addClass("updated");
    }
    truncateTable();
  }
  function truncateTable() {
    tableHelper.truncate(view.getPortForwardingRules().find("tr[ruleid]").find(".colName"));
    tableHelper.truncate(view.getPortForwardingRules().find("tr[ruleid]").find(".colLocalAddress"));
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("lib/modemUI/dhcpHelper", ["lib/wrapper/jquery", "lib/modemUI/uiHelper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var uiHelper = require("lib/modemUI/uiHelper");
  var IpSubnetCalculator = window.IpSubnetCalculator;
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dhcpHelper.js");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var dhcpHelper = {
    isSpecialCaseA: function(subnet, gatewayAddress) {
      var gatewayAddress_int = IpSubnetCalculator.toDecimal(gatewayAddress);
      return (subnet.prefixMask === 4294967040 && ((gatewayAddress_int >> 24) & 255) === 192 && ((gatewayAddress_int >> 16) & 255) === 168 && ((gatewayAddress_int >> 0) & 255) === 1);
    },
    isSpecialCaseB: function(subnet, gatewayAddress) {
      var gatewayAddress_int = IpSubnetCalculator.toDecimal(gatewayAddress);
      return (subnet.prefixMask === 4294967040 && ((gatewayAddress_int >> 24) & 255) === 192 && ((gatewayAddress_int >> 16) & 255) === 168 && ((gatewayAddress_int >> 0) & 255) === 254);
    },
    isAddressInUsableSubnetRange: function(address, subnet) {
      var address_int = IpSubnetCalculator.toDecimal(address);
      return address_int > subnet.ipLow && address_int < subnet.ipHigh;
    },
    doesAddressOverlapSubnetRange: function(address, subnetAddress, subnetMask) {
      var subnetRangeObj = IpSubnetCalculator.calculateCIDRPrefix(subnetAddress, subnetMask);
      var subnetRangeLow = subnetRangeObj.ipLow;
      var subnetRangeHigh = subnetRangeObj.ipHigh;
      return address >= subnetRangeLow && address <= subnetRangeHigh;
    },
    isPossibleDhcpEndpoint: function(address, gatewayAddress, subnet) {
      if (!dhcpHelper.isAddressInUsableSubnetRange(address, subnet)) {
        return false;
      }
      if (dhcpHelper.isSpecialCaseA(subnet, gatewayAddress)) {
        if (parseInt(address.split(".")[3]) < 10) {
          return false;
        }
      }
      if (dhcpHelper.isSpecialCaseB(subnet, gatewayAddress)) {
        if (parseInt(address.split(".")[3]) > 244) {
          return false;
        }
      }
      return true;
    },
    isValidDHCPRange: function(rangeStart, rangeEnd, gatewayAddress, subnet) {
      var rangeStart_int = IpSubnetCalculator.toDecimal(rangeStart);
      var rangeEnd_int = IpSubnetCalculator.toDecimal(rangeEnd);
      var gatewayAddress_int = IpSubnetCalculator.toDecimal(gatewayAddress);
      if (rangeStart_int > rangeEnd_int) {
        return false;
      }
      if (gatewayAddress_int >= rangeStart_int && gatewayAddress_int <= rangeEnd_int) {
        return false;
      }
      if (!dhcpHelper.isPossibleDhcpEndpoint(rangeStart, gatewayAddress, subnet)) {
        return false;
      }
      if (!dhcpHelper.isPossibleDhcpEndpoint(rangeEnd, gatewayAddress, subnet)) {
        return false;
      }
      return true;
    },
    fixDHCPRange: function(forceGatewayExclusion) {
      var gatewayAddress = uiHelper.getIpAddress("#router-ip input")();
      var gatewayAddress_int = IpSubnetCalculator.toDecimal(gatewayAddress);
      var subnetMask = uiHelper.getIpAddress("#subnet-mask input, #subnet-mask select")();
      var rangeStart = uiHelper.getIpAddress("#range-start input")();
      var rangeStart_int = IpSubnetCalculator.toDecimal(rangeStart);
      var rangeEnd = uiHelper.getIpAddress("#range-end input")();
      var rangeEnd_int = IpSubnetCalculator.toDecimal(rangeEnd);
      var subnet = IpSubnetCalculator.calculateCIDRPrefix(gatewayAddress, subnetMask);
      var isSpecialCaseA = dhcpHelper.isSpecialCaseA(subnet, gatewayAddress);
      var isSpecialCaseB = dhcpHelper.isSpecialCaseB(subnet, gatewayAddress);
      if (!dhcpHelper.isPossibleDhcpEndpoint(rangeStart, gatewayAddress, subnet)) {
        rangeStart_int = isSpecialCaseA ? Math.max(subnet.ipLow + 1, IpSubnetCalculator.toDecimal("192.168." + gatewayAddress.split(".")[2] + ".10")) : subnet.ipLow + 1;
        rangeStart = IpSubnetCalculator.toString(rangeStart_int);
      }
      if (!dhcpHelper.isPossibleDhcpEndpoint(rangeEnd, gatewayAddress, subnet) || rangeEnd_int < rangeStart_int) {
        rangeEnd_int = isSpecialCaseB ? Math.min(subnet.ipHigh - 1, IpSubnetCalculator.toDecimal("192.168." + gatewayAddress.split(".")[2] + ".244")) : subnet.ipHigh - 1;
        rangeEnd = IpSubnetCalculator.toString(rangeEnd_int);
      }
      if (forceGatewayExclusion && gatewayAddress_int >= rangeStart_int && gatewayAddress_int <= rangeEnd_int) {
        if (gatewayAddress_int - rangeStart_int < rangeEnd_int - gatewayAddress_int) {
          rangeStart_int = gatewayAddress_int + 1;
          rangeStart = IpSubnetCalculator.toString(rangeStart_int);
        } else {
          rangeEnd_int = gatewayAddress_int - 1;
          rangeEnd = IpSubnetCalculator.toString(rangeEnd_int);
        }
      }
      var rangeStart_array = rangeStart.split(".");
      var rangeEnd_array = rangeEnd.split(".");
      for (var i = 0; i < 4; i++) {
        $('#range-start input[name="ip-seg-' + (i + 1) + '"]').val(rangeStart_array[i]);
        $('#range-end input[name="ip-seg-' + (i + 1) + '"]').val(rangeEnd_array[i]);
      }
    }
  };
  module.exports = dhcpHelper;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/networking/dhcp", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/modalFormHelper", "lib/modemUI/modalHelper", "lib/modemUI/localization", "lib/modemUI/dhcpHelper", "lib/modemUI/oneOfHelper", "lib/modemUI/utilities", "lib/modemUI/uiHelper", "app/lib/popup/PopupHelper", "lib/modemUI/tableHelper", "lib/modemUI/debug", "lib/modemUI/template"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var modalFormHelper = require("lib/modemUI/modalFormHelper");
  var modalHelper = require("lib/modemUI/modalHelper");
  var localization = require("lib/modemUI/localization");
  var dhcpHelper = require("lib/modemUI/dhcpHelper");
  var oneOfHelper = require("lib/modemUI/oneOfHelper");
  var utilities = require("lib/modemUI/utilities");
  var uiHelper = require("lib/modemUI/uiHelper");
  var formHelper = uiHelper.form;
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var tableHelper = require("lib/modemUI/tableHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var Template = require("lib/modemUI/template");
  Template.importTemplate("partials/popup/advancedtools/networking/dhcp-devices-table");
  var view = {
    path: "layout/popup/advancedtools/networking/dhcp",
    parent: "#content"
  };
  controller.registerView(view);
  var appContext = null;
  var dhcp = null;
  var devices = null;
  var ROUTER_IP_INSIDE_RANGE_ERROR = 15;
  var ROUTER_IP_INSIDE_GUEST_NETWORK_ERROR = 16;
  var ROUTER_INVALID_LAST_OCTET_ERROR = 17;
  var DEVICES_TEMPLATE = "partials/popup/advancedtools/networking/dhcp-devices-table";
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.getShowDHCPLeaseTableButton = function() {
    return $("#showDHCPTableButton");
  };
  view.getContainer = function() {
    return $("#DHCPSettings-View");
  };
  view.getOnOffToggle = function() {
    return $("#DHCPSettings-View .onOffToggle");
  };
  view.getOverlay = function() {
    return $("#dhcpFormContainer.overlay");
  };
  view.getDHCPLeaseModal = function() {
    return $("#dhcpLeaseModal");
  };
  view.getDHCPForm = function() {
    return $("#dhcpForm");
  };
  view.getLeaseCancelButton = function() {
    return $("#leaseCancelButton");
  };
  view.getLeaseSaveButton = function() {
    return $("#leaseSaveButton");
  };
  view.getDHCPLeaseTable = function() {
    return $(".deviceList");
  };
  view.getCancelButton = function() {
    return $("#cancelButton");
  };
  view.getSaveButton = function() {
    return $("#saveButton");
  };
  view.handleShowDHCPLeaseTableButtonClick = function(event) {
    event.preventDefault();
    view.getContainer().addClass("disabled");
    view.getDHCPLeaseTable().empty();
    view.getDHCPLeaseTable().modemUI_loadTemplate(DEVICES_TEMPLATE, {
      L10n: localization.getTranslationsForLanguage(),
      devices: devices
    });
    tableHelper.truncate(view.getDHCPLeaseTable().find(".deviceName"));
    view.getDHCPLeaseModal().css("display", "block");
  };
  view.handleLeaseCancelButtonClick = function(event) {
    event.preventDefault();
    var totalDevices = view.getDHCPLeaseModal().find("div.device").length;
    if (totalDevices != devices.length) {
      var L10n = localization.getTranslationsForLanguage();
      modalHelper.modalConfirm([L10n.dashboard.confirm_cancel], function() {
        closeInnerModal();
      }, function() {});
    } else {
      closeInnerModal();
    }
  };
  view.handleLeaseSaveButtonClick = function(event) {
    event.preventDefault();
    if (view.getDHCPLeaseTable().find("div.device").length > 0) {
      return ;
    } else {
      var L10n = localization.getTranslationsForLanguage();
      getAppContext().removeLeaseDevices().done(function() {
        modalHelper.modalSuccessError([L10n.validation.save_success], modalHelper.TYPES.SUCCESS);
        devices = [];
      }).fail(function(err) {
        modalHelper.modalSuccessError([L10n.validation.generic_failure], modalHelper.TYPES.ERROR);
      });
    }
  };
  view.handleClearAllDevicesButtonClick = function(event) {
    event.preventDefault();
    var L10n = localization.getTranslationsForLanguage();
    modalHelper.modalConfirm([L10n.overlay.clear_dhcp_lease_conf], function() {
      view.getLeaseSaveButton().removeAttr("disabled");
      view.getDHCPLeaseTable().empty();
    }, function() {});
  };
  view.handleOnOffToggleClick = function() {
    var $thisToggle = $(this);
    var currentState = $thisToggle.attr("state");
    updateToggle(currentState == "on" ? false : true);
  };
  view.handleFixDHCPRangeEnabled = function() {
    dhcpHelper.fixDHCPRange(true);
  };
  view.handleFixDHCPRangeDisabled = function() {
    dhcpHelper.fixDHCPRange(false);
  };
  view.handleCancelButtonClick = function(event) {
    event.preventDefault();
    view.popupHelper.close();
  };
  view.handleSaveButtonClick = function(event) {
    event.preventDefault();
    var L10n = localization.getTranslationsForLanguage();
    formHelper.clearAllFieldFormMessages();
    var currentDhcp = getCurrentDHCP();
    currentDhcp.status = view.getOnOffToggle().attr("state") == "on" ? true : false;
    currentDhcp.leaseTime = uiHelper.convertTimeObjToSecs(currentDhcp.leaseTime);
    getAppContext().saveDHCP(currentDhcp).done(function() {
      controller.reloadCurrentAppContext().done(function() {
        modalHelper.modalSuccessError([L10n.validation.save_success], modalHelper.TYPES.SUCCESS);
      });
    }).fail(function(err) {
      if (err.code == ROUTER_IP_INSIDE_RANGE_ERROR || err.code == ROUTER_IP_INSIDE_GUEST_NETWORK_ERROR || err.code == ROUTER_INVALID_LAST_OCTET_ERROR) {
        var messagesOverride = {messageOverrides: {ip: {custom: L10n.validation.router_inside_range}}};
        if (err.code == ROUTER_IP_INSIDE_GUEST_NETWORK_ERROR) {
          messagesOverride.messageOverrides.ip.custom = L10n.validation.router_inside_guest_subnet;
        } else if (err.code == ROUTER_INVALID_LAST_OCTET_ERROR) {
          messagesOverride.messageOverrides.ip.custom = L10n.validation.router_invalid_last_octet;
        }
        var validationMap = formHelper.generateValidationFieldMap([{
          fieldName: "ip",
          validationType: "custom"
        }], {ip: "routerIp"}, messagesOverride),
            messages;
        formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
      } else if (err.code == utilities.errors.VALIDATION_ERROR) {
        var validationMap = formHelper.generateValidationFieldMap(err.validationErrors, {
          rangeStart: "rangeStart",
          rangeEnd: "rangeEnd",
          leaseTime: "leaseTimeValues"
        }, {messageOverrides: {
            rangeStart: {
              "reg-exp": L10n.validation.format_ipv4,
              custom: L10n.validation.invalid_range
            },
            rangeEnd: {"reg-exp": L10n.validation.format_ipv4},
            leaseTime: {custom: L10n.validation.lease_time_cannot_be_zero}
          }}),
            messages;
        formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
      } else {
        modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
      }
    });
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.popupHelper = new PopupHelper(view, data);
    appContext = data.appContext;
    dhcp = data.contextData.dhcp;
    devices = data.contextData.devices;
    view.getShowDHCPLeaseTableButton().click(view.handleShowDHCPLeaseTableButtonClick);
    view.getLeaseSaveButton().click(view.handleLeaseSaveButtonClick);
    view.getLeaseCancelButton().click(view.handleLeaseCancelButtonClick);
    view.getCancelButton().click(view.handleCancelButtonClick);
    view.getCloseButton().unbind("click").click(view.handleCancelButtonClick);
    view.getSaveButton().click(view.handleSaveButtonClick);
    view.getOnOffToggle().click(view.handleOnOffToggleClick);
    view.getContainer().on("click", "#dhcpLeaseModal #clearAllDevicesButton", view.handleClearAllDevicesButtonClick);
    view.getDHCPForm().find("#router-ip input").on("blur", view.handleFixDHCPRangeEnabled);
    view.getDHCPForm().find("#subnet-mask :input").on("change", view.handleFixDHCPRangeEnabled);
    view.getDHCPForm().find("#range-start input, #range-end input").on("blur", view.handleFixDHCPRangeDisabled);
    modalFormHelper.initNumericInput(view.getDHCPForm());
    var processedSubnetMaskValues = oneOfHelper.getSupportedValuesWithUIStrings(oneOfHelper.MODEL_NAMES.DHCP, oneOfHelper.CAPABILITY_NAMES.SUBNET_MASK);
    oneOfHelper.populateSelectFromOptionsObject(processedSubnetMaskValues, "#subnetMaskLastSegment");
    modalFormHelper.populateIpSegments("#router-ip", dhcp.ip);
    modalFormHelper.populateIpSegments("#subnet-mask", dhcp.subnetMask);
    modalFormHelper.populateIpSegments("#range-start", dhcp.rangeStart);
    modalFormHelper.populateIpSegments("#range-end", dhcp.rangeEnd);
    updateToggle(dhcp.status);
    populateLeaseTime(dhcp.leaseTime);
  };
  function populateLeaseTime(leaseTime) {
    var leaseSeg1 = view.getDHCPForm().find("#leaseSeg1");
    var leaseSeg2 = view.getDHCPForm().find("#leaseSeg2");
    var leaseSeg3 = view.getDHCPForm().find("#leaseSeg3");
    function populateOptions(select, maxNumber) {
      var html = "";
      for (var i = 0; i <= maxNumber; i++) {
        html += '<option value="' + i + '">' + i + "</option>";
      }
      $(select).append(html);
    }
    populateOptions(leaseSeg1, 99);
    populateOptions(leaseSeg2, 23);
    populateOptions(leaseSeg3, 59);
    leaseSeg1.find("option[value='" + leaseTime.days + "']").attr("selected", "selected");
    leaseSeg2.find("option[value='" + leaseTime.hours + "']").attr("selected", "selected");
    leaseSeg3.find("option[value='" + leaseTime.minutes + "']").attr("selected", "selected");
  }
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  function getAppContext() {
    return appContext;
  }
  function closeInnerModal() {
    view.getDHCPLeaseModal().css("display", "none");
    view.getContainer().removeClass("disabled");
  }
  function updateToggle(enabled) {
    if (enabled) {
      view.getOverlay().removeClass("disabled");
    } else {
      view.getOverlay().addClass("disabled");
    }
    view.getOnOffToggle().attr("state", enabled ? "on" : "off");
  }
  function getCurrentDHCP() {
    var subnetMask = modalFormHelper.getIpFromSegments("#subnet-mask");
    var currentDhcp = {
      ip: modalFormHelper.getIpFromSegments("#router-ip"),
      subnetMask: subnetMask,
      rangeStart: modalFormHelper.getIpFromSegments("#range-start"),
      rangeEnd: modalFormHelper.getIpFromSegments("#range-end"),
      leaseTime: {
        days: view.getDHCPForm().find("#leaseSeg1").val(),
        hours: view.getDHCPForm().find("#leaseSeg2").val(),
        minutes: view.getDHCPForm().find("#leaseSeg3").val()
      }
    };
    return currentDhcp;
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/dyndns", ["js/bundled/q", "lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/capability/maxLengthValidator", "lib/architecture/capability/requiredValidator", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Q = require("js/bundled/q");
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var MaxLengthValidator = require("lib/architecture/capability/maxLengthValidator");
  var RequiredValidator = require("lib/architecture/capability/requiredValidator");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dyndns");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var STATUS_NO_ERROR = "NOERROR";
  var MODEL_NAME = "dyndns";
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device/Services/DynamicDNS/Clients/Client[@uid='1']",
    dynDnsEnabled: {
      path: "./Enable",
      defaultValue: true
    },
    status: {
      path: "./Status",
      defaultValue: true
    },
    provider: {
      path: "./ServiceReference",
      defaultValue: ""
    },
    username: {
      path: "./Username",
      defaultValue: ""
    },
    password: {
      path: "./Password",
      defaultValue: ""
    },
    statusMessage: {
      path: "./LastError",
      defaultValue: ""
    },
    hostname: {
      path: "./Hostnames/Hostname[@uid='1']/Name",
      defaultValue: ""
    },
    validate: function(appender) {
      this.validateUserName(appender);
      this.validatePassword(appender);
      this.validateHostName(appender);
    },
    validateUserName: function(appender) {
      if (this.dynDnsEnabled) {
        new RequiredValidator(appender).validate(this.username, "username");
        new MaxLengthValidator(appender, 32).validate(this.username, "username");
      }
    },
    validatePassword: function(appender) {
      if (this.dynDnsEnabled) {
        new RequiredValidator(appender).validate(this.password, "password");
      }
    },
    validateHostName: function(appender) {
      if (this.dynDnsEnabled) {
        new RequiredValidator(appender).validate(this.hostname, "hostname");
      }
    }
  });
  var DyndnsRepository = (function(_super) {
    __extends(DyndnsRepository, _super);
    function DyndnsRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {
        dynDnsEnabled: null,
        status: null,
        provider: null,
        username: null,
        password: null,
        hostname: null,
        statusMessage: null
      };
      _this.statusPrototype = {
        dynDnsEnabled: null,
        status: null,
        statusMessage: null
      };
      _this.STATUS_NO_ERROR = STATUS_NO_ERROR;
      return _this;
    }
    DyndnsRepository.prototype.getSingle = function(prototype) {
      return this.dataMapper.getSingle(this.modelName, prototype);
    };
    DyndnsRepository.prototype.update = function(obj) {
      return this.dataMapper.update(this.modelName, obj);
    };
    DyndnsRepository.prototype.validate = function(obj) {
      return this.dataMapper.validate(this.modelName, obj);
    };
    DyndnsRepository.prototype.monitorStatus = function(callback) {
      var _this = this;
      var deferred = Q.defer();
      var observable = new StatusObservable(callback);
      Q.all([this.dataMapper.listenToSingle(this.modelName, {dynDnsEnabled: null}, function(value, capabilities, xpath) {
        return observable.setDynDnsEnabled(value);
      }), this.dataMapper.listenToSingle(this.modelName, {status: null}, function(value, capabilities, xpath) {
        return observable.setStatus(value);
      }), this.dataMapper.listenToSingle(this.modelName, {statusMessage: null}, function(value, capabilities, xpath) {
        return observable.setStatusMessage(value);
      })]).then(function(listeners) {
        return _this.loadStatus(deferred, listeners, observable);
      }, function(err) {
        return _this.throwMonitorStatusError(deferred, err);
      });
      return deferred.promise;
    };
    DyndnsRepository.prototype.loadStatus = function(deferred, listeners, observable) {
      var _this = this;
      this.getSingle(this.statusPrototype).then(function(data) {
        observable.initialize(data);
        deferred.resolve([listeners, data]);
      }, function(err) {
        _this.stopMonitoringStatus(listeners);
        _this.throwMonitorStatusError(deferred, err);
      });
    };
    DyndnsRepository.prototype.throwMonitorStatusError = function(deferred, err) {
      errorConsole.error("Cannot fetch current status:", err);
      deferred.reject("Cannot get current status");
    };
    DyndnsRepository.prototype.stopMonitoringStatus = function(listenerData) {
      return this.dataMapper.removeListListeners(listenerData);
    };
    return DyndnsRepository;
  }(Repository));
  var StatusObservable = (function() {
    function StatusObservable(onStatusChanged) {
      this.onStatusChanged = onStatusChanged;
      this.currentStatus = null;
      this.hasListener = false;
      this.hasListener = typeof onStatusChanged === "function";
    }
    StatusObservable.prototype.initialize = function(status) {
      this.currentStatus = status;
    };
    StatusObservable.prototype.setDynDnsEnabled = function(status) {
      if (this.initialized())
        this.currentStatus.dynDnsEnabled = status;
      this.statusChanged();
    };
    StatusObservable.prototype.setStatus = function(status) {
      if (this.initialized())
        this.currentStatus.status = status;
      this.statusChanged();
    };
    StatusObservable.prototype.setStatusMessage = function(status) {
      if (this.initialized())
        this.currentStatus.statusMessage = status;
      this.statusChanged();
    };
    StatusObservable.prototype.statusChanged = function() {
      if (this.initialized())
        this.onStatusChanged(this.currentStatus);
    };
    StatusObservable.prototype.initialized = function() {
      return this.hasListener && new Boolean(this.currentStatus);
    };
    return StatusObservable;
  }());
  var instance = new DyndnsRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/dmz", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/features"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var Features = require("lib/architecture/features");
  var MODEL_NAME = "dmz";
  var ADVANCED_DMZ_PATH = "Device/Services/BellNetworkCfg/AdvancedDMZ";
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device/NAT/PortMappings/PortMapping[@uid='1']",
    enabled: {
      path: "./Enable",
      defaultValue: false
    },
    selectedDevice: {
      path: "./InternalClient",
      defaultValue: ""
    },
    advancedDMZDevice: {
      path: ADVANCED_DMZ_PATH + "/AdvancedDMZhost",
      requiredFeatures: [Features.AdvancedDMZ],
      defaultValue: ""
    },
    advancedDMZEnabled: {
      requiredFeatures: [Features.AdvancedDMZ],
      path: ADVANCED_DMZ_PATH + "/Enable",
      defaultValue: false
    }
  });
  var DmzRepository = (function(_super) {
    __extends(DmzRepository, _super);
    function DmzRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {
        enabled: null,
        selectedDevice: null,
        advancedDMZDevice: null,
        advancedDMZEnabled: null
      };
      return _this;
    }
    DmzRepository.prototype.getSingle = function(prototype) {
      return this.dataMapper.getSingle(this.modelName, prototype);
    };
    DmzRepository.prototype.update = function(obj) {
      return this.dataMapper.update(this.modelName, obj);
    };
    DmzRepository.prototype.validate = function(obj) {
      return this.dataMapper.validate(this.modelName, obj);
    };
    return DmzRepository;
  }(Repository));
  var instance = new DmzRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/networking/dmz", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/modalFormHelper", "lib/modemUI/modalHelper", "lib/modemUI/localization", "lib/modemUI/uiHelper", "lib/modemUI/tableHelper", "app/lib/popup/PopupHelper", "lib/architecture/capability/formatValidator", "lib/modemUI/debug", "lib/modemUI/template"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var modalFormHelper = require("lib/modemUI/modalFormHelper");
  var modalHelper = require("lib/modemUI/modalHelper");
  var localization = require("lib/modemUI/localization");
  var uiHelper = require("lib/modemUI/uiHelper");
  var tableHelper = require("lib/modemUI/tableHelper");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var formatValidator = require("lib/architecture/capability/formatValidator");
  var formHelper = uiHelper.form;
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var Template = require("lib/modemUI/template");
  Template.importTemplate("partials/popup/advancedtools/networking/dmz-device-list");
  var view = {
    path: "layout/popup/advancedtools/networking/dmz",
    parent: "#content"
  };
  controller.registerView(view);
  var appContext;
  var dmz = null;
  var DEVICE_SELECTED_TEMPLATE = "partials/popup/advancedtools/networking/dmz-device-list";
  var L10n = null;
  var supportsAdvancedDMZ = false;
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.getLastIPSegment = function() {
    return $("#ipSeg4");
  };
  view.getMacAddressField = function() {
    return $("#macAddress");
  };
  view.getOnOffToggle = function() {
    return $("#DMZ-Settings .onOffToggle");
  };
  view.getAllDeviceList = function() {
    return $("#allDevices .deviceList");
  };
  view.getCurrentDevice = function() {
    return $("#dmzDevice .deviceList .device").not(".empty");
  };
  view.getCurrentDeviceList = function() {
    return $("#dmzDevice .deviceList");
  };
  view.getRemoveSelectedDeviceButton = function() {
    return $(".removeXButton");
  };
  view.getAllDevices = function() {
    return $("#allDevices .deviceList div.device");
  };
  view.getOverlay = function() {
    return $(".overlay");
  };
  view.getAddDeviceButton = function() {
    return $("#addDeviceButton");
  };
  view.getCancelButton = function() {
    return $("#cancelDMZSettings");
  };
  view.getSaveButton = function() {
    return $("#save");
  };
  view.getEmptyDevice = function() {
    return $("#dmzDevice .empty");
  };
  view.getFormAddDevice = function() {
    return $("form#addDevice");
  };
  view.getAddDeviceManuallySection = function() {
    return $("#addManually");
  };
  view.handleCancelButtonClick = function(event) {
    event.preventDefault();
    view.popupHelper.close();
  };
  view.handleAddDeviceButtonClick = function(e) {
    e.preventDefault();
    if (!$(this).is(":disabled")) {
      var device = modalFormHelper.getIpFromSegments("#addDevice");
      var property = "ip";
      formHelper.clearAllFieldFormMessages();
      if (isAdvancedDMZSelected()) {
        device = view.getMacAddressField().val();
        property = "mac";
        if (!isValidMac(device)) {
          return ;
        }
      }
      setCurrentDMZDevice(device, property);
      enableDisableAddDeviceFormFields(true);
    }
  };
  function isValidMac(device) {
    if (device == "" || !formatValidator.mac.pattern.test(device)) {
      var validationMap = formHelper.generateValidationFieldMap([{
        fieldName: "mac",
        validationType: "custom"
      }], {mac: "macAddress"}, {messageOverrides: {mac: {custom: L10n.validation.format_mac}}});
      formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
      return false;
    } else {
      return true;
    }
  }
  view.handleOnOffToggleClick = function() {
    var $thisToggle = $(this);
    var currentState = $thisToggle.attr("state");
    updateToggle(currentState == "on" ? false : true);
  };
  view.handleDeviceSelection = function() {
    if (view.getCurrentDevice().length == 0) {
      selectDevice($(this));
      enableDisableAddDeviceFormFields(true);
    }
  };
  view.handleRemoveSelectedDeviceButtonClick = function() {
    var $thisDevice = view.getCurrentDevice();
    $thisDevice.remove();
    view.getEmptyDevice().show();
    view.getAllDevices().filter("[ip='" + $thisDevice.attr("ip") + "']").removeClass("selected");
    enableDisableAddDeviceFormFields(false);
  };
  view.handleSaveButtonClick = function(e) {
    e.preventDefault();
    var dmzUpdate = createDMZObject();
    if (supportsAdvancedDMZ && dmzUpdate.advancedDMZEnabled) {
      modalHelper.modalContinueAction([L10n.networkSettings.dmz.confirm_enable_advanced_dmz], function() {
        save(dmzUpdate);
      }, function() {});
    } else {
      save(dmzUpdate);
    }
  };
  function isAdvancedDMZSelected() {
    return supportsAdvancedDMZ && view.getEnableAdvancedDMZCheckbox().is(":checked");
  }
  function save(dmzUpdate) {
    getAppContext().saveDMZ(dmzUpdate).done(function() {
      modalHelper.modalSuccessError([L10n.validation.save_success], modalHelper.TYPES.SUCCESS);
      view.updateSaveState();
    }).fail(function(err) {
      modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
    });
  }
  function createDMZObject() {
    var dmzUpdate = {};
    var masterToggleEnabled = view.getOnOffToggle().attr("state") == "on" ? true : false;
    var advancedToggleEnabled = false;
    var deviceIp = view.getCurrentDevice().attr("ip");
    if (supportsAdvancedDMZ) {
      var deviceMac = view.getCurrentDevice().attr("mac");
      advancedToggleEnabled = view.getEnableAdvancedDMZCheckbox().is(":checked");
      dmzUpdate.advancedDMZEnabled = false;
      if (masterToggleEnabled) {
        dmzUpdate.advancedDMZEnabled = advancedToggleEnabled;
      }
      dmzUpdate.advancedDMZDevice = advancedToggleEnabled && !!deviceMac ? deviceMac : "";
    }
    dmzUpdate.enabled = !advancedToggleEnabled ? masterToggleEnabled : false;
    dmzUpdate.selectedDevice = !advancedToggleEnabled && !!deviceIp ? deviceIp : "";
    return dmzUpdate;
  }
  view.handleEnableDisableAdvancedDMZClick = function() {
    var isChecked = $(this).is(":checked");
    var propertyRequired = "ip";
    if (isChecked) {
      propertyRequired = "mac";
    }
    var currentDevice = view.getCurrentDevice();
    if (currentDevice.length == 0) {
      updateDMZInputSection(isChecked, false);
    } else {
      var requiredPropertyValue = currentDevice.attr(propertyRequired);
      if (requiredPropertyValue == undefined || requiredPropertyValue.length == 0) {
        modalHelper.modalContinueAction([L10n.networkSettings.dmz.not_valid_device_selected], function() {
          updateDMZInputSection(isChecked, true);
          view.getFormAddDevice().find("input:visible:not(:disabled)").focus();
        }, function() {
          view.getEnableAdvancedDMZCheckbox().prop("checked", isChecked ? false : true);
        });
      } else {
        updateDMZInputSection(isChecked, false);
      }
    }
  };
  function updateDMZInputSection(isChecked, isRemoveCurrentDevice) {
    if (isChecked) {
      view.getAddDeviceManuallySection().addClass("showMacSection");
    } else {
      view.getAddDeviceManuallySection().removeClass("showMacSection");
    }
    view.getLastIPSegment().val("");
    view.getMacAddressField().val("");
    formHelper.clearAllFieldFormMessages();
    if (isRemoveCurrentDevice) {
      view.handleRemoveSelectedDeviceButtonClick();
    }
  }
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    L10n = localization.getTranslationsForLanguage();
    view.popupHelper = new PopupHelper(view, data);
    appContext = data.appContext;
    dmz = data.contextData.dmz;
    supportsAdvancedDMZ = data.contextData.supportsAdvancedDMZ;
    var isAdvancedDMZEnabled = data.contextData.isAdvancedDMZEnabled;
    var dhcp = data.contextData.dhcp;
    modalFormHelper.populateIpSegments("#addDevice", dhcp.ip);
    view.getLastIPSegment().val("");
    view.getOnOffToggle().click(view.handleOnOffToggleClick);
    view.getAllDeviceList().on("click", ".device", view.handleDeviceSelection);
    view.getCurrentDeviceList().on("click", ".device", view.handleRemoveSelectedDeviceButtonClick);
    view.getCancelButton().click(view.handleCancelButtonClick);
    view.getAddDeviceButton().click(view.handleAddDeviceButtonClick);
    view.getSaveButton().click(view.handleSaveButtonClick);
    view.getCloseButton().unbind("click").click(view.handleCancelButtonClick);
    view.getEnableAdvancedDMZCheckbox().click(view.handleEnableDisableAdvancedDMZClick);
    modalFormHelper.initNumericInput(view.getFormAddDevice());
    updateToggle(getDMZStatus(dmz, supportsAdvancedDMZ));
    var selectedDevice = dmz.selectedDevice;
    var property = "ip";
    if (supportsAdvancedDMZ) {
      if (isAdvancedDMZEnabled) {
        selectedDevice = dmz.advancedDMZDevice;
        property = "mac";
        view.getAddDeviceManuallySection().addClass("showMacSection");
      }
    }
    setCurrentDMZDevice(selectedDevice, property);
    tableHelper.truncate(view.getDeviceList().find(".deviceName"));
  };
  function getDMZStatus(dmz, supportsAdvancedDMZ) {
    if (supportsAdvancedDMZ) {
      return dmz.enabled || dmz.advancedDMZEnabled;
    } else {
      return dmz.enabled;
    }
  }
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  function getAppContext() {
    return appContext;
  }
  function truncateDMZDeviceName() {
    tableHelper.truncate(view.getDMZDevice().find(".deviceName"));
  }
  view.getDeviceList = function() {
    return $("#allDevices");
  };
  view.getDMZDevice = function() {
    return $("#dmzDevice");
  };
  view.getEnableAdvancedDMZCheckbox = function() {
    return $("#enableAdvancedDMZ");
  };
  function updateToggle(enabled) {
    if (enabled) {
      view.getOverlay().removeClass("disabled");
    } else {
      view.getOverlay().addClass("disabled");
    }
    view.getOnOffToggle().attr("state", enabled ? "on" : "off");
  }
  view.getHiddenUnknowDeviceDiv = function() {
    return $("#hiddenUnknowDevice");
  };
  function setCurrentDMZDevice(currentDevice, property) {
    if (currentDevice != undefined && currentDevice != "") {
      var listedDevice = view.getAllDevices().filter("[" + property + "='" + currentDevice + "']");
      if (listedDevice != undefined && listedDevice.length > 0) {
        selectDevice(listedDevice);
      } else {
        var contextData = {
          L10n: L10n,
          displayName: localization.translate("device.unknown_device"),
          deviceIcon: "unknownDevice"
        };
        contextData[property] = currentDevice;
        view.getHiddenUnknowDeviceDiv().modemUI_loadTemplate(DEVICE_SELECTED_TEMPLATE, contextData);
        view.getCurrentDeviceList().append(view.getHiddenUnknowDeviceDiv().find(".device"));
        view.getEmptyDevice().hide();
        applySelectedDeviceCSSClass();
      }
      enableDisableAddDeviceFormFields(true);
    } else {
      view.getEmptyDevice().show();
    }
  }
  function selectDevice(device) {
    var $thisDevice = $(device);
    var thisDeviceID = $thisDevice.attr("deviceID");
    var $deviceClone = $thisDevice.clone();
    $thisDevice.addClass("selected");
    view.getEmptyDevice().hide();
    view.getCurrentDeviceList().append($deviceClone);
    applySelectedDeviceCSSClass();
  }
  function applySelectedDeviceCSSClass() {
    var device = view.getCurrentDevice();
    device.children(".deviceIcon").removeClass("deviceIcon").addClass("deviceIconSolid");
    device.children(".transferArrow").removeClass("transferArrow").addClass("removeXButton");
    truncateDMZDeviceName();
  }
  function enableDisableAddDeviceFormFields(disable) {
    view.getAddDeviceButton().attr("disabled", disable);
    view.getLastIPSegment().attr("disabled", disable);
    view.getMacAddressField().attr("disabled", disable);
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/ethernet/consoles", ["lib/architecture/ConsoleIdentifiers", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var ConsoleIdentifiers_1 = require("lib/architecture/ConsoleIdentifiers");
  var debug = require("lib/modemUI/debug");
  var consoles = debug.getConsoleCollection(ConsoleIdentifiers_1.StatsEthernetConsole);
  exports.console = consoles.info;
  exports.infoConsole = consoles.info;
  exports.errorConsole = consoles.error;
  exports.warningConsole = consoles.warning;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/statsEthernet", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/dataMapper/boundPropertyMode"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var BoundPropertyMode = require("lib/architecture/dataMapper/boundPropertyMode");
  var MODEL_NAME = "statsEthernet";
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device/Ethernet/Interfaces/Interface",
    status: {
      path: "./Status",
      defaultValue: false,
      mode: BoundPropertyMode.read
    },
    name: {
      path: "./Alias",
      defaultValue: "",
      mode: BoundPropertyMode.read
    },
    mac: {
      path: "./MACAddress",
      defaultValue: "",
      mode: BoundPropertyMode.read
    },
    speed: {
      path: "./MaxBitRate",
      defaultValue: 0,
      mode: BoundPropertyMode.read | BoundPropertyMode.write
    },
    duplex: {
      path: "./DuplexMode",
      defaultValue: "",
      mode: BoundPropertyMode.read | BoundPropertyMode.write
    },
    bytesSent: {
      path: "./Stats/BytesSent",
      defaultValue: 0,
      mode: BoundPropertyMode.read
    },
    bytesReceived: {
      path: "./Stats/BytesReceived",
      defaultValue: 0,
      mode: BoundPropertyMode.read
    },
    packetsSent: {
      path: "./Stats/PacketsSent",
      defaultValue: 0,
      mode: BoundPropertyMode.read
    },
    packetsReceived: {
      path: "./Stats/PacketsReceived",
      defaultValue: 0,
      mode: BoundPropertyMode.read
    },
    errorsSent: {
      path: "./Stats/ErrorsSent",
      defaultValue: 0,
      mode: BoundPropertyMode.read
    },
    errorsReceived: {
      path: "./Stats/ErrorsReceived",
      defaultValue: 0,
      mode: BoundPropertyMode.read
    },
    discardPacketsSent: {
      path: "./Stats/DiscardPacketsSent",
      defaultValue: 0,
      mode: BoundPropertyMode.read
    },
    discardPacketsReceived: {
      path: "./Stats/DiscardPacketsReceived",
      defaultValue: 0,
      mode: BoundPropertyMode.read
    }
  });
  var StatsEthernetRepository = (function(_super) {
    __extends(StatsEthernetRepository, _super);
    function StatsEthernetRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {
        uid: null,
        status: null,
        name: null,
        mac: null,
        speed: null,
        duplex: null,
        bytesSent: null,
        bytesReceived: null,
        packetsSent: null,
        packetsReceived: null,
        errorsSent: null,
        errorsReceived: null,
        discardPacketsSent: null,
        discardPacketsReceived: null
      };
      return _this;
    }
    StatsEthernetRepository.prototype.get = function(prototype, uid) {
      return this.dataMapper.getByKey(MODEL_NAME, prototype, uid);
    };
    StatsEthernetRepository.prototype.update = function(data) {
      var parameters = {};
      parameters[MODEL_NAME] = {"@uid": data.uid};
      return this.dataMapper.update(MODEL_NAME, data, parameters);
    };
    StatsEthernetRepository.prototype.getLANStats = function(prototype) {
      return this.dataMapper.getAllObjects(this.modelName, prototype, {"Device/Ethernet/Interfaces/Interface": {Role: "LAN"}});
    };
    StatsEthernetRepository.prototype.getWANStats = function(prototype) {
      return this.dataMapper.getAllObjects(this.modelName, prototype, {"Device/Ethernet/Interfaces/Interface": {Alias: "PHY7_WAN"}});
    };
    StatsEthernetRepository.prototype.getCapabilities = function(prototype, uid) {
      return this.dataMapper.getCapabilities(this.modelName, prototype, null);
    };
    return StatsEthernetRepository;
  }(Repository));
  var instance = new StatsEthernetRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/ethernet/InterfaceIds", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  exports.ETHERNETLAN1 = 1;
  exports.ETHERNETLAN2 = 2;
  exports.ETHERNETLAN3 = 3;
  exports.ETHERNETLAN4 = 4;
  exports.ETHERNETLAN10G = 5;
  exports.ETHERNETWAN10G = 6;
  global.define = __define;
  return module.exports;
});

System.register("app/lib/ethernet/CapabilitiesHelper", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  function compareString(a, b) {
    return a.localeCompare(b);
  }
  function compareOptionLabels(a, b) {
    return compareString(a.description, b.description);
  }
  var CapabilitiesHelper = (function() {
    function CapabilitiesHelper() {}
    CapabilitiesHelper.duplexToOptionsList = function(duplex) {
      return duplex["enum-values"].map(function(duplex) {
        return {
          description: duplex.name,
          name: duplex.name
        };
      }).sort(compareOptionLabels);
    };
    CapabilitiesHelper.speedOptionsList = function() {
      return [{
        description: "Auto",
        name: -1
      }, {
        description: "10",
        name: 10
      }, {
        description: "100",
        name: 100
      }, {
        description: "1000",
        name: 1000
      }];
    };
    CapabilitiesHelper.speedOptionsList2500 = function() {
      return [{
        description: "Auto",
        name: -1
      }, {
        description: "10",
        name: 10
      }, {
        description: "100",
        name: 100
      }, {
        description: "1000",
        name: 1000
      }, {
        description: "2.5G",
        name: 2500
      }];
    };
    CapabilitiesHelper.speedOptionsList10G = function() {
      return [{
        description: "Auto",
        name: -1
      }, {
        description: "100",
        name: 100
      }, {
        description: "1G",
        name: 1000
      }, {
        description: "2.5G",
        name: 2500
      }, {
        description: "5G",
        name: 5000
      }, {
        description: "10G",
        name: 10000
      }];
    };
    return CapabilitiesHelper;
  }());
  module.exports = CapabilitiesHelper;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/services/consoles", ["lib/architecture/ConsoleIdentifiers", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var ConsoleIdentifiers_1 = require("lib/architecture/ConsoleIdentifiers");
  var debug = require("lib/modemUI/debug");
  var consoles = debug.getConsoleCollection(ConsoleIdentifiers_1.WifiConsole);
  exports.console = consoles.info;
  exports.infoConsole = consoles.info;
  exports.errorConsole = consoles.error;
  exports.warningConsole = consoles.warning;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/wan", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/features", "lib/architecture/dataMapper/boundPropertyMode", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var Features = require("lib/architecture/features");
  var BoundPropertyMode = require("lib/architecture/dataMapper/boundPropertyMode");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var MODEL_NAME = "wan";
  var SECONDARY_MODEL_NAME = "wanSecondary";
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device/Services/BellNetworkCfg",
    sensingType: {
      path: "./AutoSensingMode",
      defaultValue: ""
    },
    interfaceType: {
      path: "./InterfaceType",
      defaultValue: "",
      mode: BoundPropertyMode.read
    },
    wanModeDetail: {
      path: "./WanMode",
      defaultValue: "",
      mode: BoundPropertyMode.read
    },
    bondingEnabled: {
      path: "Device/DSL/BondingGroups/BondingGroup[@uid='1']/Enable",
      defaultValue: false,
      requiredFeatures: [Features.SBIG],
      mode: BoundPropertyMode.read
    }
  });
  var WanReposiroty = (function(_super) {
    __extends(WanReposiroty, _super);
    function WanReposiroty(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.sensingPrototype = {sensingType: null};
      _this.advancedPrototype = {
        sensingType: null,
        interfaceType: null,
        bondingEnabled: null,
        wanModeDetail: null
      };
      return _this;
    }
    WanReposiroty.prototype.getSingle = function(prototype) {
      return this.dataMapper.getSingle(MODEL_NAME, prototype);
    };
    WanReposiroty.prototype.update = function(obj) {
      return this.dataMapper.update(MODEL_NAME, obj);
    };
    WanReposiroty.prototype.getCapabilities = function(prototype) {
      return this.dataMapper.getCapabilities(MODEL_NAME, prototype);
    };
    return WanReposiroty;
  }(Repository));
  var instance = new WanReposiroty(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/wan/WanMode", ["lib/architecture/EnumHelper"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var EnumHelper_1 = require("lib/architecture/EnumHelper");
  var WanMode;
  (function(WanMode) {
    WanMode["VDSL_STINGER"] = "vdsl_stinger";
    WanMode["VDSL_7330"] = "vdsl_7330";
    WanMode["FTTH"] = "ftth";
    WanMode["ADSL"] = "adsl";
    WanMode["GPON"] = "gpon";
    WanMode["XGSPON"] = "xgspon";
  })(WanMode = exports.WanMode || (exports.WanMode = {}));
  ;
  exports.sanitizeWanMode = function(mode) {
    try {
      return EnumHelper_1.sanitizeValueForEnum(mode, WanMode);
    } catch (e) {
      return EnumHelper_1.sanitizeValueForEnum(mode.toLowerCase(), WanMode);
    }
  };
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/wifi/statistics/calculateGuestStatTotals", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __assign = (this && this.__assign) || Object.assign || function(t) {
    for (var s,
        i = 1,
        n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s)
        if (Object.prototype.hasOwnProperty.call(s, p))
          t[p] = s[p];
    }
    return t;
  };
  exports.__esModule = true;
  var sumOfProperty = function(key, list) {
    return list.reduce(function(sum, item) {
      return sum + parseInt(item[key]);
    }, 0);
  };
  var calculatePacketsReceivedTotals = function(guestList) {
    var packetsReceived = sumOfProperty("packetsReceived", guestList);
    var errorsReceived = sumOfProperty("errorsReceived", guestList);
    var discardPacketsReceived = sumOfProperty("discardPacketsReceived", guestList);
    var pctReceivedErrors = packetsReceived ? ((errorsReceived + discardPacketsReceived) / packetsReceived).toFixed(2) : Number(0).toFixed(2);
    return {
      packetsReceived: packetsReceived,
      errorsReceived: errorsReceived,
      discardPacketsReceived: discardPacketsReceived,
      pctReceivedErrors: pctReceivedErrors
    };
  };
  var calculatePacketsSentTotals = function(guestList) {
    var packetsSent = sumOfProperty("packetsSent", guestList);
    var errorsSent = sumOfProperty("errorsSent", guestList);
    var discardPacketsSent = sumOfProperty("discardPacketsSent", guestList);
    var pctSentErrors = packetsSent ? ((errorsSent + discardPacketsSent) / packetsSent).toFixed(2) : Number(0).toFixed(2);
    return {
      packetsSent: packetsSent,
      errorsSent: errorsSent,
      discardPacketsSent: discardPacketsSent,
      pctSentErrors: pctSentErrors
    };
  };
  exports.calculateGuestStatTotals = function(guestList) {
    return __assign({
      bytesReceived: sumOfProperty("bytesReceived", guestList),
      bytesSent: sumOfProperty("bytesSent", guestList)
    }, calculatePacketsReceivedTotals(guestList), calculatePacketsSentTotals(guestList));
  };
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/wifi/helpers/interfaceType", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var _a;
  var AUTO_24GHZ_COMPRESSED = "bgn";
  var AUTO_24GHZ = "b,g,n";
  var AUTO_50GHZ_COMPRESSED = "anc";
  var AUTO_50GHZ = "a,n,ac";
  var autoMap = (_a = {}, _a[AUTO_24GHZ_COMPRESSED] = AUTO_24GHZ, _a[AUTO_50GHZ_COMPRESSED] = AUTO_50GHZ, _a);
  exports.sanitizeInterfaceType = function(interfaceType) {
    var mappedType = autoMap[interfaceType];
    return mappedType ? mappedType : interfaceType;
  };
  exports.isCompressedOperatingStandard = function(interfaceType) {
    return interfaceType === AUTO_24GHZ_COMPRESSED || interfaceType === AUTO_50GHZ_COMPRESSED;
  };
  exports.getOperatingStandardsList = function(interfaceType) {
    var standards = exports.isCompressedOperatingStandard(interfaceType) ? interfaceType.split("") : interfaceType.split(",");
    return standards.map(function(standard) {
      var cleanStandard = standard.trim();
      if (cleanStandard) {
        return standard == "c" ? "ac" : standard;
      }
    }).filter(function(standard) {
      return Boolean(standard);
    });
  };
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/tools/statistics", ["lib/wrapper/jquery", "lib/modemUI/controller", "app/lib/activity/ActivityHelper", "app/lib/popup/PopupHelper", "lib/modemUI/debug", "lib/modemUI/template"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var ActivityHelper = require("app/lib/activity/ActivityHelper");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var ETHERNET_TABLE_TEMPLATE = "partials/popup/advancedtools/tools/statistics-ethernet-table";
  var WIFI_TABLE_TEMPLATE = "partials/popup/advancedtools/tools/statistics-wifi-table";
  var IGMP_TABLE_TEMPLATE = "partials/popup/advancedtools/tools/statistics-igmp-table";
  var HPNA_TABLE_TEMPLATE = "partials/popup/advancedtools/tools/statistics-hpna-table";
  var Template = require("lib/modemUI/template");
  Template.importTemplate(ETHERNET_TABLE_TEMPLATE);
  Template.importTemplate(WIFI_TABLE_TEMPLATE);
  Template.importTemplate(IGMP_TABLE_TEMPLATE);
  Template.importTemplate(HPNA_TABLE_TEMPLATE);
  var view = {
    path: "layout/popup/advancedtools/tools/statistics",
    parent: "#content"
  };
  view.activityHandler = ActivityHelper.pageActivityHandler();
  view.startActivity = function() {
    view.activityHandler.startActivity();
  };
  view.stopActivity = function() {
    view.activityHandler.stopActivity();
  };
  var appContext;
  controller.registerView(view);
  view.getTab = function() {
    return $(".tabContainer .tabHeader .tab");
  };
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCloseButtonClick = function(event) {
    view.popupHelper.redirect();
  };
  view.getRefreshButton = function() {
    return $("#refresh");
  };
  view.getEthernetTabContent = function() {
    return $("#ethernetTabContent");
  };
  view.getWifiTabContent = function() {
    return $("#wifiTabContent");
  };
  view.getIgmpTabContent = function() {
    return $("#igmpTabContent");
  };
  view.getHpnaTabContent = function() {
    return $("#hpnaTabContent");
  };
  view.handleRefreshButtonClick = function() {
    view.startActivity();
    getAppContext().reloadPage(view.getTab().filter(".current").attr("tab"));
  };
  view.handleTabClick = function() {
    var context = $(this).parents(".tabContainer");
    var tabIndex = $(this).index();
    var thisTabBody = context.children(".tabBody");
    $(".tab", context).removeClass("current");
    $(this).addClass("current");
    $(".tabContent", thisTabBody).css("display", "none");
    $(".tabContent:eq(" + tabIndex + ")", thisTabBody).css("display", "block");
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.startActivity();
    view.popupHelper = new PopupHelper(view, data);
    view.getCloseButton().unbind("click").click(view.handleCloseButtonClick);
    appContext = data.appContext;
    view.getTab().click(view.handleTabClick);
    view.getRefreshButton().click(view.handleRefreshButtonClick);
    var currentTab = data.contextData.currentTab;
    if (currentTab != undefined) {
      view.getTab().removeClass("current");
      var newTab = view.getTab().filter("[tab=" + currentTab + "]");
      var index = newTab.index();
      newTab.addClass("current");
      $(".tabContent").hide();
      $(".tabContent:eq(" + index + ")").show();
    }
    data.contextData.dataPromise.then(function(contextData) {
      contextData = $.extend(data.contextData, contextData);
      let placeholder;
      if ((placeholder = view.getEthernetTabContent()))
        placeholder.modemUI_loadTemplate(ETHERNET_TABLE_TEMPLATE, contextData);
      if ((placeholder = view.getWifiTabContent()))
        placeholder.modemUI_loadTemplate(WIFI_TABLE_TEMPLATE, contextData);
      if ((placeholder = view.getIgmpTabContent()))
        placeholder.modemUI_loadTemplate(IGMP_TABLE_TEMPLATE, contextData);
      if ((placeholder = view.getHpnaTabContent()))
        placeholder.modemUI_loadTemplate(HPNA_TABLE_TEMPLATE, contextData);
      view.stopActivity();
    });
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  function getAppContext() {
    return appContext;
  }
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/statsSFP", ["js/bundled/q", "lib/architecture/repository", "lib/architecture/dataMapper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Q = require("js/bundled/q");
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var MODEL_NAME = "statsSFP";
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device/SFP/Interfaces/Interface",
    status: {
      path: "./Status",
      defaultValue: false
    },
    name: {
      path: "./Alias",
      defaultValue: ""
    },
    mac: {
      path: "./MACAddress",
      defaultValue: ""
    },
    bytesSent: {
      path: "./Stats/BytesSent",
      defaultValue: 0
    },
    bytesReceived: {
      path: "./Stats/BytesReceived",
      defaultValue: 0
    },
    packetsSent: {
      path: "./Stats/PacketsSent",
      defaultValue: 0
    },
    packetsReceived: {
      path: "./Stats/PacketsReceived",
      defaultValue: 0
    },
    errorsSent: {
      path: "./Stats/ErrorsSent",
      defaultValue: 0
    },
    errorsReceived: {
      path: "./Stats/ErrorsReceived",
      defaultValue: 0
    },
    discardPacketsSent: {
      path: "./Stats/DiscardPacketsSent",
      defaultValue: 0
    },
    discardPacketsReceived: {
      path: "./Stats/DiscardPacketsReceived",
      defaultValue: 0
    }
  });
  var StatsSFPRepository = (function(_super) {
    __extends(StatsSFPRepository, _super);
    function StatsSFPRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {
        uid: null,
        status: null,
        name: null,
        mac: null,
        bytesSent: null,
        bytesReceived: null,
        packetsSent: null,
        packetsReceived: null,
        errorsSent: null,
        errorsReceived: null,
        discardPacketsSent: null,
        discardPacketsReceived: null
      };
      return _this;
    }
    StatsSFPRepository.prototype.getFirst = function(prototype) {
      var deferred = Q.defer();
      this.dataMapper.getAllObjects(this.modelName, prototype).then(function(data) {
        return deferred.resolve(data[0]);
      }).fail(function(err) {
        return deferred.reject(err);
      });
      return deferred.promise;
    };
    return StatsSFPRepository;
  }(Repository));
  var instance = new StatsSFPRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/statsFibre", ["lib/architecture/repository", "lib/architecture/dataMapper"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var MODEL_NAME = "statsFibre";
  var FIBRE_UID = 1;
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device/Optical/Interfaces/Interface",
    status: {
      path: "./Status",
      defaultValue: false
    },
    name: {
      path: "./Alias",
      defaultValue: ""
    },
    bytesSent: {
      path: "./Stats/BytesSent",
      defaultValue: 0
    },
    bytesReceived: {
      path: "./Stats/BytesReceived",
      defaultValue: 0
    },
    packetsSent: {
      path: "./Stats/PacketsSent",
      defaultValue: 0
    },
    packetsReceived: {
      path: "./Stats/PacketsReceived",
      defaultValue: 0
    },
    errorsSent: {
      path: "./Stats/ErrorsSent",
      defaultValue: 0
    },
    errorsReceived: {
      path: "./Stats/ErrorsReceived",
      defaultValue: 0
    }
  });
  var StatsFibreRepository = (function(_super) {
    __extends(StatsFibreRepository, _super);
    function StatsFibreRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {
        uid: null,
        status: null,
        name: null,
        bytesSent: null,
        bytesReceived: null,
        packetsSent: null,
        packetsReceived: null,
        errorsSent: null,
        errorsReceived: null
      };
      return _this;
    }
    StatsFibreRepository.prototype.get = function(prototype, uid) {
      return this.dataMapper.getByKey(MODEL_NAME, prototype, uid);
    };
    StatsFibreRepository.prototype.getFibreStats = function(prototype) {
      return this.get(prototype, FIBRE_UID);
    };
    return StatsFibreRepository;
  }(Repository));
  var instance = new StatsFibreRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/statsIGMP", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/features", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var Features = require("lib/architecture/features");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var STREAM_MODEL_NAME = "statsIGMPStream";
  var GENERAL_MODEL_NAME = "statsIGMPGeneral";
  dataMapper.registerModelMapping(STREAM_MODEL_NAME, {
    path: "Device/Services/BellIGMPStatistics/Stream/Stream",
    requiredFeatures: [Features.IGMP],
    stream: {
      path: "./Stream",
      defaultValue: -1
    },
    customerIP: {
      path: "./CustomerIPAddress",
      defaultValue: ""
    },
    customerMAC: {
      path: "./CustomerMACAddress",
      defaultValue: ""
    },
    groupAddress: {
      path: "./GroupAddress",
      defaultValue: ""
    },
    multicastAddress: {
      path: "./MulticastAddress",
      defaultValue: ""
    },
    connectedBy: {
      path: "./ConnectedBy",
      defaultValue: ""
    },
    dateTimeFirstAccess: {
      path: "./DateTimeFirstAccess",
      defaultValue: ""
    },
    dateTimeLastReportMsg: {
      path: "./DateTimeLastReportMessage",
      defaultValue: ""
    }
  });
  dataMapper.registerModelMapping(GENERAL_MODEL_NAME, {
    path: "Device/Services/BellIGMPStatistics",
    requiredFeatures: [Features.IGMP],
    totalReceivedMessages: {
      path: "./MessagesReceived",
      defaultValue: 0
    },
    queriesReceived: {
      path: "./QueriesReceived",
      defaultValue: 0
    },
    numReportV2MsgsReceived: {
      path: "./V2ReportMessagesReceived",
      defaultValue: 0
    },
    numLeaveV2MsgsReceived: {
      path: "./V2LeaveMessagesReceived",
      defaultValue: 0
    },
    numReportV3MsgsReceived: {
      path: "./V3ReportMessagesReceived",
      defaultValue: 0
    }
  });
  var StatsIGMPRepository = (function(_super) {
    __extends(StatsIGMPRepository, _super);
    function StatsIGMPRepository(dataMapper) {
      var _this = _super.call(this, GENERAL_MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {
        totalReceivedMessages: null,
        queriesReceived: null,
        numReportV2MsgsReceived: null,
        numLeaveV2MsgsReceived: null,
        numReportV3MsgsReceived: null,
        numStream: null
      };
      _this.streamPrototype = {
        uid: null,
        stream: null,
        customerIP: null,
        customerMAC: null,
        groupAddress: null,
        multicastAddress: null,
        connectedBy: null,
        dateTimeFirstAccess: null,
        dateTimeLastReportMsg: null
      };
      _this.generalPrototype = {
        totalReceivedMessages: null,
        queriesReceived: null,
        numReportV2MsgsReceived: null,
        numLeaveV2MsgsReceived: null,
        numReportV3MsgsReceived: null,
        numStream: null
      };
      return _this;
    }
    StatsIGMPRepository.prototype.getSingle = function(prototype) {
      return this.dataMapper.getSingle(GENERAL_MODEL_NAME, prototype);
    };
    StatsIGMPRepository.prototype.findStreams = function(prototype) {
      return this.dataMapper.getAllObjects(STREAM_MODEL_NAME, prototype);
    };
    return StatsIGMPRepository;
  }(Repository));
  var instance = new StatsIGMPRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/statsHPNA", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/features", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var Features = require("lib/architecture/features");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var MODEL_NAME = "statsHPNA";
  var MAC_ADDRESS_MODEL_NAME = "macAddressHPNA";
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device/HPNA/Interfaces/Interface[@uid='1']/Stats",
    requiredFeatures: [Features.HPNA],
    packetsReceived: {
      path: "./PacketsReceived",
      defaultValue: 0
    },
    packetsSent: {
      path: "./PacketsSent",
      defaultValue: 0
    },
    bytesReceived: {
      path: "./BytesReceived",
      defaultValue: 0
    },
    bytesSent: {
      path: "./BytesSent",
      defaultValue: 0
    },
    errorsReceived: {
      path: "./ErrorsReceived",
      defaultValue: 0
    },
    errorsSent: {
      path: "./ErrorsSent",
      defaultValue: 0
    },
    discardPacketsReceived: {
      path: "./DiscardPacketsReceived",
      defaultValue: 0
    },
    discardPacketsSent: {
      path: "./DiscardPacketsSent",
      defaultValue: 0
    },
    getReceiveErrorsPct: function() {
      var result = ((this.errorsReceived + this.discardPacketsReceived) * 100 / this.packetsReceived).toFixed(2);
      if (isNaN(result)) {
        result = 0;
      }
      return result;
    },
    getSendErrorsPct: function() {
      var result = ((this.errorsSent + this.discardPacketsSent) * 100 / this.packetsSent).toFixed(2);
      if (isNaN(result)) {
        result = 0;
      }
      return result;
    }
  });
  dataMapper.registerModelMapping(MAC_ADDRESS_MODEL_NAME, {mac: {
      path: "Device/HPNA/Interfaces/Interface[@uid='1']/MACAddress",
      requiredFeatures: [Features.HPNA],
      defaultValue: ""
    }});
  var StatsHPNARepository = (function(_super) {
    __extends(StatsHPNARepository, _super);
    function StatsHPNARepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {
        name: null,
        packetsReceived: null,
        packetsSent: null,
        bytesReceived: null,
        bytesSent: null,
        receiveErrorsPct: null,
        sendErrorsPct: null,
        errorsReceived: null,
        errorsSent: null,
        discardPacketsReceived: null,
        discardPacketsSent: null
      };
      _this.macPrototype = {mac: null};
      return _this;
    }
    StatsHPNARepository.prototype.getSingle = function(prototype) {
      return this.dataMapper.getSingle(MODEL_NAME, prototype);
    };
    StatsHPNARepository.prototype.getSingleMacAddress = function(prototype) {
      return this.dataMapper.getSingle(MAC_ADDRESS_MODEL_NAME, prototype);
    };
    return StatsHPNARepository;
  }(Repository));
  var instance = new StatsHPNARepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/logs/mac", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  function forEachMacAddressIn(text, cb) {
    var re = /(?:[A-Fa-f0-9]{2}[:-]){5}(?:[A-Fa-f0-9]{2})/g;
    var match;
    while ((match = re.exec(text)) != null) {
      cb(match[0]);
    }
  }
  function forEachDistinctMacAddressIn(text, cb) {
    var distinct = [];
    forEachMacAddressIn(text, function(mac) {
      if (distinct.indexOf(mac) < 0) {
        cb(mac);
        distinct.push(mac);
      }
    });
  }
  module.exports = {forEachDistinctMacAddressIn: forEachDistinctMacAddressIn};
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/tools/logs", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/uiHelper", "app/lib/popup/PopupHelper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var uiHelper = require("lib/modemUI/uiHelper");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/advancedtools/tools/logs",
    parent: "#content"
  };
  controller.registerView(view);
  var tableLines = [];
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCloseButtonClick = function(event) {
    view.popupHelper.redirect();
  };
  view.getFilterError = function() {
    return $("#filterError");
  };
  view.getFilterWarning = function() {
    return $("#filterWarning");
  };
  view.getFilterInformational = function() {
    return $("#filterInformational");
  };
  view.getFilterCustomRadioButton = function() {
    return $("#featureFilter-Custom");
  };
  view.getFilterAllRadioButton = function() {
    return $("#featureFilter-All");
  };
  view.getFeatures = function() {
    return $("#features");
  };
  view.getResultTable = function() {
    return $("table#systemLogTable");
  };
  view.getCheckbox = function() {
    return $("form[name='system-logs-settings'] input[type='checkbox']");
  };
  view.getExportButton = function() {
    return $("#export");
  };
  view.getFeatureCheckbox = function() {
    return $("#features input[type='checkbox']");
  };
  view.handleCheckboxClick = function() {
    var filters = getListOfSelectedFilters();
    var modules = view.getFeatureCheckbox().filter(":checked");
    tableLines.hide();
    if (filters.length > 0 && modules.length > 0) {
      applyFilterCriteria("tr", modules, filters);
    }
  };
  view.handleFilterCustomRadioButtonClick = function() {
    view.getFeatures().slideDown();
  };
  view.handleFilterAllRadioButtonClick = function() {
    var filters = getListOfSelectedFilters();
    var selectedFilters = createSelectedFiltersExpression("tr", "level", filters);
    view.getResultTable().find(selectedFilters).show();
    view.getFeatureCheckbox().attr("checked", "checked");
    var modules = view.getFeatureCheckbox().filter(":checked");
    applyFilterCriteria("tr", modules, filters);
    view.getFeatures().slideUp();
  };
  view.handleExportButton = function() {
    uiHelper.openWindowWithMarkup(view.getResultTable().parent());
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.popupHelper = new PopupHelper(view, data);
    view.getCloseButton().unbind("click").click(view.handleCloseButtonClick);
    view.getFilterCustomRadioButton().click(view.handleFilterCustomRadioButtonClick);
    view.getFilterAllRadioButton().click(view.handleFilterAllRadioButtonClick);
    view.getCheckbox().click(view.handleCheckboxClick);
    view.getExportButton().click(view.handleExportButton);
    tableLines = view.getResultTable().find("tbody tr");
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  function createSelectedFiltersExpression(element, expression, list) {
    var selector = "";
    $.each(list, function(index, checkbox) {
      selector = element + "[" + expression + "='" + $(checkbox).val() + "']," + selector;
    });
    selector = selector.substring(0, selector.length - 1);
    return selector;
  }
  function applyFilterCriteria(element, modules, filters) {
    $.each(modules, function(index, module) {
      var moduleExpression = element + "[module='" + $(module).val() + "']";
      var selector = "";
      $.each(filters, function(index, filter) {
        var filterExpression = "[level='" + $(filter).val() + "']";
        selector = selector + moduleExpression + filterExpression + ",";
      });
      selector = selector.substring(0, selector.length - 1);
      view.getResultTable().find(selector).show();
    });
  }
  function getListOfSelectedFilters() {
    var list = [];
    if (view.getFilterError().is(":checked")) {
      list.push(view.getFilterError());
    }
    if (view.getFilterWarning().is(":checked")) {
      list.push(view.getFilterWarning());
    }
    if (view.getFilterInformational().is(":checked")) {
      list.push(view.getFilterInformational());
    }
    return list;
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/fibeVoiceServiceTest", ["js/bundled/q", "lib/architecture/repository", "lib/architecture/dataMapper"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Q = require("js/bundled/q");
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var MODEL_NAME = "fibeVoiceServiceTest";
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device/Services/VoiceServices/VoiceService[@uid='1']",
    reset: {
      path: "./VoiceProfiles/VoiceProfile[@uid='1']/Reset",
      defaultValue: false
    },
    line1Selector: {
      path: "./PhyInterfaces/PhyInterface[Alias='FXS1']/Tests/TestSelector",
      defaultValue: ""
    },
    line1State: {
      path: "./PhyInterfaces/PhyInterface[Alias='FXS1']/Tests/TestState",
      defaultValue: ""
    },
    line2Selector: {
      path: "./PhyInterfaces/PhyInterface[Alias='FXS2']/Tests/TestSelector",
      defaultValue: ""
    },
    line2State: {
      path: "./PhyInterfaces/PhyInterface[Alias='FXS2']/Tests/TestState",
      defaultValue: ""
    }
  });
  var FibeVoiceServiceTest = (function(_super) {
    __extends(FibeVoiceServiceTest, _super);
    function FibeVoiceServiceTest(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {
        line1Selector: null,
        line1State: null,
        line2Selector: null,
        line2State: null,
        reset: null
      };
      _this.TestSelector = {
        HAZARDPOTENTIAL: "HAZARDPOTENTIAL",
        FOREIGNVOLTAGE: "FOREIGNVOLTAGE",
        RESISTIVEFAULTS: "RESISTIVEFAULTS",
        OFFHOOK: "OFFHOOK",
        REN: "REN",
        RINGTEST: "RINGTEST"
      };
      _this.TestState = {
        NONE: "NONE",
        REQUESTED: "REQUESTED",
        COMPLETE: "COMPLETE",
        ERROR_TESTNOTSUPPORTED: "ERROR_TESTNOTSUPPORTED"
      };
      _this.Line1 = "FXS1";
      _this.Line2 = "FXS2";
      return _this;
    }
    FibeVoiceServiceTest.prototype.find = function() {
      var _this = this;
      return this.dataMapper.getSingle(this.modelName, this.advancedPrototype).then(function(result) {
        if (result.line1State !== void 0)
          result.line1State = _this.TestState.NONE;
        if (result.line2State !== void 0)
          result.line2State = _this.TestState.NONE;
        return result;
      });
    };
    FibeVoiceServiceTest.prototype.dataForLineTest = function(testId, lineId) {
      switch (lineId) {
        case this.Line1:
          return {
            line1Selector: testId,
            line1State: this.TestState.REQUESTED
          };
        case this.Line2:
          return {
            line2Selector: testId,
            line2State: this.TestState.REQUESTED
          };
        default:
          throw new Error("Invalid line identifier");
      }
    };
    FibeVoiceServiceTest.prototype.prototypeForLineListener = function(lineId) {
      switch (lineId) {
        case this.Line1:
          return {line1State: null};
        case this.Line2:
          return {line2State: null};
        default:
          throw new Error("Invalid line identifier");
      }
    };
    FibeVoiceServiceTest.prototype.runTestForLine = function(testId, lineId) {
      var _this = this;
      return Q(void 0).then(function() {
        return _this.dataForLineTest(testId, lineId);
      }).then(function(data) {
        return _this.dataMapper.update(_this.modelName, data);
      });
    };
    FibeVoiceServiceTest.prototype.runRingTestForLine = function(lineId) {
      return this.runTestForLine(this.TestSelector.RINGTEST, lineId);
    };
    FibeVoiceServiceTest.prototype.reset = function() {
      return this.dataMapper.update(this.modelName, {reset: 1});
    };
    FibeVoiceServiceTest.prototype.listenToLine = function(lineId, callback) {
      var _this = this;
      return Q(void 0).then(function() {
        return _this.prototypeForLineListener(lineId);
      }).then(function(prototype) {
        return _this.dataMapper.listenToSingle(_this.modelName, prototype, callback);
      });
    };
    FibeVoiceServiceTest.prototype.checkTestStateForLine = function(stateData, lineId) {
      switch (lineId) {
        case this.Line1:
          return this.isStateRequested(stateData.line1State);
        case this.Line2:
          return this.isStateRequested(stateData.line2State);
        default:
          throw new Error("Invalid line identifier");
      }
    };
    FibeVoiceServiceTest.prototype.isStateRequested = function(state) {
      return state == this.TestState.REQUESTED;
    };
    return FibeVoiceServiceTest;
  }(Repository));
  var instance = new FibeVoiceServiceTest(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/utilsNslookup", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/dataHelper/client", "lib/architecture/capability/formatValidator", "lib/architecture/capability/requiredValidator", "lib/wrapper/jquery", "js/bundled/q", "lib/modemUI/utilities", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var client = require("lib/architecture/dataHelper/client");
  var FormatValidator = require("lib/architecture/capability/formatValidator");
  var RequiredValidator = require("lib/architecture/capability/requiredValidator");
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var utilities = require("lib/modemUI/utilities");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var MODEL_NAME = "utilsNslookup";
  var RESULTS_MODEL_NAME = "utilsNslookupResults";
  var DIAGNOSTICS_STATE_XPATH = "Device/DNS/Diagnostics/NSLookupDiagnostics/DiagnosticsState";
  var REQUESTED_STATE = "REQUESTED";
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device/DNS/Diagnostics/NSLookupDiagnostics",
    host: {
      path: "./HostName",
      defaultValue: ""
    },
    numRepetitions: {
      path: "./NumberOfRepetitions",
      defaultValue: 0
    },
    diagnosticsState: {
      path: "./DiagnosticsState",
      defaultValue: ""
    },
    validate: function(appender) {
      new RequiredValidator(appender).validate(this.host, "host");
      new FormatValidator(appender, FormatValidator.host).validate(this.host, "host");
    }
  });
  dataMapper.registerModelMapping(RESULTS_MODEL_NAME, {
    path: "Device/DNS/Diagnostics/NSLookupDiagnostics/Results/Result",
    serverAddress: {
      path: "./DNSServerIP",
      defaultValue: ""
    },
    answer: {
      path: "./AnswerType",
      defaultValue: ""
    },
    name: {
      path: "./HostNameReturned",
      defaultValue: ""
    },
    ipAddress: {
      path: "./IPAddresses",
      defaultValue: ""
    },
    responseTime: {
      path: "./ResponseTime",
      defaultValue: 0
    },
    resultStatus: {
      path: "./Status",
      defaultValue: "Status"
    }
  });
  var UtilsNslookupRepository = (function(_super) {
    __extends(UtilsNslookupRepository, _super);
    function UtilsNslookupRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {
        host: null,
        numRepetitions: null,
        diagnosticsState: null,
        serverAddress: null,
        answer: null,
        name: null,
        ipAddress: null,
        responseTime: null,
        resultStatus: null
      };
      _this.resultsPrototype = {
        serverAddress: null,
        answer: null,
        name: null,
        ipAddress: null,
        responseTime: 0,
        resultStatus: null
      };
      _this.EXPECTED_LISTENER_XPATH = DIAGNOSTICS_STATE_XPATH;
      _this.REQUESTED_STATE = REQUESTED_STATE;
      _this.COMPLETE = "COMPLETE";
      return _this;
    }
    UtilsNslookupRepository.prototype.getSingle = function(prototype) {
      return this.dataMapper.getSingle(MODEL_NAME, prototype);
    };
    UtilsNslookupRepository.prototype.update = function(obj) {
      return this.dataMapper.update(MODEL_NAME, obj);
    };
    UtilsNslookupRepository.prototype.validate = function(obj) {
      return this.dataMapper.validate(MODEL_NAME, obj);
    };
    UtilsNslookupRepository.prototype.findResults = function(prototype, searchCriteria) {
      return this.dataMapper.getAllObjects(RESULTS_MODEL_NAME, prototype, searchCriteria);
    };
    UtilsNslookupRepository.prototype.listenToSingle = function(prototype, callback) {
      return this.dataMapper.listenToSingle(MODEL_NAME, {diagnosticsState: null}, callback);
    };
    UtilsNslookupRepository.prototype.doNslookup = function(params) {
      var _this = this;
      var deferredTimeout = 500000;
      var deferred = Q.defer();
      var self = this;
      var listener = {};
      function onDiagnosticStateChange(value, capability, rxpath) {
        var _this = this;
        if (rxpath == DIAGNOSTICS_STATE_XPATH) {
          if (value !== REQUESTED_STATE) {
            self.getSingle(self.advancedPrototype).then(function(data) {
              deferred.resolve(data);
            }).fail(function(e) {
              errorConsole.error("Get failed for utilsNslookup: %O", e);
              deferred.reject("Failed to load Nslookup results");
            }).fin(function() {
              _this.dataMapper.removeListener(listener);
            });
          }
        }
      }
      if (client.isStub()) {
        self.getSingle(self.advancedPrototype).then(function(data) {
          deferred.resolve(data);
        }).fail(function(e) {
          errorConsole.error("Get failed for utilsNslookup: %O", e);
          deferred.reject("Failed to load Nslookup results");
        });
      } else {
        this.listenToSingle({diagnosticsState: null}, onDiagnosticStateChange).then(function(data) {
          listener = data;
          var nslookupRequest = $.extend({}, params, {diagnosticsState: REQUESTED_STATE});
          _this.update(nslookupRequest).fail(function(e) {
            errorConsole.error("Could not update for xmo update: %O", e);
            deferred.reject("Could not update for xmo update.");
          });
        }).fail(function(e) {
          errorConsole.error("Could not listenToSingle for doNslookup: %O", e);
          deferred.reject("Could not listenToSingle for doNslookup.");
        });
      }
      return deferred.promise.timeout(deferredTimeout);
    };
    return UtilsNslookupRepository;
  }(Repository));
  var instance = new UtilsNslookupRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/utilsTraceroute", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/dataHelper/client", "lib/architecture/capability/formatValidator", "lib/architecture/capability/requiredValidator", "js/bundled/q", "lib/wrapper/jquery", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var client = require("lib/architecture/dataHelper/client");
  var FormatValidator = require("lib/architecture/capability/formatValidator");
  var RequiredValidator = require("lib/architecture/capability/requiredValidator");
  var Q = require("js/bundled/q");
  var $ = require("lib/wrapper/jquery");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var MODEL_NAME = "utilsTraceroute";
  var HOPS_MODEL_NAME = "utilsTracerouteHops";
  var DIAGNOSTICS_STATE_XPATH = "Device/IP/Diagnostics/TraceRoute/DiagnosticsState";
  var REQUESTED_STATE = "REQUESTED";
  var NON_REQUESTED_STATES = {
    COMPLETE: "COMPLETE",
    ERROR_CANNOTRESOLVEHOSTNAME: "ERROR_CANNOTRESOLVEHOSTNAME",
    ERROR_MAXHOPCOUNTEXCEEDED: "ERROR_MAXHOPCOUNTEXCEEDED",
    NONE: "NONE"
  };
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device/IP/Diagnostics/TraceRoute",
    host: {
      path: "./Host",
      defaultValue: ""
    },
    protocol: {
      path: "./ProtocolVersion",
      defaultValue: ""
    },
    numTries: {
      path: "./NumberOfTries",
      defaultValue: 0
    },
    maxHopCount: {
      path: "./MaxHopCount",
      defaultValue: 0
    },
    diagnosticsState: {
      path: "./DiagnosticsState",
      defaultValue: ""
    },
    validate: function(appender) {
      new RequiredValidator(appender).validate(this.host, "host");
      new FormatValidator(appender, FormatValidator.host).validate(this.host, "host");
    }
  });
  dataMapper.registerModelMapping(HOPS_MODEL_NAME, {
    path: "Device/IP/Diagnostics/TraceRoute/RouteHops/RouteHop",
    rtTimes: {
      path: "./RTTimes",
      defaultValue: 0
    },
    host: {
      path: "./Host",
      defaultValue: ""
    },
    hostAddress: {
      path: "./HostAddress",
      defaultValue: ""
    }
  });
  var UtilsTracerouteRepository = (function(_super) {
    __extends(UtilsTracerouteRepository, _super);
    function UtilsTracerouteRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.NON_REQUESTED_STATES = NON_REQUESTED_STATES;
      _this.EXPECTED_LISTENER_XPATH = DIAGNOSTICS_STATE_XPATH;
      _this.REQUESTED_STATE = REQUESTED_STATE;
      _this.advancedPrototype = {
        host: null,
        protocol: null,
        numTries: null,
        maxHopCount: null,
        diagnosticsState: null,
        rtTimes: null,
        hosts: null
      };
      _this.hopsPrototype = {
        uid: null,
        rtTimes: null,
        host: null,
        hostAddress: null
      };
      return _this;
    }
    UtilsTracerouteRepository.prototype.getSingle = function(prototype) {
      return this.dataMapper.getSingle(MODEL_NAME, prototype);
    };
    UtilsTracerouteRepository.prototype.update = function(obj) {
      return this.dataMapper.update(MODEL_NAME, obj);
    };
    UtilsTracerouteRepository.prototype.validate = function(obj) {
      return this.dataMapper.validate(MODEL_NAME, obj);
    };
    UtilsTracerouteRepository.prototype.findHops = function(prototype, searchCriteria) {
      return this.dataMapper.getAllObjects(HOPS_MODEL_NAME, prototype, searchCriteria);
    };
    UtilsTracerouteRepository.prototype.listenToSingle = function(prototype, callback) {
      return this.dataMapper.listenToSingle(MODEL_NAME, prototype, callback);
    };
    UtilsTracerouteRepository.prototype.doTraceroute = function(params) {
      var deferredTimeout = 600000;
      var deferred = Q.defer();
      var self = this;
      var listener = {};
      function onDiagnosticStateChange(value, capability, rxpath) {
        if (rxpath == DIAGNOSTICS_STATE_XPATH) {
          if (value !== REQUESTED_STATE) {
            self.getSingle(self.advancedPrototype).then(function(data) {
              deferred.resolve(data);
            }).fail(function(e) {
              errorConsole.error("Get failed for utilsTraceroute: %O", e);
              deferred.reject("Failed to load traceroute results");
            }).fin(function() {
              dataMapper.removeListener(listener);
            });
          }
        }
      }
      if (client.isStub()) {
        self.getSingle(self.advancedPrototype).then(function(data) {
          deferred.resolve(data);
        }).fail(function(e) {
          errorConsole.error("Get failed for utilsTraceroute: %O", e);
          deferred.reject("Failed to load traceroute results");
        });
      } else {
        this.listenToSingle({diagnosticsState: null}, onDiagnosticStateChange).then(function(data) {
          listener = data;
          var tracerouteRequest = $.extend({}, params, {diagnosticsState: REQUESTED_STATE});
          self.update(tracerouteRequest).fail(function(e) {
            errorConsole.error("Could not update for xmo update: %O", e);
            deferred.reject("Could not update for xmo update.");
          });
        }).fail(function(e) {
          errorConsole.error("Could not listenToSingle for doPing: %O", e);
          deferred.reject("Could not listenToSingle for doPing.");
        });
      }
      return deferred.promise.timeout(deferredTimeout);
    };
    return UtilsTracerouteRepository;
  }(Repository));
  var instance = new UtilsTracerouteRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/utilsPing", ["lib/wrapper/jquery", "js/bundled/q", "lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/capability/requiredValidator", "lib/architecture/capability/maxValueValidator", "lib/architecture/capability/minValueValidator", "lib/architecture/capability/formatValidator", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var RequiredValidator = require("lib/architecture/capability/requiredValidator");
  var MaxValueValidator = require("lib/architecture/capability/maxValueValidator");
  var MinValueValidator = require("lib/architecture/capability/minValueValidator");
  var FormatValidator = require("lib/architecture/capability/formatValidator");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var MODEL_NAME = "utilsPing";
  var DIAGNOSTICS_STATE_XPATH = "Device/IP/Diagnostics/IPPing/DiagnosticsState";
  var REQUESTED_STATE = "REQUESTED";
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device/IP/Diagnostics/IPPing",
    host: {
      path: "./Host",
      defaultValue: undefined
    },
    numPing: {
      path: "./NumberOfRepetitions",
      defaultValue: undefined
    },
    protocol: {
      path: "./ProtocolVersion",
      defaultValue: undefined
    },
    diagnosticsState: {
      path: "./DiagnosticsState",
      defaultValue: ""
    },
    dataBlockSize: {
      path: "./DataBlockSize",
      defaultValue: 0
    },
    successCount: {
      path: "./SuccessCount",
      defaultValue: 0
    },
    failureCount: {
      path: "./FailureCount",
      defaultValue: 0
    },
    avgResponseTime: {
      path: "./AverageResponseTime",
      defaultValue: 0
    },
    minResponseTime: {
      path: "./MinimumResponseTime",
      defaultValue: 0
    },
    maxResponseTime: {
      path: "./MaximumResponseTime",
      defaultValue: 0
    },
    validate: function(appender) {
      new RequiredValidator(appender).validate(this.host, "host");
      new FormatValidator(appender, FormatValidator.host).validate(this.host, "host");
      new RequiredValidator(appender).validate(this.numPing, "numPing");
      new MinValueValidator(appender, 1).validate(this.numPing, "numPing");
      new MaxValueValidator(appender, 50).validate(this.numPing, "numPing");
    }
  });
  var UtilsPingRepository = (function(_super) {
    __extends(UtilsPingRepository, _super);
    function UtilsPingRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {
        host: null,
        numPing: null,
        protocol: null,
        diagnosticsState: null,
        dataBlockSize: null,
        successCount: null,
        failureCount: null,
        avgResponseTime: null,
        minResponseTime: null,
        maxResponseTime: null
      };
      _this.EXPECTED_LISTENER_XPATH = DIAGNOSTICS_STATE_XPATH;
      _this.REQUESTED_STATE = REQUESTED_STATE;
      return _this;
    }
    UtilsPingRepository.prototype.getSingle = function(prototype) {
      return this.dataMapper.getSingle(this.modelName, prototype);
    };
    UtilsPingRepository.prototype.update = function(obj) {
      return this.dataMapper.update(MODEL_NAME, obj);
    };
    UtilsPingRepository.prototype.validate = function(obj) {
      return this.dataMapper.validate(MODEL_NAME, obj);
    };
    UtilsPingRepository.prototype.listenToSingle = function(prototype, callback) {
      return this.dataMapper.listenToSingle(this.modelName, {diagnosticsState: null}, callback);
    };
    UtilsPingRepository.prototype.doPing = function(params) {
      var _this = this;
      var deferredTimeout = parseInt(params.numPing, 10) * 30000;
      var deferred = Q.defer();
      var listener = {};
      function onError(err) {
        errorConsole.error("Could not update for xmo update: %O", err);
        deferred.reject("Could not update for xmo update.");
      }
      this.listenToSingle({}, function(v) {
        if (v !== REQUESTED_STATE) {
          _this.getSingle(_this.advancedPrototype).then(function(data) {
            return deferred.resolve(data);
          }).fail(onError).fin(function() {
            return _this.dataMapper.removeListener(listener);
          });
        }
      }).then(function(data) {
        listener = data;
        _this.update($.extend({}, params, {diagnosticsState: REQUESTED_STATE})).fail(onError);
      }).fail(onError);
      return deferred.promise.timeout(deferredTimeout);
    };
    return UtilsPingRepository;
  }(Repository));
  var instance = new UtilsPingRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/utilsNetinf", ["lib/wrapper/jquery", "js/bundled/q", "lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/capability/requiredValidator", "lib/architecture/capability/maxValueValidator", "lib/architecture/capability/minValueValidator", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var RequiredValidator = require("lib/architecture/capability/requiredValidator");
  var MaxValueValidator = require("lib/architecture/capability/maxValueValidator");
  var MinValueValidator = require("lib/architecture/capability/minValueValidator");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var MODEL_NAME = "utilsNetinf";
  var REQUESTED_STATE = "REQUESTED";
  var DIAGNOSTICS_STATE_XPATH = "Device/HPNA/Diagnostics/PHYThroughput/DiagnosticsState";
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device/HPNA/Diagnostics/PHYThroughput",
    numPackets: {
      path: "./NumPacketsInBurst",
      defaultValue: undefined
    },
    passThresholdMaxPerDevice: {
      path: "./PassThresholdMaxPerDevice",
      defaultValue: 0
    },
    passThresholdMinReceivePower: {
      path: "./PassThresholdMinReceivePower",
      defaultValue: 0
    },
    passThresholdMinSNR: {
      path: "./PassThresholdMinSNR",
      defaultValue: 0
    },
    passThresholdMinRate: {
      path: "./PassThresholdMinRate",
      defaultValue: 0
    },
    diagnosticsState: {
      path: "./DiagnosticsState",
      defaultValue: 0
    },
    validate: function(appender) {
      if (this.numPackets !== void 0) {
        new RequiredValidator(appender).validate(this.numPackets, "numPackets");
        new MinValueValidator(appender, 1).validate(this.numPackets, "numPackets");
        new MaxValueValidator(appender, 100000).validate(this.numPackets, "numPackets");
      }
    }
  });
  var UtilsNetinfRepository = (function(_super) {
    __extends(UtilsNetinfRepository, _super);
    function UtilsNetinfRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {
        uid: null,
        numPackets: null,
        packetsReceived: null,
        per: null,
        rate: null,
        receivePower: null,
        snr: null,
        attenuation: null,
        diagnosticsState: null,
        sourceDevice: null,
        passThresholdMaxPerDevice: null,
        passThresholdMinReceivePower: null,
        passThresholdMinSNR: null,
        passThresholdMinRate: null,
        destinationDevice: null,
        testDateTime: null,
        resultPassed: null
      };
      _this.DIAGNOSTICS_STATE_XPATH = DIAGNOSTICS_STATE_XPATH;
      _this.DIAGNOSTICS_STATES = {
        NONE: "NONE",
        REQUESTED: "REQUESTED",
        COMPLETE: "COMPLETE",
        ERROR_FAILTOENABLECERT: "ERROR_FAILTOENABLECERT",
        ERROR_CERTCMDTIMEOUT: "ERROR_CERTCMDTIMEOUT",
        ERROR_UNSUPPORTEDOPCODE: "ERROR_UNSUPPORTEDOPCODE",
        ERROR_INVALIDPARAM: "ERROR_INVALIDPARAM",
        ERROR_UNSUPPORTEDCMDSEGMENT: "ERROR_UNSUPPORTEDCMDSEGMENT",
        ERROR_UNSUPPORTEDDATAGEN: "ERROR_UNSUPPORTEDDATAGEN",
        ERROR_INVALIDSEQUENCE: "ERROR_INVALIDSEQUENCE",
        ERROR_INVALIDFRAME: "ERROR_INVALIDFRAME",
        ERROR_INVALIDOPCODE: "ERROR_INVALIDOPCODE"
      };
      _this.references = null;
      _this.previousTestRepository = null;
      _this.testResultRepository = null;
      _this.previousTestResultRepository = null;
      _this.previousTestRepository = new PreviousTestRepository(_this.dataMapper);
      _this.testResultRepository = new TestResultRepository(_this.dataMapper);
      _this.previousTestResultRepository = new PreviousTestResultRepository(_this.dataMapper);
      return _this;
    }
    UtilsNetinfRepository.prototype.validate = function(obj) {
      return this.dataMapper.validate(this.modelName, obj);
    };
    UtilsNetinfRepository.prototype._getSingle = function(prototype) {
      return this.dataMapper.getSingle(this.modelName, prototype);
    };
    UtilsNetinfRepository.prototype._update = function(obj) {
      return this.dataMapper.update(this.modelName, obj);
    };
    UtilsNetinfRepository.prototype.listenToSingle = function(prototype, callback) {
      return this.dataMapper.listenToSingle(this.modelName, prototype, callback);
    };
    UtilsNetinfRepository.prototype.getTestResults = function() {
      return this.doFindAndCheckResults(this.testResultRepository.find(this.advancedPrototype));
    };
    UtilsNetinfRepository.prototype.findPreviousTests = function(prototype, searchCriteria) {
      return this.previousTestRepository.find(prototype, searchCriteria);
    };
    UtilsNetinfRepository.prototype.getPreviousTestResults = function(param) {
      return this.doFindAndCheckResults(this.previousTestResultRepository.find(this.advancedPrototype, param));
    };
    UtilsNetinfRepository.prototype.doFindAndCheckResults = function(findPromise) {
      var _this = this;
      var deferred = Q.defer();
      findPromise.then(function(data) {
        return deferred.resolve(_this.checkTestResult(data.map(function(v) {
          return $.extend({}, _this.references || {}, v);
        })));
      }).fail(function(e) {
        errorConsole.error("Get failed for doNetInf: %O", e);
        deferred.reject("Failed to load doNetInf results");
      });
      return deferred.promise.timeout(3000);
    };
    UtilsNetinfRepository.prototype.checkTestResult = function(data) {
      data.forEach(function(v) {
        v.resultPassed = !(v.packetsReceived < v.numPackets || v.rate < v.passThresholdMinRate || v.snr < v.passThresholdMinSNR || v.per > v.passThresholdMaxPerDevice || v.attenuation > v.passThresholdMinReceivePower);
      });
      return data;
    };
    UtilsNetinfRepository.prototype.getReferences = function() {
      var _this = this;
      return this._getSingle(this.advancedPrototype).timeout(3000).then(function(data) {
        return (_this.references = data);
      }).fail(function(e) {
        errorConsole.error("Get failed for doNetInf: %O", e);
        return Q.reject("Failed to load doNetInf references data");
      });
    };
    UtilsNetinfRepository.prototype.doNetInf = function(params) {
      var _this = this;
      var deferred = Q.defer();
      var listener = {};
      function successful(diagnosticsState, results) {
        deferred.resolve({
          diagnosticsState: diagnosticsState,
          results: results
        });
      }
      function failed(e) {
        errorConsole.error("Get failed for doNetInf: %O", e);
        deferred.reject("Failed to load doNetInf results");
      }
      this.listenToSingle({diagnosticsState: null}, function(diagnosticsState, capability, rxpath) {
        if (diagnosticsState !== REQUESTED_STATE) {
          dataMapper.removeListener(listener);
          if (diagnosticsState == _this.DIAGNOSTICS_STATES.COMPLETE) {
            _this.getReferences().then(function() {
              _this.getTestResults().then(function(results) {
                return successful(diagnosticsState, results);
              }).fail(failed);
            }).fail(failed);
          } else {
            successful(diagnosticsState, []);
          }
        }
      }).then(function(data) {
        listener = data;
        return _this._update($.extend({}, params, {diagnosticsState: REQUESTED_STATE})).fail(function(e) {
          errorConsole.error("Could not update for xmo update: %O", e);
          deferred.reject("Could not update for xmo update.");
        });
      }).fail(function(e) {
        errorConsole.error("Could not listenToSingle for doNetInf: %O", e);
        deferred.reject("Could not listenToSingle for doNetInf.");
      });
      return deferred.promise.timeout(10 * 60 * 1000);
    };
    return UtilsNetinfRepository;
  }(Repository));
  var SECONDARY_MODEL_NAME = "utilsNetinf_Secondary";
  dataMapper.registerModelMapping(SECONDARY_MODEL_NAME, {
    path: "Device/HPNA/Diagnostics/PHYThroughput/Results/Result",
    rate: {
      path: "./PHYRate",
      defaultValue: 0
    },
    snr: {
      path: "./SNR",
      defaultValue: 0
    },
    per: {
      path: "./PER",
      defaultValue: 0
    },
    attenuation: {
      path: "./Attenuation",
      defaultValue: 0
    },
    sourceDevice: {
      path: "./SrcMACAddress",
      defaultValue: ""
    },
    destinationDevice: {
      path: "./DestMACAddress",
      defaultValue: ""
    },
    packetsReceived: {
      path: "./PacketsReceived",
      defaultValue: 0
    }
  });
  var TestResultRepository = (function(_super) {
    __extends(TestResultRepository, _super);
    function TestResultRepository(dataMapper) {
      return _super.call(this, SECONDARY_MODEL_NAME, dataMapper) || this;
    }
    TestResultRepository.prototype.find = function(prototype, searchCriteria) {
      return this.dataMapper.getAllObjects(this.modelName, prototype, searchCriteria);
    };
    return TestResultRepository;
  }(Repository));
  var PREV_TESTS_MODEL_NAME = "utilsNetinf_PrevTests";
  dataMapper.registerModelMapping(PREV_TESTS_MODEL_NAME, {
    path: "Device/HPNA/Diagnostics/PHYThroughput/PreviousTests/PreviousTest",
    testDateTime: {
      path: "./TestDateTime",
      defaultValue: "2012-12-31T00:59:58-0500"
    },
    diagnosticsState: {
      path: "./DiagnosticsState",
      defaultValue: "DiagnosticsState"
    },
    numPackets: {
      path: "./NumPacketsInBurst",
      defaultValue: 0
    }
  });
  var PreviousTestRepository = (function(_super) {
    __extends(PreviousTestRepository, _super);
    function PreviousTestRepository(dataMapper) {
      return _super.call(this, PREV_TESTS_MODEL_NAME, dataMapper) || this;
    }
    PreviousTestRepository.prototype.get = function(prototype, uid) {
      return this.dataMapper.getByKey(this.modelName, prototype, uid);
    };
    PreviousTestRepository.prototype.find = function(prototype, searchCriteria) {
      return this.dataMapper.getAllObjects(this.modelName, prototype, searchCriteria);
    };
    return PreviousTestRepository;
  }(Repository));
  var PREVIOUS_TEST_RESULT_MODEL_NAME = "utilsNetinf_PreviousTestResult";
  dataMapper.registerModelMapping(PREVIOUS_TEST_RESULT_MODEL_NAME, {
    path: "Device/HPNA/Diagnostics/PHYThroughput/PreviousTests/PreviousTest/Results/Result",
    rate: {
      path: "./PHYRate",
      defaultValue: 0
    },
    snr: {
      path: "./SNR",
      defaultValue: 0
    },
    per: {
      path: "./PER",
      defaultValue: 0
    },
    attenuation: {
      path: "./Attenuation",
      defaultValue: 0
    },
    sourceDevice: {
      path: "./SrcMACAddress",
      defaultValue: ""
    },
    destinationDevice: {
      path: "./DestMACAddress",
      defaultValue: ""
    },
    packetsReceived: {
      path: "./PacketsReceived",
      defaultValue: 0
    },
    numPackets: {
      path: "Device/HPNA/Diagnostics/PHYThroughput/PreviousTests/PreviousTest/NumPacketsInBurst",
      defaultValue: 0
    }
  });
  var PreviousTestResultRepository = (function(_super) {
    __extends(PreviousTestResultRepository, _super);
    function PreviousTestResultRepository(dataMapper) {
      return _super.call(this, PREVIOUS_TEST_RESULT_MODEL_NAME, dataMapper) || this;
    }
    PreviousTestResultRepository.prototype.find = function(prototype, searchCriteria) {
      var filter = {};
      if (searchCriteria && searchCriteria.pid)
        filter["Device/HPNA/Diagnostics/PHYThroughput/PreviousTests/PreviousTest"] = {"@uid": searchCriteria.pid};
      return this.dataMapper.getAllObjects(this.modelName, prototype, filter);
    };
    return PreviousTestResultRepository;
  }(Repository));
  var instance = new UtilsNetinfRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/utilsNetper", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/dataModelTypes", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var DataModelTypes = require("lib/architecture/dataModelTypes");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var CSV_SPLIT = /\s*,\s*/;
  var MODEL_NAME = "utilsNetper";
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device/IP/Interfaces/Interface[@uid='1']/IPv4Addresses/IPv4Address[@uid='1']",
    localIP: {
      path: "./IPAddress",
      defaultValue: ""
    },
    duration: {
      path: "Device/HPNA/Diagnostics/PerformanceMonitoring/SampleInterval",
      defaultValue: 0
    }
  });
  var UtilsNetperRepository = (function(_super) {
    __extends(UtilsNetperRepository, _super);
    function UtilsNetperRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {
        uid: null,
        localIP: null,
        localDevice: null,
        duration: null,
        tx: null,
        rx: null,
        crc: null,
        dropped: null,
        loss: null,
        per: null,
        percentIdleTime: null,
        mac: null
      };
      _this.timePrototype = {time: null};
      _this.associatedDevicePrototype = {
        uid: null,
        mac: null
      };
      _this.nodePrototype = {
        uid: null,
        tx: null,
        rx: null,
        crc: null,
        dropped: null,
        loss: null,
        per: null,
        percentIdleTime: null,
        mac: null
      };
      _this.prevNodePrototype = {
        uid: null,
        mac: null,
        intervals: null
      };
      _this.currentTimeRepository = new CurrentTimeRepository(dataMapper);
      _this.previousTimeRepository = new PreviousTimeRepository(dataMapper);
      _this.associatedDevicesRepository = new AssociatedDevicesRepository(dataMapper);
      _this.currentNodeRepository = new CurrentNodeRepository(dataMapper);
      _this.previousNodeRepository = new PreviousNodeRepository(dataMapper);
      return _this;
    }
    UtilsNetperRepository.prototype.get = function(prototype, uid) {
      return this.dataMapper.getByKey(this.modelName, prototype, uid);
    };
    UtilsNetperRepository.prototype.getCurrTime = function(prototype) {
      return this.currentTimeRepository.get(prototype);
    };
    UtilsNetperRepository.prototype.getPrevTime = function(prototype) {
      return this.previousTimeRepository.get(prototype);
    };
    UtilsNetperRepository.prototype.findAssociatedDevices = function(prototype) {
      return this.associatedDevicesRepository.find(prototype);
    };
    UtilsNetperRepository.prototype.findCurrentNodes = function(prototype) {
      return this.currentNodeRepository.find(prototype);
    };
    UtilsNetperRepository.prototype.findPreviousNodes = function(prototype) {
      return this.previousNodeRepository.find(prototype);
    };
    return UtilsNetperRepository;
  }(Repository));
  var CURR_TIME_MODEL_NAME = "utilsNetper_CurTime";
  dataMapper.registerModelMapping(CURR_TIME_MODEL_NAME, {
    path: "Device/HPNA/Diagnostics/PerformanceMonitoring/Nodes",
    time: {
      path: "./CurrentStart",
      defaultValue: 0
    }
  });
  var CurrentTimeRepository = (function(_super) {
    __extends(CurrentTimeRepository, _super);
    function CurrentTimeRepository(dataMapper) {
      return _super.call(this, CURR_TIME_MODEL_NAME, dataMapper) || this;
    }
    CurrentTimeRepository.prototype.get = function(prototype) {
      return this.dataMapper.getSingle(this.modelName, prototype);
    };
    return CurrentTimeRepository;
  }(Repository));
  var PREV_TIME_MODEL_NAME = "utilsNetper_PrevTime";
  dataMapper.registerModelMapping(PREV_TIME_MODEL_NAME, {
    path: "Device/HPNA/Diagnostics/PerformanceMonitoring/X_OUI_PreviousIntervals",
    dataModelType: DataModelTypes.TR_181_Bell,
    DateTimeList: {defaultValue: []},
    getTime: function() {
      return this.DateTimeList && this.DateTimeList.split ? this.DateTimeList.split(CSV_SPLIT) : [];
    }
  });
  var PreviousTimeRepository = (function(_super) {
    __extends(PreviousTimeRepository, _super);
    function PreviousTimeRepository(dataMapper) {
      return _super.call(this, PREV_TIME_MODEL_NAME, dataMapper) || this;
    }
    PreviousTimeRepository.prototype.get = function(prototype) {
      return this.dataMapper.getSingle(this.modelName, prototype);
    };
    return PreviousTimeRepository;
  }(Repository));
  var ASSOCIATED_DEVICES_MODEL_NAME = "utilsNetper_AssociatedDevices";
  dataMapper.registerModelMapping(ASSOCIATED_DEVICES_MODEL_NAME, {
    path: "Device/HPNA/Interfaces/Interface[@uid='1']/AssociatedDevices/AssociatedDevice",
    mac: {
      path: "./MACAddress",
      defaultValue: ""
    }
  });
  var AssociatedDevicesRepository = (function(_super) {
    __extends(AssociatedDevicesRepository, _super);
    function AssociatedDevicesRepository(dataMapper) {
      return _super.call(this, ASSOCIATED_DEVICES_MODEL_NAME, dataMapper) || this;
    }
    AssociatedDevicesRepository.prototype.find = function(prototype) {
      return this.dataMapper.getAllObjects(this.modelName, prototype);
    };
    return AssociatedDevicesRepository;
  }(Repository));
  var CUR_NODE_MODEL_NAME = "utilsNetper_CurrentNode";
  dataMapper.registerModelMapping(CUR_NODE_MODEL_NAME, {
    path: "Device/HPNA/Diagnostics/PerformanceMonitoring/Nodes/Nodes/Node",
    percentIdleTime: {
      path: "./NodeUtilization",
      defaultValue: 0
    },
    mac: {
      path: "./MACAddress",
      defaultValue: ""
    },
    PacketsCrcErrored: {defaultValue: 0},
    PacketsCrcErroredHost: {defaultValue: 0},
    RxPacketsDropped: {defaultValue: 0},
    TxPacketsDropped: {defaultValue: 0},
    PacketsSent: {defaultValue: 0},
    PacketsReceived: {defaultValue: 0},
    getPer: function() {
      var per = this.getLoss() / (this.getTx() + this.getRx());
      return isNaN(per) ? 0 : per;
    },
    getLoss: function() {
      return this.getCrc() + this.getDropped();
    },
    getCrc: function() {
      return this.PacketsCrcErrored + this.PacketsCrcErroredHost;
    },
    getDropped: function() {
      return this.RxPacketsDropped + this.TxPacketsDropped;
    },
    getTx: function() {
      return Number(this.PacketsSent) || 0;
    },
    getRx: function() {
      return Number(this.PacketsReceived) || 0;
    }
  });
  var CurrentNodeRepository = (function(_super) {
    __extends(CurrentNodeRepository, _super);
    function CurrentNodeRepository(dataMapper) {
      return _super.call(this, CUR_NODE_MODEL_NAME, dataMapper) || this;
    }
    CurrentNodeRepository.prototype.find = function(prototype) {
      return this.dataMapper.getAllObjects(this.modelName, prototype);
    };
    return CurrentNodeRepository;
  }(Repository));
  var PREV_NODE_MODEL_NAME = "utilsNetper_PreviousNode";
  dataMapper.registerModelMapping(PREV_NODE_MODEL_NAME, {
    path: "Device/HPNA/Diagnostics/PerformanceMonitoring/X_OUI_PreviousIntervals/Nodes/Nodes/Node",
    dataModelType: DataModelTypes.TR_181_Bell,
    mac: {
      path: "./MACAddress",
      defaultValue: ""
    },
    PacketsSent: {defaultValue: ""},
    PacketsReceived: {defaultValue: ""},
    PacketsCrcErrored: {defaultValue: ""},
    TxPacketsDropped: {defaultValue: ""},
    RxPacketsDropped: {defaultValue: ""},
    getIntervals: function() {
      if (this.maxLength() != this.getTxList().length)
        warningConsole.warn("Insufficient intervals: PacketsSent... expected:", this.maxLength(), "got:", this.getTxList().length);
      if (this.maxLength() != this.getRxList().length)
        warningConsole.warn("Insufficient intervals: PacketsReceived... expected:", this.maxLength(), "got:", this.getRxList().length);
      if (this.maxLength() != this.getCrcList().length)
        warningConsole.warn("Insufficient intervals: PacketsCrcErrored... expected:", this.maxLength(), "got:", this.getCrcList().length);
      if (this.maxLength() != this.getTxDropList().length)
        warningConsole.warn("Insufficient intervals: TxPacketsDropped... expected:", this.maxLength(), "got:", this.getTxDropList().length);
      if (this.maxLength() != this.getRxDropList().length)
        warningConsole.warn("Insufficient intervals: RxPacketsDropped... expected:", this.maxLength(), "got:", this.getRxDropList().length);
      var intervals = [];
      for (var i = 0; i < this.maxLength(); i++) {
        var tx = Number(this.getTxList()[i]) || 0,
            rx = Number(this.getRxList()[i]) || 0,
            crc = Number(this.getCrcList()[i]) || 0,
            txDrop = Number(this.getTxDropList()[i]) || 0,
            rxDrop = Number(this.getRxDropList()[i]) || 0,
            dropped = txDrop + rxDrop,
            loss = dropped + crc;
        intervals.push({
          tx: tx,
          rx: rx,
          crc: crc,
          dropped: dropped,
          loss: loss
        });
      }
      return intervals;
    },
    maxLength: function() {
      return (this.intervalCount || (this.intervalCount = Math.max(this.getTxList().length, this.getRxList().length, this.getCrcList().length, this.getTxDropList().length, this.getRxDropList().length)));
    },
    getTxList: function() {
      return this.txList || (this.txList = this.splitIntervalssplitIntervals(this.PacketsSent));
    },
    getRxList: function() {
      return this.rxList || (this.rxList = this.splitIntervalssplitIntervals(this.PacketsReceived));
    },
    getCrcList: function() {
      return this.crcList || (this.crcList = this.splitIntervalssplitIntervals(this.PacketsCrcErrored));
    },
    getTxDropList: function() {
      return this.txDropList || (this.txDropList = this.splitIntervalssplitIntervals(this.TxPacketsDropped));
    },
    getRxDropList: function() {
      return this.rxDropList || (this.rxDropList = this.splitIntervalssplitIntervals(this.RxPacketsDropped));
    },
    splitIntervalssplitIntervals: function(value) {
      return value && value.split ? value.split(CSV_SPLIT) : [];
    }
  });
  var PreviousNodeRepository = (function(_super) {
    __extends(PreviousNodeRepository, _super);
    function PreviousNodeRepository(dataMapper) {
      return _super.call(this, PREV_NODE_MODEL_NAME, dataMapper) || this;
    }
    PreviousNodeRepository.prototype.find = function(prototype) {
      return this.dataMapper.getAllObjects(this.modelName, prototype);
    };
    return PreviousNodeRepository;
  }(Repository));
  var instance = new UtilsNetperRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/wanSsh", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/dataMapper/boundPropertyMode", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var BoundPropertyMode = require("lib/architecture/dataMapper/boundPropertyMode");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var MODEL_NAME = "wanSsh";
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device",
    sshEnable: {
      path: "./Services/BellNetworkCfg/SSHEnable",
      defaultValue: ""
    },
    confirmationKey: {
      path: "./DeviceInfo/SerialNumber",
      defaultValue: "",
      mode: BoundPropertyMode.read
    }
  });
  var WanSshRepository = (function(_super) {
    __extends(WanSshRepository, _super);
    function WanSshRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.updatePrototype = {sshEnable: null};
      _this.fullPrototype = {
        sshEnable: null,
        confirmationKey: null
      };
      return _this;
    }
    WanSshRepository.prototype.getSingle = function(prototype) {
      return this.dataMapper.getSingle(MODEL_NAME, prototype);
    };
    WanSshRepository.prototype.update = function(obj) {
      return this.dataMapper.update(MODEL_NAME, obj);
    };
    return WanSshRepository;
  }(Repository));
  var instance = new WanSshRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/monitoring", ["js/bundled/q", "lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/dataHelper/client", "lib/architecture/optimizationMode", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Q = require("js/bundled/q");
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var client = require("lib/architecture/dataHelper/client");
  var OptimizationMode = require("lib/architecture/optimizationMode");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var MODEL_NAME = "monitoring";
  dataMapper.registerModelMapping(MODEL_NAME, {
    lastInformTime: {
      path: "Device/ManagementServer/LastInformTime",
      optimizationMode: OptimizationMode.Distinct
    },
    lastCrashDate: {path: "Device/DeviceInfo/CrashHistory/LastCrashDate"},
    monthlyNumberOfCrash: {path: "Device/DeviceInfo/CrashHistory/MonthlyNumberOfCrash"},
    numberOfCrash: {path: "Device/DeviceInfo/CrashHistory/NumberOfCrash"}
  });
  var MonitoringRepository = (function(_super) {
    __extends(MonitoringRepository, _super);
    function MonitoringRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.fullPrototype = {
        lastInformTime: null,
        lastCrashDate: null,
        monthlyNumberOfCrash: null,
        numberOfCrash: null
      };
      return _this;
    }
    MonitoringRepository.prototype.run = function() {
      var d = Q.defer();
      this.rpcMonitoring(function() {}).then(function(data) {
        d.resolve(data);
      }).fail(function(e) {
        errorConsole.error("RPC call failed for rpcMonitoring: %O", e);
        d.reject("RPC call failed for rpcMonitoring.");
      });
      return d.promise;
    };
    MonitoringRepository.prototype.getStaticData = function(prototype) {
      if (typeof prototype == "undefined")
        prototype = this.fullPrototype;
      return this.dataMapper.getSingle(this.modelName, prototype);
    };
    MonitoringRepository.prototype.rpcMonitoring = function(callback, actionOptions, requestOptions) {
      return client.doRpc("getRessourcesUsage", "Device/DeviceInfo", {}, callback, actionOptions, requestOptions);
    };
    return MonitoringRepository;
  }(Repository));
  var instance = new MonitoringRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("app/lib/form/FormValidationState", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var FormValidationState;
  (function(FormValidationState) {
    FormValidationState[FormValidationState["Success"] = 0] = "Success";
    FormValidationState[FormValidationState["FieldError"] = 1] = "FieldError";
    FormValidationState[FormValidationState["GlobalError"] = 2] = "GlobalError";
    FormValidationState[FormValidationState["PartialSuccess"] = 4] = "PartialSuccess";
    FormValidationState[FormValidationState["OtherError"] = 8] = "OtherError";
  })(FormValidationState || (FormValidationState = {}));
  module.exports = FormValidationState;
  global.define = __define;
  return module.exports;
});

System.register("app/lib/form/FormValidation", ["app/lib/form/FormValidationState", "js/bundled/events", "js/bundled/q", "lib/wrapper/jquery", "lib/modemUI/localization", "lib/modemUI/modalHelper", "lib/modemUI/uiHelper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var FormValidationState = require("app/lib/form/FormValidationState");
  var events = require("js/bundled/events");
  var Q = require("js/bundled/q");
  var $ = require("lib/wrapper/jquery");
  var localization = require("lib/modemUI/localization");
  var modalHelper = require("lib/modemUI/modalHelper");
  var formHelper = require("lib/modemUI/uiHelper").form;
  var consoles = require("lib/modemUI/debug").getConsoleCollection("app/lib/form");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var ERROR_STATUS = "error";
  var FormValidation = (function(_super) {
    __extends(FormValidation, _super);
    function FormValidation() {
      var _this = _super !== null && _super.apply(this, arguments) || this;
      _this.formErrors = [];
      _this.fieldErrors = [];
      _this.isOtherError = false;
      _this.isPartialSuccess = false;
      return _this;
    }
    FormValidation.testFlag = function(needle, haystack) {
      return (haystack & needle) > 0;
    };
    FormValidation.generateLegacyValidationHandler = function() {
      return function(validationState, formErrors) {
        var L10n = localization.getTranslationsForLanguage();
        var messages = [];
        var messageType = modalHelper.TYPES.SUCCESS;
        var d = Q.defer();
        if (FormValidationState.Success === validationState) {
          messages.push(L10n.validation.save_success);
        } else {
          var generalErrorAdded = false;
          var someFieldsValidated = false;
          var showGeneralError = function() {
            if (!generalErrorAdded === true) {
              messages.push(L10n.validation.save_failed);
              generalErrorAdded = true;
            }
          };
          messageType = modalHelper.TYPES.ERROR;
          if (FormValidation.testFlag(FormValidationState.FieldError, validationState)) {
            warningConsole.warn("Validation Handler : FieldError");
            someFieldsValidated = true;
          }
          if (FormValidation.testFlag(FormValidationState.GlobalError, validationState)) {
            warningConsole.warn("Validation Handler : GlobalError :", formErrors);
            if (!someFieldsValidated) {
              showGeneralError();
            }
          }
          if (FormValidation.testFlag(FormValidationState.OtherError, validationState)) {
            warningConsole.warn("Validation Handler : OtherError");
            if (!someFieldsValidated) {
              showGeneralError();
            }
          }
          if (FormValidation.testFlag(FormValidationState.PartialSuccess, validationState)) {
            warningConsole.warn("Validation Handler : PartialSuccess");
            if (!someFieldsValidated) {
              showGeneralError();
            }
          }
        }
        if (messages.length > 0) {
          modalHelper.modalSuccessError(messages, messageType, function() {
            Q.resolve(void 0);
          });
        } else {
          Q.resolve(void 0);
        }
        return d.promise;
      };
    };
    FormValidation.prototype.init = function() {
      return this;
    };
    FormValidation.prototype.generateMessage = function(validationError) {
      var message = formHelper.generateUserValidationMessage(validationError);
      return formHelper.generateMessageElement(message, {messageClass: "error"});
    };
    FormValidation.prototype.isValidMessageContainer = function(selector) {
      if (selector) {
        var $container = selector;
        if ($container.length > 0)
          return true;
      }
      return false;
    };
    FormValidation.prototype.updateWrapperStatus = function(status, formField) {
      var fieldWrapperSelector = formField.wrapperSelector();
      if (fieldWrapperSelector) {
        if (status)
          $(fieldWrapperSelector).attr("status", status);
        else
          $(fieldWrapperSelector).removeAttr("status");
      }
    };
    FormValidation.prototype.addFieldError = function(validationError, formField) {
      if (formField) {
        var fieldMessageSelector = formField.validationMessageSelector();
        if (this.isValidMessageContainer(fieldMessageSelector)) {
          this.generateMessage(validationError).appendTo(fieldMessageSelector);
          this.updateWrapperStatus(ERROR_STATUS, formField);
          this.fieldErrors.push({
            field: formField,
            error: validationError
          });
          return true;
        }
      }
      return false;
    };
    FormValidation.prototype.clearFieldError = function(formField) {
      var fieldMessageSelector = formField.validationMessageSelector();
      if (this.isValidMessageContainer(fieldMessageSelector)) {
        $(fieldMessageSelector).empty();
        this.updateWrapperStatus(null, formField);
      }
    };
    FormValidation.prototype.clearFormErrors = function() {
      this.formErrors = [];
    };
    FormValidation.prototype.clearFieldErrors = function() {
      var _this = this;
      this.fieldErrors.forEach(function(fieldError) {
        _this.clearFieldError(fieldError.field);
      });
      this.fieldErrors = [];
    };
    FormValidation.prototype.resetValidation = function() {
      this.clearFormErrors();
      this.clearFieldErrors();
      this.isOtherError = false;
      this.isPartialSuccess = false;
      return this;
    };
    FormValidation.prototype.processValidationResponse = function(validationErrors, fieldMapFn) {
      var _this = this;
      validationErrors.forEach(function(validationError) {
        var formField = fieldMapFn(validationError.fieldName);
        if (!_this.addFieldError(validationError, formField)) {
          _this.formErrors.push(validationError);
        }
      });
      return this;
    };
    FormValidation.prototype.indicateOtherError = function() {
      this.isOtherError = true;
    };
    FormValidation.prototype.indicatePartialSuccess = function() {
      this.isPartialSuccess = true;
    };
    FormValidation.prototype.finalizeValidationState = function() {
      var validationState = FormValidationState.Success;
      if (this.isOtherError)
        validationState = validationState | FormValidationState.OtherError;
      if (this.isPartialSuccess)
        validationState = validationState | FormValidationState.PartialSuccess;
      if (this.fieldErrors.length > 0)
        validationState = validationState | FormValidationState.FieldError;
      if (this.formErrors.length > 0)
        validationState = validationState | FormValidationState.GlobalError;
      return validationState;
    };
    FormValidation.prototype.finalizeValidation = function(validationHandler) {
      var validationState = this.finalizeValidationState();
      if (!validationHandler)
        validationHandler = FormValidation.generateLegacyValidationHandler();
      return validationHandler(validationState, this.formErrors);
    };
    return FormValidation;
  }(events.EventEmitter));
  module.exports = FormValidation;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/tools/ethernet", ["lib/wrapper/jquery", "js/bundled/q", "lib/modemUI/controller", "lib/modemUI/modalHelper", "app/lib/activity/ActivityHelper", "lib/modemUI/localization", "app/lib/popup/PopupHelper", "lib/modemUI/oneOfHelper", "lib/modemUI/debug", "lib/modemUI/template"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var controller = require("lib/modemUI/controller");
  var modalHelper = require("lib/modemUI/modalHelper");
  var ActivityHelper = require("app/lib/activity/ActivityHelper");
  var localization = require("lib/modemUI/localization");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var oneOfHelper = require("lib/modemUI/oneOfHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var ETHERNET_FORM_GROUP = "partials/popup/advancedtools/tools/ethernet-form-group";
  var appContext = null;
  var L10n;
  var Template = require("lib/modemUI/template");
  Template.importTemplate(ETHERNET_FORM_GROUP);
  var view = {
    path: "layout/popup/advancedtools/tools/ethernet",
    parent: "#content"
  };
  controller.registerView(view);
  var lanPortIds = [];
  view.activityHandler = ActivityHelper.pageActivityHandler();
  view.startActivity = function() {
    view.activityHandler.startActivity();
  };
  view.stopActivity = function() {
    view.activityHandler.stopActivity();
  };
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.getFormContainer = function() {
    return $("#ethernet-form-content");
  };
  view.handleCloseButtonClick = function(event) {
    view.popupHelper.redirect();
  };
  view.getEthernetPlaceholder = function(uid, tenGEnabled) {
    if (tenGEnabled) {
      return $("ethernet-tenG");
    } else {
      return $("ethernet-lan" + uid);
    }
  };
  view.getSaveButton = function() {
    return $("#save");
  };
  view.getCancelButton = function() {
    return $("#cancel");
  };
  view.getSpeedSelect = function(uid) {
    return $("select#speed-" + uid);
  };
  view.getDuplexSelect = function(uid) {
    return $("select#duplex-" + uid);
  };
  view.handleCancelButtonClick = function(event) {
    event.preventDefault();
    view.popupHelper.close();
  };
  view.handleSaveButtonClick = function(event, ethernets) {
    event.preventDefault();
    saveForm();
  };
  function syncFormData(portData) {
    portData.forEach(function(ethernet) {
      view.getSpeedSelect(ethernet.uid).val(ethernet.speed);
      view.getDuplexSelect(ethernet.uid).val(ethernet.duplex);
    });
  }
  function getFormData() {
    return lanPortIds.map(function(uid) {
      return {
        uid: uid,
        speed: parseInt(view.getSpeedSelect(uid).val()),
        duplex: view.getDuplexSelect(uid).val()
      };
    });
  }
  function saveFormData() {
    return Q(void 0).then(function() {
      return getFormData();
    }).then(function(portData) {
      var promises = portData.map(function(ethernet) {
        return getAppContext().saveEthernet(ethernet);
      });
      return Q.all(promises);
    });
  }
  function saveForm() {
    return Q(void 0).then(function() {
      view.startActivity();
    }).then(function() {
      return saveFormData();
    }).then(function() {
      view.stopActivity();
      view.updateSaveState();
      modalHelper.modalSuccessError([L10n.validation.save_success], modalHelper.TYPES.SUCCESS);
    }).fail(function(err) {
      view.stopActivity();
      errorConsole.error("Update LAN Port settings failed:", err);
      modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
    });
  }
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    L10n = localization.getTranslationsForLanguage();
    view.popupHelper = new PopupHelper(view, data);
    view.getCloseButton().unbind("click").click(view.handleCloseButtonClick);
    appContext = data.appContext;
    var ethernets = data.contextData.ethernet;
    view.getCancelButton().click(view.handleCancelButtonClick);
    if (data.contextData.tenGEnabled) {
      view.getFormContainer().addClass("ten-g");
    }
    lanPortIds = [];
    var portData = [];
    $.each(ethernets, function(key, ethernet) {
      lanPortIds.push(ethernet.uid);
      portData.push(ethernet);
      oneOfHelper.populateSelectFromOptionsArray(ethernet.speedOptions, view.getSpeedSelect(ethernet.uid));
      oneOfHelper.populateSelectFromOptionsArray(ethernet.duplexCapabilities, view.getDuplexSelect(ethernet.uid));
    });
    syncFormData(portData);
    view.getSaveButton().click(function(event) {
      view.handleSaveButtonClick(event, ethernets);
    });
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  function getAppContext() {
    return appContext;
  }
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/interfaceDiagnostic", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/features", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var Features = require("lib/architecture/features");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var MODEL_NAME = "interfaceDiagnostic";
  dataMapper.registerModelMapping(MODEL_NAME, {
    lan_interface1_status: {path: "Device/Ethernet/Interfaces/Interface[@uid='1']/Status"},
    lan_interface2_status: {path: "Device/Ethernet/Interfaces/Interface[@uid='2']/Status"},
    lan_interface3_status: {path: "Device/Ethernet/Interfaces/Interface[@uid='3']/Status"},
    lan_interface4_status: {path: "Device/Ethernet/Interfaces/Interface[@uid='4']/Status"},
    lan_interface5_status: {
      path: "Device/Ethernet/Interfaces/Interface[@uid='5']/Status",
      requiredFeatures: Features.Ethernet10G
    },
    wan_interface_status: {
      path: "Device/Ethernet/Interfaces/Interface[Alias='PHY7_WAN']/Status",
      requiredFeatures: [Features.STD, Features.WAN]
    },
    wan_interface6_status: {
      path: "Device/Ethernet/Interfaces/Interface[@uid='6']/Status",
      requiredFeatures: [Features.Ethernet10G]
    },
    dsl_line1_status: {path: "Device/DSL/Lines/Line[@uid='1']/LinkStatus"},
    dsl_line2_status: {path: "Device/DSL/Lines/Line[@uid='2']/LinkStatus"},
    hpna_interface_status: {
      path: "Device/HPNA/Interfaces/Interface[@uid='1']/Status",
      requiredFeatures: Features.HPNA
    },
    wifi_24_status: {
      path: "Device/WiFi/Radios/Radio[@uid='1']/Status",
      requiredFeatures: [Features.Radio24]
    },
    wifi_5a_status: {
      path: "Device/WiFi/Radios/Radio[@uid='2']/Status",
      requiredFeatures: [Features.Radio5a]
    },
    wifi_5b_status: {
      path: "Device/WiFi/Radios/Radio[@uid='3']/Status",
      requiredFeatures: [Features.Radio5b]
    },
    wifi_6_status: {
      path: "Device/WiFi/Radios/Radio[@uid='3']/Status",
      requiredFeatures: [Features.Radio6]
    },
    sfp_interface_status: {path: "Device/SFP/Interfaces/Interface[@uid='1']/Status"},
    ont_interface_status: {
      path: "Device/Optical/Interfaces/Interface[@uid='1']/Status",
      requiredFeatures: Features.ONT
    }
  });
  var InterfaceDiagnosticRepository = (function(_super) {
    __extends(InterfaceDiagnosticRepository, _super);
    function InterfaceDiagnosticRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.LanWanHPNAStatus = {
        UP: "UP",
        DORMANT: "DORMANT",
        DOWN: "DOWN",
        UNKNOWN: "UNKNOWN",
        NOTPRESENT: "NOTPRESENT",
        LOWERLAYERDOWN: "LOWERLAYERDOWN",
        ERROR: "ERROR"
      };
      _this.DSLStatus = {
        UP: "UP",
        INITIALIZING: "INITIALIZING",
        ESTABLISHINGLINK: "ESTABLISHINGLINK",
        NOSIGNAL: "NOSIGNAL",
        DISABLED: "DISABLED",
        ERROR: "ERROR"
      };
      _this.WiFiStatus = {
        UP: "UP",
        DOWN: "DOWN",
        DORMANT: "DORMANT",
        UNKNOWN: "UNKNOWN",
        NOTPRESENT: "NOTPRESENT",
        LOWERLAYERDOWN: "LOWERLAYERDOWN",
        ERROR: "ERROR"
      };
      _this.SFPONTStatus = {
        UP: "UP",
        DOWN: "DOWN",
        DORMANT: "DORMANT",
        UNKNOWN: "UNKNOWN",
        NOTPRESENT: "NOTPRESENT",
        LOWERLAYERDOWN: "LOWERLAYERDOWN",
        ERROR: "ERROR"
      };
      _this.fullPrototype = {
        lan_interface1_status: null,
        lan_interface2_status: null,
        lan_interface3_status: null,
        lan_interface4_status: null,
        lan_interface5_status: null,
        wan_interface_status: null,
        wan_interface6_status: null,
        dsl_line1_status: null,
        dsl_line2_status: null,
        hpna_interface_status: null,
        wifi_24_status: null,
        wifi_5a_status: null,
        wifi_5b_status: null,
        wifi_6_status: null,
        sfp_interface_status: null,
        ont_interface_status: null
      };
      return _this;
    }
    InterfaceDiagnosticRepository.prototype.getStatuses = function(keysToExclude) {
      var prototype = this.fullPrototype;
      if (keysToExclude) {
        for (var i = 0; i < keysToExclude.length; i++) {
          var value = keysToExclude[i];
          if (value in prototype) {
            delete prototype[value];
          }
        }
      }
      return this.dataMapper.getSingle(this.modelName, prototype);
    };
    return InterfaceDiagnosticRepository;
  }(Repository));
  var instance = new InterfaceDiagnosticRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/RestoreMode", [], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var RestoreMode;
  (function(RestoreMode) {
    RestoreMode[RestoreMode["Factory"] = 0] = "Factory";
    RestoreMode[RestoreMode["Partial"] = 1] = "Partial";
    RestoreMode[RestoreMode["Full"] = 2] = "Full";
    RestoreMode[RestoreMode["None"] = 3] = "None";
  })(RestoreMode = exports.RestoreMode || (exports.RestoreMode = {}));
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/tools/resets", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/modalHelper", "lib/modemUI/localization", "app/lib/popup/PopupHelper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var modalHelper = require("lib/modemUI/modalHelper");
  var localization = require("lib/modemUI/localization");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/advancedtools/tools/resets",
    parent: "#content"
  };
  controller.registerView(view);
  var appContext = null;
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCloseButtonClick = function(event) {
    view.popupHelper.redirect();
  };
  view.getRestartButton = function() {
    return $("#restart");
  };
  view.getResetSettingsButton = function() {
    return $("#resetSettings");
  };
  view.getFactoryResetButton = function() {
    return $("#factoryReset");
  };
  view.handleRestartButtonClick = function() {
    var L10n = localization.getTranslationsForLanguage();
    modalHelper.modalConfirm([L10n.myModem.resets.confirm_restart], function() {
      modalHelper.modalConfirm([L10n.myModem.resets.confirm_restart_second], function() {
        getAppContext().restartModem();
      }, modalConfirmAnswerNo);
    }, modalConfirmAnswerNo);
  };
  view.handleResetSettingsButtonClick = function() {
    var L10n = localization.getTranslationsForLanguage();
    modalHelper.modalConfirm([L10n.myModem.resets.confirm_reset_settings], function() {
      getAppContext().resetModemSettings().done(function() {
        modalHelper.modalSuccessError([L10n.validation.save_success], modalHelper.TYPES.SUCCESS);
      }).fail(function() {
        modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
      });
    }, modalConfirmAnswerNo);
  };
  view.handleFactoryResetButtonClick = function() {
    var L10n = localization.getTranslationsForLanguage();
    modalHelper.modalConfirm([L10n.myModem.resets.confirm_factory_reset_one], function() {
      modalHelper.modalConfirm([L10n.myModem.resets.confirm_factory_reset_two], function() {
        modalHelper.modalConfirm([L10n.myModem.resets.confirm_factory_reset_three], function() {
          getAppContext().factoryResetModemSettings();
        }, modalConfirmAnswerNo);
      }, modalConfirmAnswerNo);
    }, modalConfirmAnswerNo);
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.popupHelper = new PopupHelper(view, data);
    view.getCloseButton().unbind("click").click(view.handleCloseButtonClick);
    appContext = data.appContext;
    view.getRestartButton().click(view.handleRestartButtonClick);
    view.getResetSettingsButton().click(view.handleResetSettingsButtonClick);
    view.getFactoryResetButton().click(view.handleFactoryResetButtonClick);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  function getAppContext() {
    return appContext;
  }
  function modalConfirmAnswerNo() {}
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/services/WanModeHelper", ["lib/architecture/modemUI/models/wan", "js/bundled/q", "npm:underscore@1.8.3", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var wanRepository = require("lib/architecture/modemUI/models/wan");
  var Q = require("js/bundled/q");
  var _ = require("npm:underscore@1.8.3");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("services");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var WanModeHelper = (function() {
    function WanModeHelper() {}
    WanModeHelper.prototype.getSensingModeCapabilityEnumValues = function() {
      return Q(void 0).then(function() {
        return wanRepository.getCapabilities(wanRepository.sensingPrototype);
      }).then(function(data) {
        return data.sensingType["enum-values"].map(function(enumValue) {
          return _.clone(enumValue);
        });
      }).fail(function(err) {
        errorConsole.error("Capability for sensing mode unavailable:", err);
        return Q.reject(err);
      });
    };
    WanModeHelper.prototype.getXmoSensingTypes = function() {
      var _this = this;
      return Q(void 0).then(function() {
        return _this.getSensingModeCapabilityEnumValues();
      }).then(function(enumValues) {
        return enumValues.map(function(enumValue) {
          return enumValue.name;
        });
      }).fail(function(err) {
        errorConsole.error("Unable to determine allowed sensing types:", err);
        return Q.reject(err);
      });
    };
    return WanModeHelper;
  }());
  module.exports = WanModeHelper;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/modem/about", ["lib/wrapper/jquery", "lib/modemUI/controller", "app/lib/popup/PopupHelper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/advancedtools/modem/about",
    parent: "#content"
  };
  controller.registerView(view);
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.getAboutCard = function() {
    return $("#About-Card");
  };
  view.handleCloseButtonClick = function(event) {
    view.popupHelper.redirect();
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.popupHelper = new PopupHelper(view, data);
    view.getCloseButton().unbind("click").click(view.handleCloseButtonClick);
    if (!data.contextData.shouldShowModemLightDetails) {
      view.getAboutCard().addClass("hide-modem-light-details");
    }
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/dns", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/capability/requiredValidator", "lib/architecture/capability/formatValidator", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var RequiredValidator = require("lib/architecture/capability/requiredValidator");
  var FormatValidator = require("lib/architecture/capability/formatValidator");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var MODEL_NAME = "dns";
  dataMapper.registerModelMapping(MODEL_NAME, {
    path: "Device/DNS/Relay/Forwardings/Forwarding",
    enable: {
      path: "./Enable",
      defaultValue: false
    },
    ip: {
      path: "./DNSServer",
      defaultValue: null
    },
    hostname: {
      path: "Device/DNS/Client/HostName",
      defaultValue: ""
    },
    validate: function(appender) {
      if (this.ip !== null && this.ip !== undefined) {
        new RequiredValidator(appender).validate(this.ip, "ip");
        new FormatValidator(appender, FormatValidator.IPv4).validate(this.ip, "ip");
      }
    }
  });
  var DnsRepository = (function(_super) {
    __extends(DnsRepository, _super);
    function DnsRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.advancedPrototype = {
        enable: null,
        ip: null
      };
      _this.fullPrototype = {
        uid: null,
        enable: null,
        ip: null,
        hostname: null
      };
      return _this;
    }
    DnsRepository.prototype.find = function(prototype, searchCriteria) {
      return this.dataMapper.getAllObjects(MODEL_NAME, prototype, searchCriteria);
    };
    DnsRepository.prototype.get = function(prototype, uid) {
      return this.dataMapper.getByKey(MODEL_NAME, prototype, uid);
    };
    DnsRepository.prototype.update = function(obj) {
      return this.dataMapper.update(MODEL_NAME, obj);
    };
    DnsRepository.prototype.validate = function(obj) {
      return this.dataMapper.validate(MODEL_NAME, obj);
    };
    return DnsRepository;
  }(Repository));
  var instance = new DnsRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/modem/dns", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/modalFormHelper", "lib/modemUI/modalHelper", "lib/modemUI/localization", "lib/modemUI/gatewayInfo", "lib/modemUI/uiHelper", "lib/modemUI/utilities", "app/lib/popup/PopupHelper", "lib/architecture/dataHelper/client", "lib/architecture/modemUI/models/dns", "lib/architecture/modemUI/models/wirelessInternetBackup", "app/lib/dns/DnsStateHelper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var modalFormHelper = require("lib/modemUI/modalFormHelper");
  var modalHelper = require("lib/modemUI/modalHelper");
  var localization = require("lib/modemUI/localization");
  var gatewayInfo = require("lib/modemUI/gatewayInfo");
  var uiHelper = require("lib/modemUI/uiHelper");
  var formHelper = uiHelper.form;
  var utilities = require("lib/modemUI/utilities");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var client = require("lib/architecture/dataHelper/client");
  var dnsModel = require("lib/architecture/modemUI/models/dns");
  var wibModel = require("lib/architecture/modemUI/models/wirelessInternetBackup");
  var DnsStateHelper = require("app/lib/dns/DnsStateHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/advancedtools/modem/dns",
    parent: "#content"
  };
  controller.registerView(view);
  var PRIMARY_IP_ERROR = 10;
  var SECONDARY_IP_ERROR = 11;
  var appContext = null;
  var dns = null;
  var wibStatusListener = null;
  var previousWanMode = null;
  view.getContainer = function() {
    return $("#dnsSettingsPageContainer");
  };
  view.getManualContentContainer = function() {
    return $("#manualContentContainer");
  };
  view.getDNSModeRadioButton = function() {
    return $("#dnsAssignmentSelection input[type='radio']");
  };
  view.getChangeButton = function() {
    return $("#changeDNSInfoButton");
  };
  view.getSaveButton = function() {
    return $("#saveButton");
  };
  view.getCancelButton = function() {
    return $("#cancelButton");
  };
  view.getManualDNSForm = function() {
    return $("#manualDNSForm");
  };
  view.handleDNSModeRadioButtonClick = function() {
    var value = $(this).val();
    view.getContainer().removeClass().addClass(value);
  };
  view.handleChangeButtonClick = function(event) {
    event.preventDefault();
    view.getManualContentContainer().addClass("editing");
    view.getManualDNSForm().find("input").prop("disabled", false);
  };
  view.handleSaveButtonClick = function(event) {
    event.preventDefault();
    var L10n = localization.getTranslationsForLanguage();
    formHelper.clearAllFieldFormMessages();
    var mode = view.getContainer().attr("class");
    var dns = {isManual: true};
    if (mode == "auto") {
      dns.isManual = false;
    } else {
      $.extend(dns, {
        primaryManualServer: treatIP(modalFormHelper.getIpFromSegments("#primaryDNSBlock")),
        secondaryManualServer: treatIP(modalFormHelper.getIpFromSegments("#secondaryDNSBlock")),
        hostNames: view.getManualDNSForm().find("#hostName").val()
      });
    }
    getAppContext().saveDNS(dns).done(function() {
      modalHelper.modalSuccessError([L10n.validation.save_success], modalHelper.TYPES.SUCCESS);
      view.updateSaveState();
    }).fail(function(err) {
      if (err.code == PRIMARY_IP_ERROR) {
        var validationMap = formHelper.generateValidationFieldMap(err.validationErrors, {ip: "primary-ip"}, {});
        formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
      } else if (err.code == SECONDARY_IP_ERROR) {
        var validationMap = formHelper.generateValidationFieldMap(err.validationErrors, {ip: "secondary-ip"}, {});
        formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
      } else if (err.code == utilities.errors.VALIDATION_ERROR) {
        var validationMap = formHelper.generateValidationFieldMap(err.validationErrors, {hostname: "hostname"}, {});
        formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
      } else {
        modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
      }
    });
  };
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCancelButtonClick = function(event) {
    event.preventDefault();
    view.popupHelper.close();
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.popupHelper = new PopupHelper(view, data);
    appContext = data.appContext;
    dns = data.contextData.dns;
    view.getDNSModeRadioButton().click(view.handleDNSModeRadioButtonClick);
    view.getChangeButton().click(view.handleChangeButtonClick);
    view.getSaveButton().click(view.handleSaveButtonClick);
    view.getCancelButton().click(view.handleCancelButtonClick);
    view.getCloseButton().unbind("click").click(view.handleCancelButtonClick);
    var mode = getDnsMode();
    view.getDNSModeRadioButton().filter("[value='" + mode + "']").prop("checked", true);
    view.getContainer().addClass(mode);
    modalFormHelper.initNumericInput(view.getContainer());
    modalFormHelper.populateIpSegments("#primaryDNSBlock", dns.primaryManualServer);
    modalFormHelper.populateIpSegments("#secondaryDNSBlock", dns.secondaryManualServer);
    startWibStatusListener();
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
    stopWibStatusListener();
  };
  function getAppContext() {
    return appContext;
  }
  function getDnsMode() {
    var mode = "auto";
    if (dns.isManual) {
      mode = "manual";
    }
    return mode;
  }
  function treatIP(ip) {
    if (ip == "0.0.0.0") {
      return "";
    }
    return ip;
  }
  function getCurrentWanMode() {
    return wibModel.getStatus().then(function(wibStatus) {
      if (!wibStatus) {
        return "main";
      }
      var isBackupWanActive = wibStatus.BackupWanStatus === true || wibStatus.BackupWanStatus === "true";
      var isMainWanUp = wibStatus.MainWanStatus === true || wibStatus.MainWanStatus === "true";
      return (isBackupWanActive && !isMainWanUp) ? "backup" : "main";
    })["catch"](function(err) {
      errorConsole.error("DNS View: Error getting WAN mode", err);
      return "main";
    });
  }
  function startWibStatusListener() {
    try {
      getCurrentWanMode().then(function(initialMode) {
        previousWanMode = initialMode;
        return wibModel.listenToSingle(null, function(wibStatus) {
          try {
            getCurrentWanMode().then(function(currentMode) {
              if (currentMode !== previousWanMode) {
                previousWanMode = currentMode;
                DnsStateHelper.syncDnsForWanMode()["catch"](function(err) {
                  errorConsole.error("DNS View: Failed to sync DNS for WAN mode change", err);
                });
              }
            })["catch"](function(err) {
              errorConsole.error("DNS View: Error getting current WAN mode in listener", err);
            });
          } catch (err) {
            errorConsole.error("DNS View: Error in WIB status listener callback", err);
          }
        });
      }).then(function(listener) {
        wibStatusListener = listener;
      })["catch"](function(err) {
        errorConsole.error("DNS View: Failed to start WIB status listener", err);
      });
    } catch (err) {
      errorConsole.error("DNS View: Error starting WIB status listener", err);
    }
  }
  function stopWibStatusListener() {
    if (wibStatusListener) {
      try {
        wibStatusListener.close();
        wibStatusListener = null;
        previousWanMode = null;
        infoConsole.log("DNS View: Stopped WIB status listener");
      } catch (err) {
        errorConsole.error("DNS View: Error stopping WIB status listener", err);
      }
    }
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/myservices/myservices", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/myservices/myservices",
    parent: "#content"
  };
  controller.registerView(view);
  var servicesHelper = null;
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    servicesHelper = data.appContext.servicesHelper;
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/myservices/fibeVoice", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "lib/architecture/dataMapper", "app/lib/services/shopUri", "lib/architecture/services/ServiceType", "lib/modemUI/formatHelper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var dataMapper = require("lib/architecture/dataMapper");
  var shopUri = require("app/lib/services/shopUri");
  var ServiceType = require("lib/architecture/services/ServiceType");
  var formatHelper = require("lib/modemUI/formatHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/myservices/fibeVoice",
    parent: "#right-content-myservice"
  };
  controller.registerView(view);
  var appContext = null;
  var voipListener = null;
  var voipRefreshTimer = null;
  var servicesHelper = null;
  var VOIP_REFRESH_DELAY = 2000;
  var VOIP_CONFIGURE_URI = "https://wgp.bell.ca/";
  view.getInfoButton = function() {
    return $("#voipInfo");
  };
  view.handleInfoButtonClick = function() {
    window.location.href = shopUri(ServiceType.VoIP);
  };
  view.getConfigureButton = function() {
    return $("#voipConfigure");
  };
  view.handleConfigureButtonClick = function() {
    window.location.href = VOIP_CONFIGURE_URI;
  };
  view.getPhoneLinesTable = function() {
    return $("#phoneLinesTable");
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    appContext = data.appContext;
    servicesHelper = data.appContext.servicesHelper;
    if (servicesHelper.isVoiceSupported()) {
      var voipService = data.contextData.voipService;
      updateLinesTable(voipService);
      setupVoipListeners();
    }
    view.getInfoButton().click(view.handleInfoButtonClick);
    view.getConfigureButton().click(view.handleConfigureButtonClick);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
    cleanupVoipListeners();
  };
  function getAppContext() {
    return appContext;
  }
  function setupVoipListeners() {
    cleanupVoipListeners().always(function() {
      getAppContext().listenToFibeVoiceChange(function(partial) {
        updateLinesTable(partial);
      }).then(function(listener) {
        voipListener = listener;
      });
    });
  }
  function cleanupVoipListeners() {
    var d = new $.Deferred();
    if (voipListener) {
      dataMapper.removeListListeners(voipListener).fin(function() {
        voipListener = null;
        d.resolve();
      });
    } else {
      d.resolve();
    }
    return d.promise();
  }
  function isVoipLineEnabled(state) {
    return getAppContext().isVoipLineEnabled(state);
  }
  function updateLinesTable(voipService) {
    var undef = void 0;
    if (voipService === null || voipService === undef)
      return ;
    var L10n = localization.getTranslationsForLanguage();
    var table = view.getPhoneLinesTable();
    var firstLine = table.find("#line1");
    var secondLine = table.find("#line2");
    if (voipService.line1Enabled !== undef)
      table.toggleClass("line-1-enabled", isVoipLineEnabled(voipService.line1Enabled));
    if (voipService.line1Number !== undef)
      firstLine.find(".colPhoneNum").text(formatHelper.formatPhoneNumber(voipService.line1Number));
    if (voipService.line1Status !== undef)
      firstLine.attr("status", voipService.line1Status);
    if (voipService.line1CallState !== undef)
      firstLine.find(".colCallStatus").text(L10n.common.voipLine.callStates[voipService.line1CallState]);
    if (voipService.line2Enabled !== undef)
      table.toggleClass("line-2-enabled", isVoipLineEnabled(voipService.line2Enabled));
    if (voipService.line2Number !== undef)
      secondLine.find(".colPhoneNum").text(formatHelper.formatPhoneNumber(voipService.line2Number));
    if (voipService.line2Status !== undef)
      secondLine.attr("status", voipService.line2Status);
    if (voipService.line2CallState !== undef)
      secondLine.find(".colCallStatus").text(L10n.common.voipLine.callStates[voipService.line2CallState]);
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/inner-popup", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/backgroundOverlayHelper", "lib/modemUI/uiHelper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var backgroundOverlayHelper = require("lib/modemUI/backgroundOverlayHelper");
  var uiHelper = require("lib/modemUI/uiHelper");
  var ControllerDeferred = $.Deferred;
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var previousUrl = null;
  var view = {
    path: "layout/popup/inner-popup",
    parent: "#inner-popup-container",
    alwaysReload: true
  };
  controller.registerView(view);
  view.getContainer = function() {
    return $("#inner-popup-container");
  };
  view.handleViewDidLoad = function(e, data) {
    backgroundOverlayHelper.showOverlay(view.getContainer());
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/notifications", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/backgroundOverlayHelper", "lib/modemUI/localization", "app/lib/services/gui4/g4NotificationManager", "app/lib/currentApplication", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var backgroundOverlayHelper = require("lib/modemUI/backgroundOverlayHelper");
  var localization = require("lib/modemUI/localization");
  var g4NotificationManager = require("app/lib/services/gui4/g4NotificationManager");
  var currentApplication = require("app/lib/currentApplication");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/notifications",
    parent: "#notification",
    loadContextData: function(contextData) {
      var deferred = new $.Deferred();
      var L10n = localization.getTranslationsForLanguage();
      var notifications = g4NotificationManager.getNotifications();
      deferred.resolve($.extend({}, contextData, {
        notifications: notifications,
        title: L10n.notifications.title
      }));
      return deferred.promise();
    }
  };
  controller.registerView(view);
  view.getDetailLink = function() {
    return $(".message-details-link-wrap");
  };
  view.getContainer = function() {
    return $("#notification");
  };
  view.getArrow = function() {
    return $(".dropArrow");
  };
  view.getNotificationHeaderContainer = function() {
    return $("#headerNotificationsWrapper");
  };
  view.getCloseButton = function() {
    return $("#notification-popup-overlay .close");
  };
  view.handleDetailLinkClick = function() {
    closeContainer();
    var href = $(this).attr("link");
    currentApplication().goToPage(href);
  };
  view.handleCloseButtonClick = function() {
    closeContainer();
  };
  function closeContainer() {
    view.getArrow().html("&#x25BC;");
    view.getNotificationHeaderContainer().removeClass("opened");
    view.getContainer().empty();
    backgroundOverlayHelper.removeOverlay(view.getContainer());
  }
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.getArrow().html("&#x25B2;");
    backgroundOverlayHelper.showOverlay(view.getContainer());
    view.getCloseButton().click(view.handleCloseButtonClick);
    view.getDetailLink().click(view.handleDetailLinkClick);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/accessdenied", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var infoConsole = consoles.info;
  var view = {
    path: "layout/popup/accessdenied",
    parent: "body"
  };
  controller.registerView(view);
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    $("body").addClass("accessDenied");
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/modals/modal-message", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/backgroundOverlayHelper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var backgroundOverlayHelper = require("lib/modemUI/backgroundOverlayHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/modals/modal-message",
    parent: "#confirmation-error-success-popup"
  };
  controller.registerView(view);
  var yesCallback,
      noCallback,
      closeCallback;
  view.getYesButton = function() {
    return $("#yes");
  };
  view.getNoButton = function() {
    return $("#no");
  };
  view.getCloseButton = function() {
    return $("#confirmation-error-success-message #closeButton");
  };
  view.getContainer = function() {
    return $("#confirmation-error-success-popup");
  };
  view.handleCloseButtonClick = function() {
    view.getContainer().empty();
    backgroundOverlayHelper.removeOverlay(view.getContainer());
    if (closeCallback) {
      closeCallback();
    }
  };
  view.handleYesButtonClick = function() {
    view.handleCloseButtonClick();
    yesCallback();
  };
  view.handleNoButtonClick = function() {
    view.handleCloseButtonClick();
    noCallback();
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    backgroundOverlayHelper.showOverlay(view.getContainer());
    yesCallback = data.contextData.yesCallback;
    noCallback = data.contextData.noCallback;
    closeCallback = data.contextData.closeCallback;
    view.getCloseButton().click(view.handleCloseButtonClick);
    view.getYesButton().click(view.handleYesButtonClick);
    view.getNoButton().click(view.handleNoButtonClick);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/modals/notification-panel", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "app/lib/services/gui4/g4NotificationManager", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var g4NotificationManager = require("app/lib/services/gui4/g4NotificationManager");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/modals/notification-panel",
    parent: "#headerNotificationsWrapper",
    alwaysReload: true,
    loadContextData: function(contextData) {
      var deferred = new $.Deferred();
      var notifications = g4NotificationManager.getNotifications();
      var numberOfMessages = notifications.length;
      deferred.resolve($.extend({}, contextData, {
        notifications: notifications,
        numberOfMessages: numberOfMessages,
        hasMessages: numberOfMessages > 0
      }));
      return deferred.promise();
    }
  };
  controller.registerView(view);
  view.getContainer = function() {
    return $("#headerNotificationsWrapper");
  };
  view.getNotificationModal = function() {
    return $("#Notifications-View");
  };
  view.getArrow = function() {
    return $(".dropArrow");
  };
  view.handleContainerClick = function() {
    if (!view.getContainer().hasClass("opened")) {
      view.getContainer().addClass("opened");
      controller.loadViewWithApplicationContextData("layout/popup/notifications");
    }
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    if (data.contextData.isMessageOpen) {
      view.getArrow().html("&#x25B2;");
      view.getContainer().addClass("opened");
    }
    view.getContainer().click(view.handleContainerClick);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/dashboard/managewifi", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/architecture/convert", "js/bundled/q", "lib/architecture/wifi/spec/wifiHelper", "lib/architecture/services/ServiceConstants", "npm:underscore@1.8.3", "lib/architecture/modemUI/models/network", "lib/modemUI/debug", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var convert = require("lib/architecture/convert");
  var Q = require("js/bundled/q");
  var wifiHelper = require("lib/architecture/wifi/spec/wifiHelper").wifiHelper;
  var ServiceConstants = require("lib/architecture/services/ServiceConstants");
  var _ = require("npm:underscore@1.8.3");
  var networkModel = require("lib/architecture/modemUI/models/network");
  var debug = require("lib/modemUI/debug");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var reloadCardEventAttached = false;
  var view = {
    path: "layout/dashboard/managewifi",
    parent: "#manageWifi",
    loadContextData: function(contextData) {
      var contextUpdates = {
        isCommonPrimary: false,
        guest: null,
        primary: null,
        security_mode_none: networkModel.SECURITY_MODE_NONE
      };
      wifiHelper.listen();
      var promises = [Q.all([wifiHelper.fetchCommonSSID(), wifiHelper.fetchAvailablePrimaryNetworks(networkModel.advancedPrototype)]).spread(function(isCommonSSID, primaryNetworks) {
        contextUpdates.isCommonPrimary = wifiHelper.isCommonCredentials(primaryNetworks, isCommonSSID);
        contextUpdates.isPrimaryNetworkEnabled = wifiHelper.masterToggleState();
        contextUpdates.primary = primaryNetworks[0];
      }).fail(function(err) {
        errorConsole.error("Failed to fetch primary network details:", err);
      }), wifiHelper.fetchAvailableGuestNetworks(networkModel.advancedPrototype).then(function(guestNetworks) {
        contextUpdates.guest = _.sortBy(guestNetworks, function(network) {
          return network.enableAP;
        }).pop();
      }).fail(function(err) {
        errorConsole.error("Failed to fetch guest network details:", err);
      })];
      return convert.toJQueryPromise(Q.allSettled(promises).then(function() {
        return $.extend({}, contextData, contextUpdates);
      }));
    }
  };
  controller.registerView(view);
  view.getContainer = function() {
    return $("#manageWifiContainer");
  };
  view.getPrimaryPasswordContainer = function() {
    return $("#WiFiPasswordPrimary");
  };
  view.getGuestPasswordContainer = function() {
    return $("#WiFiPasswordGuest");
  };
  view.getPrimaryNetworkContainer = function() {
    return $("#primaryNetworkContainer");
  };
  view.getGuestNetworkContainer = function() {
    return $("#guestNetworkContainer");
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    var primaryNetwork = data.contextData.primary || {};
    var guestNetwork = data.contextData.guest || {};
    var isPrimaryNetworkEnabled = data.contextData.isPrimaryNetworkEnabled;
    var primaryPassword = primaryNetwork.password;
    var guestPassword = guestNetwork.password;
    var isCommonPrimaryNetwork = data.contextData.isCommonPrimary;
    if (primaryPassword != null && primaryPassword.length > 12) {
      view.getPrimaryPasswordContainer().addClass("wrapPassword");
    }
    if (guestPassword != null && guestPassword.length > 12) {
      view.getGuestPasswordContainer().addClass("wrapPassword");
    }
    if (primaryNetwork.ssid && primaryNetwork.ssid.length > 12) {
      view.getPrimaryNetworkContainer().find(".SSID").addClass("wrapSSID");
    }
    if (guestNetwork.ssid && guestNetwork.ssid.length > 12) {
      view.getGuestNetworkContainer().find(".SSID").addClass("wrapSSID");
    }
    if (!isCommonPrimaryNetwork) {
      view.getPrimaryNetworkContainer().addClass("notCommonNetwork");
    }
    if (!isPrimaryNetworkEnabled) {
      view.getPrimaryNetworkContainer().removeClass("notCommonNetwork").addClass("networkDisabled");
    }
    if (!guestNetwork.enableAP) {
      view.getGuestNetworkContainer().addClass("networkDisabled");
    }
    view.getContainer().click(view.handleContainerClick);
    if (!reloadCardEventAttached) {
      $(document).on(ServiceConstants.RELOAD_CARD, function() {
        controller.loadViewWithApplicationContextData(view.path, data);
      });
      reloadCardEventAttached = true;
    }
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/plume", ["lib/architecture/repository", "lib/architecture/dataMapper", "lib/architecture/features", "lib/architecture/plume/PlumeStates", "lib/architecture/plume/PlumePods", "lib/architecture/dataMapper/boundPropertyMode"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Repository = require("lib/architecture/repository");
  var dataMapper = require("lib/architecture/dataMapper");
  var Features = require("lib/architecture/features");
  var PlumeStates_1 = require("lib/architecture/plume/PlumeStates");
  var PlumePods_1 = require("lib/architecture/plume/PlumePods");
  var BoundPropertyMode = require("lib/architecture/dataMapper/boundPropertyMode");
  var MODEL_NAME = "plume";
  dataMapper.registerModelMapping(MODEL_NAME, {
    plumeState: {
      path: "Device/Services/Plume/Enable",
      defaultValue: PlumeStates_1.PlumeState.Disabled,
      requiredFeatures: [Features.AuthenticatedUser]
    },
    plumeWhiteList: {
      path: "Device/Services/Plume/WhiteList",
      defaultValue: "",
      requiredFeatures: [Features.AuthenticatedUser],
      mode: BoundPropertyMode.read
    },
    getIsSupported: function() {
      return PlumeStates_1.testPlumeSupported(this.plumeState);
    },
    getIsEnabled: function() {
      return PlumeStates_1.testPlumeEnabled(this.plumeState);
    },
    getHasPods: function() {
      return PlumePods_1.testPlumeHasPods(this.plumeWhiteList);
    },
    setIsEnabled: function(isEnabled) {
      return (this.plumeState = isEnabled ? PlumeStates_1.PlumeState.Enabled : PlumeStates_1.PlumeState.Disabled);
    }
  });
  var PlumeRepository = (function(_super) {
    __extends(PlumeRepository, _super);
    function PlumeRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.fullPrototype = {
        plumeState: null,
        plumeWhiteList: null,
        isEnabled: null,
        isSupported: null,
        hasPods: null
      };
      return _this;
    }
    PlumeRepository.prototype.getSingle = function(prototype) {
      return this.dataMapper.getSingle(this.modelName, prototype);
    };
    PlumeRepository.prototype.update = function(obj) {
      return this.dataMapper.update(MODEL_NAME, obj);
    };
    return PlumeRepository;
  }(Repository));
  var instance = new PlumeRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("app/lib/usage/UsageDateDropdownHelper", ["lib/wrapper/moment"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var moment = require("lib/wrapper/moment");
  var defaultLabelFn = function(value) {
    return value !== null && value !== void 0 ? "" + value : "";
  };
  var UsageDateDropdownHelper = (function() {
    function UsageDateDropdownHelper() {
      this.minDate = null;
      this.maxDate = null;
    }
    UsageDateDropdownHelper.prototype.initMinDate = function(minDate) {
      this.minDate = minDate;
      return this;
    };
    UsageDateDropdownHelper.prototype.initMaxDate = function(maxDate) {
      this.maxDate = maxDate;
      return this;
    };
    UsageDateDropdownHelper.prototype.checkDateRangeExists = function() {
      return this.minDate !== null && this.maxDate !== null;
    };
    UsageDateDropdownHelper.prototype.validateDateRange = function() {
      return this.checkDateRangeExists() && this.minDate <= this.maxDate;
    };
    UsageDateDropdownHelper.prototype.generateYearOptions = function(labelFn) {
      if (labelFn === void 0) {
        labelFn = defaultLabelFn;
      }
      if (!this.checkDateRangeExists())
        throw new Error("Generating year options requires a provided date range");
      if (!this.validateDateRange())
        throw new Error("Invalid date range provided");
      var date = moment(this.minDate).startOf("year");
      var endDate = moment(this.maxDate);
      var options = [];
      while (date <= endDate) {
        var year = date.year();
        var option = {
          value: year,
          label: labelFn(year, date.toDate())
        };
        options.push(option);
        date = date.add(1, "years");
      }
      return options;
    };
    UsageDateDropdownHelper.prototype.startOfYearOrRange = function(year) {
      var start = moment({year: year}).startOf("year");
      if (this.minDate === null)
        return start;
      var minDate = moment(this.minDate);
      return start > minDate ? start : minDate;
    };
    UsageDateDropdownHelper.prototype.endOfYearOrRange = function(year) {
      var end = moment({year: year}).endOf("year");
      if (this.maxDate === null)
        return end;
      var maxDate = moment(this.maxDate);
      return end < maxDate ? end : maxDate;
    };
    UsageDateDropdownHelper.prototype.generateMonthOptions = function(year, labelFn) {
      if (labelFn === void 0) {
        labelFn = defaultLabelFn;
      }
      if (this.checkDateRangeExists() && !this.validateDateRange())
        throw new Error("Invalid date range provided");
      var date = this.startOfYearOrRange(year).startOf("month");
      var endDate = this.endOfYearOrRange(year);
      var options = [];
      while (date <= endDate) {
        var month = date.month();
        var option = {
          value: month,
          label: labelFn(month, date.toDate())
        };
        options.push(option);
        date = date.add(1, "months");
      }
      return options;
    };
    UsageDateDropdownHelper.prototype.startOfMonthOrRange = function(month, year) {
      var start = moment({
        year: year,
        month: month
      }).startOf("month");
      if (this.minDate === null)
        return start;
      var minDate = moment(this.minDate);
      return start > minDate ? start : minDate;
    };
    UsageDateDropdownHelper.prototype.endOfMonthOrRange = function(month, year) {
      var end = moment({
        year: year,
        month: month
      }).endOf("month");
      if (this.maxDate === null)
        return end;
      var maxDate = moment(this.maxDate);
      return end < maxDate ? end : maxDate;
    };
    UsageDateDropdownHelper.prototype.generateDayOptions = function(month, year, labelFn) {
      if (labelFn === void 0) {
        labelFn = defaultLabelFn;
      }
      if (this.checkDateRangeExists() && !this.validateDateRange())
        throw new Error("Invalid date range provided");
      var date = this.startOfMonthOrRange(month, year);
      var endDate = this.endOfMonthOrRange(month, year);
      var options = [];
      while (date <= endDate) {
        var day = date.date();
        var option = {
          value: day,
          label: labelFn(day, date.toDate())
        };
        options.push(option);
        date = date.add(1, "days");
      }
      return options;
    };
    return UsageDateDropdownHelper;
  }());
  module.exports = UsageDateDropdownHelper;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/bandwidthUsage/BandwidthUsageHelper", ["js/bundled/q", "lib/architecture/bandwidthUsage/BandwidthUsageErrors", "lib/architecture/bandwidthUsage/BandwidthUsageColumns", "lib/architecture/modemUI/models/bandwidthUsage"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var Q = require("js/bundled/q");
  var BandwidthUsageErrors = require("lib/architecture/bandwidthUsage/BandwidthUsageErrors");
  var BandwidthUsageColumns = require("lib/architecture/bandwidthUsage/BandwidthUsageColumns");
  var bandwidthUsageRepository = require("lib/architecture/modemUI/models/bandwidthUsage");
  var PodDeviceType = "POD";
  var OtherDeviceType = "OTHER";
  var TotalDeviceType = "HH3K";
  function generateUsageData(dateRange) {
    return Q(void 0).then(function() {
      return extractProcessedUsageRecords(dateRange);
    }).then(function(parsedRecords) {
      return bandwidthUsageRepository.reorderLinesArray(parsedRecords);
    }).then(function(sortedParsedRecords) {
      var usageTotals = bandwidthUsageRepository.calculateUsageTotals(sortedParsedRecords);
      return {
        lines: sortedParsedRecords,
        totalUsage: usageTotals
      };
    });
  }
  exports.generateUsageData = generateUsageData;
  function extractProcessedUsageRecords(dateRange) {
    return Q(void 0).then(function() {
      return extractRawUsageRecords(dateRange);
    }).then(function(rawRecords) {
      return processRawUsageRecords(rawRecords);
    });
  }
  exports.extractProcessedUsageRecords = extractProcessedUsageRecords;
  function extractRawUsageRecords(dateRange) {
    return Q(void 0).then(function() {
      return bandwidthUsageRepository.refreshAndRetrieveUsageData(dateRange);
    }).fail(function(err) {
      throw generateRetrieveDataError(err);
    });
  }
  exports.extractRawUsageRecords = extractRawUsageRecords;
  function processRawUsageRecords(rawRecords) {
    return Q(void 0).then(function() {
      return filterRawUsageRecords(rawRecords);
    }).then(function(rawRecords) {
      return parseRawUsageRecords(rawRecords);
    }).then(function(parsedRecords) {
      return bandwidthUsageRepository.consolidateLineObjects(parsedRecords);
    }).then(function(parsedRecords) {
      return updateParsedRecordsWithDeviceDetails(parsedRecords);
    });
  }
  exports.processRawUsageRecords = processRawUsageRecords;
  function filterRawUsageRecords(rawRecords) {
    return Q(void 0).then(function() {
      return rawRecords.filter(function(rawRecord) {
        return isUserRecord(rawRecord);
      });
    });
  }
  exports.filterRawUsageRecords = filterRawUsageRecords;
  function isUserRecord(rawRecord) {
    return rawRecord && isUserDeviceType(rawRecord[BandwidthUsageColumns.DEVICE_TYPE]);
  }
  function isUserDeviceType(deviceType) {
    return deviceType === undefined || deviceType === null || deviceType === OtherDeviceType;
  }
  function parseRawUsageRecords(rawRecords) {
    return Q(void 0).then(function() {
      return bandwidthUsageRepository.parseLines(rawRecords);
    }).then(function(parsedRecords) {
      if (instanceOfDataError(parsedRecords))
        throw parsedRecords;
      return parsedRecords;
    });
  }
  function updateParsedRecordsWithDeviceDetails(parsedRecords) {
    return bandwidthUsageRepository.addDeviceFieldsToLineObjects(parsedRecords).then(function() {
      return parsedRecords;
    }).fail(function(err) {
      throw generateRetrieveDataError(err);
    });
  }
  function instanceOfDataError(obj) {
    return "error" in obj;
  }
  function generateRetrieveDataError(err) {
    return $.extend({}, err, {code: BandwidthUsageErrors.RETRIEVE_DATA_ERROR});
  }
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/modempreferences/modempreferences", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/uiHelper", "lib/modemUI/modalHelper", "lib/modemUI/modalFormHelper", "lib/modemUI/utilities", "lib/modemUI/localization", "app/lib/activity/ActivityHelper", "app/lib/popup/PopupHelper", "lib/architecture/supportedFeaturesProvider", "lib/architecture/features", "lib/architecture/authentication/hashPassword", "lib/modemUI/debug", "lib/architecture/modemUI/models/timeZone", "lib/modemUI/template"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var uiHelper = require("lib/modemUI/uiHelper");
  var modalHelper = require("lib/modemUI/modalHelper");
  var modalFormHelper = require("lib/modemUI/modalFormHelper");
  var utilities = require("lib/modemUI/utilities");
  var formHelper = uiHelper.form;
  var localization = require("lib/modemUI/localization");
  var ActivityHelper = require("app/lib/activity/ActivityHelper");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var supportedFeaturesProvider = require("lib/architecture/supportedFeaturesProvider").default;
  var Features = require("lib/architecture/features");
  var hashPassword = require("lib/architecture/authentication/hashPassword").hashPassword;
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var timeZoneModel = require("lib/architecture/modemUI/models/timeZone");
  var Template = require("lib/modemUI/template");
  Template.importTemplate("partials/popup/modempreferences/admincredentials");
  Template.importTemplate("partials/popup/modempreferences/passwordrecovery");
  Template.importTemplate("partials/popup/modempreferences/ledbrightness");
  Template.importTemplate("partials/popup/modempreferences/timeZone");
  var view = {
    path: "layout/popup/modempreferences/modempreferences",
    parent: "#content"
  };
  controller.registerView(view);
  var appContext = null;
  var settings = null;
  var user = null;
  var timeZoneContext = null;
  var PASSWORD_NOT_MATCH_ERROR = 5;
  view.activityHandler = ActivityHelper.pageActivityHandler();
  view.startActivity = function() {
    view.activityHandler.startActivity();
  };
  view.stopActivity = function() {
    view.activityHandler.stopActivity();
  };
  view.getAdminCredentialsForm = function() {
    return $("#adminCredentials form");
  };
  view.getPasswordRecoveryForm = function() {
    return $("#passwordRecovery form");
  };
  view.getLedBrightnessForm = function() {
    return $("#led form");
  };
  view.getTimeZoneForm = function() {
    return $("#timeZone form");
  };
  view.getCancelButton = function() {
    return $("#cancel");
  };
  view.getSaveButton = function() {
    return $("#save");
  };
  view.getAdminCredentialsOverlay = function() {
    return $("#adminCredentials .overlay");
  };
  view.getCurrentPasswordField = function() {
    return $("#currentPassword");
  };
  view.getNewPassword = function() {
    return $("#newPassword");
  };
  view.getConfirmNewPassword = function() {
    return $("#passwordConfirm");
  };
  view.getScreenDisplayOverlay = function() {
    return $("#passwordRecovery #screenDisplay .overlay");
  };
  view.getScreenDisplayOnOffToggle = function() {
    return $("#passwordRecovery #screenDisplay .onOffToggle");
  };
  view.getLedBrightnessRadioButton = function() {
    return $("input[name='ledBrightnessHigh']");
  };
  view.getTimeZoneDropDown = function() {
    return $("#dropdownList");
  };
  view.getTimeZoneContainer = function() {
    return $("#timeZone");
  };
  view.handleScreenDisplayOnOffToggle = function() {
    var $thisToggle = $(this);
    var currentState = $thisToggle.attr("state");
    var enabled = currentState == "on" ? false : true;
    updateDisplayScreenNotificationOnOff(enabled);
  };
  view.handleCurrentPasswordFieldChange = function() {
    var $this = $(this);
    var currentPassword = user.password;
    var passwordTyped = hashPassword($this.val());
    if (currentPassword != passwordTyped) {
      view.getAdminCredentialsOverlay().addClass("disabled");
    } else {
      view.getAdminCredentialsOverlay().removeClass("disabled");
    }
    if ($this.val().length == 0) {
      view.getNewPassword().val("");
      view.getConfirmNewPassword().val("");
    }
  };
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCancelButtonClick = function(event) {
    event.preventDefault();
    view.popupHelper.close();
  };
  function getL10n() {
    var L10n;
    return (function() {
      return L10n || (L10n = localization.getTranslationsForLanguage());
    })();
  }
  view.handleSaveButtonClick = function(event) {
    event.preventDefault();
    var L10n = getL10n();
    var formAdminCredentialArray = getFormAdminCredential();
    var settingsFormArray = getSettingsForm();
    formHelper.clearAllFieldFormMessages();
    var newSettings = modalFormHelper.convertArrayToObject(settingsFormArray);
    var adminCredential = modalFormHelper.convertArrayToObject(formAdminCredentialArray);
    view.startActivity();
    getAppContext().saveAdminCredentials(newSettings, adminCredential).done(function(data) {
      settings = data.gateway;
      user = data.user;
      view.getNewPassword().val("");
      view.getConfirmNewPassword().val("");
      view.getCurrentPasswordField().val("");
      view.getAdminCredentialsOverlay().addClass("disabled");
      if (supportedFeaturesProvider.testFeatures(Features.TimeZone) && view.getTimeZoneDropDown().val() != timeZoneContext) {
        timeZoneModel.update({localTimeZone: view.getTimeZoneDropDown().val()}).then(function() {
          console.log("Successfully updated the timeZone");
        }).fail(function(err) {
          view.getTimeZoneDropDown().val(timeZoneContext);
          modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
          view.stopActivity();
        });
      }
      modalHelper.modalSuccessError([L10n.validation.save_success], modalHelper.TYPES.SUCCESS);
      view.updateSaveState();
      view.stopActivity();
    }).fail(function(err) {
      if ($.isArray(err)) {
        parseValidationErrors(err, L10n);
      } else if (err.code == utilities.errors.SAVE_INCOMPLETE) {
        modalHelper.modalSuccessError([L10n.validation.password_change_failed], modalHelper.TYPES.ERROR);
      } else {
        modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
      }
      view.stopActivity();
    });
  };
  function parseValidationErrors(errors, L10n) {
    $.each(errors, function(index, err) {
      if (err.code == PASSWORD_NOT_MATCH_ERROR) {
        var validationMap = formHelper.generateValidationFieldMap([{
          fieldName: "newPassword",
          validationType: "notIdenticalTo",
          validationParam: ""
        }], {password: "passwordConfirm"}, {messageOverrides: {password: {notIdenticalTo: L10n.modemPreferences.adminCredentials.not_identical_password}}});
        formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
      } else if (err.code == utilities.errors.VALIDATION_ERROR) {
        if (!err.validationErrors) {
          err.validationErrors = err.validationMessages;
        }
        var validationMap = formHelper.generateValidationFieldMap(err.validationErrors, {
          newPassword: "newPassword",
          currentPassword: "currentPassword",
          passwordConfirm: "passwordConfirm"
        });
        formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
      }
    });
  }
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.popupHelper = new PopupHelper(view, data);
    appContext = data.appContext;
    settings = data.contextData.gateway;
    user = data.contextData.user;
    view.getScreenDisplayOnOffToggle().click(view.handleScreenDisplayOnOffToggle);
    view.getCurrentPasswordField().on("input propertychange", view.handleCurrentPasswordFieldChange);
    view.getSaveButton().click(view.handleSaveButtonClick);
    view.getCancelButton().click(view.handleCancelButtonClick);
    view.getCloseButton().unbind("click").click(view.handleCancelButtonClick);
    view.getAdminCredentialsOverlay().addClass("disabled");
    if (supportedFeaturesProvider.testFeatures(Features.TimeZone)) {
      timeZoneContext = data.contextData.gateway.currentTimeZone;
      view.getTimeZoneContainer().show();
      timeZoneModel.addTimeZonesToTheList(view.getTimeZoneDropDown(), timeZoneContext);
    }
    if (supportedFeaturesProvider.testFeatures(Features.DisplayScreen)) {
      updateDisplayScreenNotificationOnOff(settings.displayOnScreen);
    }
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  function getAppContext() {
    return appContext;
  }
  function getSettingsForm() {
    var settingsForm = [];
    settingsForm = settingsForm.concat(getFormPasswordRecovery());
    settingsForm = settingsForm.concat(getFormLedBrightness());
    settingsForm = settingsForm.concat(getFormTimeZone());
    return settingsForm;
  }
  function updateDisplayScreenNotificationOnOff(enabled) {
    if (enabled) {
      view.getScreenDisplayOverlay().removeClass("disabled");
    } else {
      view.getScreenDisplayOverlay().addClass("disabled");
    }
    view.getScreenDisplayOnOffToggle().attr("state", enabled ? "on" : "off");
  }
  function getFormPasswordRecovery() {
    var formPasswordRecoveryArray = [];
    if (supportedFeaturesProvider.testFeatures(Features.DisplayScreen)) {
      formPasswordRecoveryArray.push({
        name: "displayOnScreen",
        value: view.getScreenDisplayOnOffToggle().attr("state") == "on" ? true : false
      });
    }
    return formPasswordRecoveryArray;
  }
  function getFormTimeZone() {
    var timeZoneForm = [];
    timeZoneForm.push({
      name: "localTimeZone",
      value: view.getTimeZoneDropDown().val()
    });
    return timeZoneForm;
  }
  function getFormLedBrightness() {
    var ledBrightnessForm = [];
    ledBrightnessForm.push({
      name: "ledBrightnessHigh",
      value: view.getLedBrightnessRadioButton().filter(":checked").val() == "1" ? true : false
    });
    return ledBrightnessForm;
  }
  function getFormAdminCredential() {
    if (view.getAdminCredentialsOverlay().hasClass("disabled")) {
      return null;
    } else {
      var $form = view.getAdminCredentialsForm();
      return $form.serializeArray();
    }
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/mynetwork/mynetwork", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/modalHelper", "lib/modemUI/localization", "lib/modemUI/tableHelper", "app/lib/activity/ActivityHelper", "app/lib/popup/PopupHelper", "lib/modemUI/debug", "lib/modemUI/template"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var modalHelper = require("lib/modemUI/modalHelper");
  var localization = require("lib/modemUI/localization");
  var tableHelper = require("lib/modemUI/tableHelper");
  var ActivityHelper = require("app/lib/activity/ActivityHelper");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var Template = require("lib/modemUI/template");
  Template.importTemplate("partials/popup/mynetwork/primaryWireless-table");
  Template.importTemplate("partials/popup/mynetwork/guestWireless-table");
  Template.importTemplate("partials/popup/mynetwork/ethernet-table");
  Template.importTemplate("partials/popup/mynetwork/usb-table");
  Template.importTemplate("partials/popup/mynetwork/fibeTV-table");
  var view = {
    path: "layout/popup/mynetwork/mynetwork",
    parent: "#content"
  };
  var appContext;
  controller.registerView(view);
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCloseButtonClick = function(event) {
    view.popupHelper.redirect();
  };
  view.getHideDevicesButton = function() {
    return $("#hideDevices");
  };
  view.getDeviceTableEthernet = function() {
    return $("#deviceTable-ethernet");
  };
  view.getDeviceTablePrimary = function() {
    return $("#deviceTable-primaryWireless");
  };
  view.getDeviceTableGuest = function() {
    return $("#deviceTable-guestWireless");
  };
  view.getDeviceTableUSB = function() {
    return $("#deviceTable-USB");
  };
  view.getDeviceTableHPNA = function() {
    return $("#deviceTable-fibeTV");
  };
  view.getShowDevicesButton = function() {
    return $("#showDevices");
  };
  view.getNetworkMapContainer = function() {
    return $("#networkMapContainer");
  };
  view.getHPNACircle = function() {
    return $('#networkMapContainer .mapItemCircle[devicesType="HPNA"]');
  };
  view.getNetworkMap = function() {
    return $("#networkMap");
  };
  view.getDisconnectedDevices = function() {
    return $("#deviceTableContainer table tr[status='DISCONNECTED']");
  };
  view.getDevicesTable = function() {
    return $("#deviceTableContainer table");
  };
  view.getCurrentDeviceTable = function() {
    var deviceType = view.getNetworkMapContainerMapItemCircle().filter(".current").attr("devicesType");
    return $("#deviceTableContainer").find("#deviceTable-" + deviceType).find("table");
  };
  view.getNetworkMapContainerMapItemCircle = function() {
    return $("#networkMapContainer .mapItemCircle");
  };
  view.handleNetworkMapContainerMapItemCircleClick = function() {
    updateNetworkMapCircleSelection($(this).attr("devicesType"));
    displayEmptyMessage(view.getCurrentDeviceTable().parent(), true);
  };
  view.getNumberCurrentDevices = function() {
    return $("#currentDevicesType .numDevices");
  };
  view.getDisplayControlSelectedTable = function() {
    return view.getDevicesTable().find(".displayControl");
  };
  view.handleHideDevicesButtonClick = function() {
    view.getDisconnectedDevices().hide();
    $(this).hide();
    view.getShowDevicesButton().show();
    displayEmptyMessage(view.getCurrentDeviceTable().parent(), true);
  };
  view.handleShowDevicesButtonClick = function() {
    view.getDisconnectedDevices().show();
    $(this).hide();
    view.getHideDevicesButton().show();
    displayEmptyMessage(view.getCurrentDeviceTable().parent(), true);
  };
  view.getDeviceEditButton = function() {
    return $(".deviceTable div.editSettingsIcon");
  };
  view.handleDeviceEditButtonClick = function() {
    var deviceId = $(this).parent().parent().attr("deviceID");
    getAppContext().redirectToSettingsPage(deviceId, view.getNetworkMap().attr("class"));
  };
  view.getDisconnectedDeviceForgetButton = function() {
    return $(".deviceTable div.forget");
  };
  view.getForgetAllButton = function() {
    return $("#forgetDevices");
  };
  view.getSortIcons = function() {
    return $(".sortIcon");
  };
  view.getEjectIcons = function() {
    return view.getDeviceTableUSB().find("tbody tr").not("[status='DISCONNECTED']").find(".ejectIcon");
  };
  view.activityHandler = ActivityHelper.pageActivityHandler();
  view.startActivity = function() {
    view.activityHandler.startActivity();
  };
  view.stopActivity = function() {
    view.activityHandler.stopActivity();
  };
  view.handleEjectIconsClick = function() {
    var L10n = localization.getTranslationsForLanguage();
    var $this = $(this);
    var parent = $this.parent().parent();
    var usbName = parent.find(".deviceName").text();
    var text = L10n.myNetwork.eject_device_conf.replace("{t_device}", usbName);
    var usbUID = parent.attr("usbID");
    var usbPID = parent.attr("usbPID");
    modalHelper.modalConfirm([text], function() {
      $this.attr("disabled", "disabled");
      getAppContext().ejectUSBDevice(usbPID, usbUID).done(function() {
        parent.remove();
        view.getDisconnectedDevices().remove();
        updateTotalCountsAfterDisconnectDevice();
        var successText = L10n.myNetwork.eject_device_complete.replace("{t_device}", usbName);
        modalHelper.modalSuccessError([successText], modalHelper.TYPES.SUCCESS);
      }).fail(function(err) {
        modalHelper.modalSuccessError([L10n.validation.eject_device_failure], modalHelper.TYPES.ERROR);
      });
    }, function() {});
  };
  view.handleSortIconsClick = function() {
    tableHelper.handleSort($(this), view.getCurrentDeviceTable());
  };
  view.handleForgetAllButtonClick = function() {
    var L10n = localization.getTranslationsForLanguage();
    var $this = $(this);
    modalHelper.modalConfirm([L10n.overlay.forget_devices_conf], function() {
      getAppContext().forgetAllDevices().done(function() {
        $this.attr("disabled", "disabled");
        view.getShowDevicesButton().attr("disabled", "disabled");
        view.getHideDevicesButton().attr("disabled", "disabled");
        view.getDisconnectedDevices().remove();
        updateTotalCountsAfterDisconnectDevice();
        modalHelper.modalSuccessError([L10n.myNetwork.all_devices_forget], modalHelper.TYPES.SUCCESS);
      }).fail(function(err) {
        modalHelper.modalSuccessError([L10n.validation.forget_device_failed], modalHelper.TYPES.ERROR);
      });
    }, function() {});
  };
  view.handleDisconnectedDeviceForgetButton = function() {
    var $this = $(this);
    var parent = $this.parent().parent().parent();
    var deviceId = parent.attr("deviceID");
    var L10n = localization.getTranslationsForLanguage();
    getAppContext().forgetDevice(deviceId).done(function() {
      parent.remove();
      updateTotalCountsAfterDisconnectDevice();
      modalHelper.modalSuccessError([L10n.myNetwork.device_forget], modalHelper.TYPES.SUCCESS);
    }).fail(function(err) {
      modalHelper.modalSuccessError([L10n.validation.forget_device_failed], modalHelper.TYPES.ERROR);
    });
  };
  view.handleSetTableBasicAdvancedClick = function() {
    var $thisTable = $(this).parents(".deviceTable");
    if ($thisTable.is(":visible")) {
      if ($thisTable.hasClass("basic")) {
        $thisTable.removeClass("basic").addClass("advanced");
      } else if ($thisTable.hasClass("advanced")) {
        $thisTable.removeClass("advanced").addClass("basic");
      }
    }
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    $.cookie("modemUI-deviceSettings", null);
    view.popupHelper = new PopupHelper(view, data);
    view.getCloseButton().unbind("click").click(view.handleCloseButtonClick);
    appContext = data.appContext;
    if (!data.contextData.showIptvDevices) {
      view.getHPNACircle().appendTo("#networkMapContainer");
      view.getNetworkMapContainer().attr("hasFibeTV", "FALSE");
    }
    var previousNetworkTypeSelected = $.cookie("modemUI-myNetwork");
    if (previousNetworkTypeSelected) {
      view.getNetworkMap().removeClass().addClass(previousNetworkTypeSelected);
      $.cookie("modemUI-myNetwork", null);
    }
    view.getNetworkMapContainerMapItemCircle().click(view.handleNetworkMapContainerMapItemCircleClick);
    view.getHideDevicesButton().click(view.handleHideDevicesButtonClick);
    view.getShowDevicesButton().click(view.handleShowDevicesButtonClick);
    view.getDeviceEditButton().click(view.handleDeviceEditButtonClick);
    view.getDisconnectedDeviceForgetButton().click(view.handleDisconnectedDeviceForgetButton);
    view.getForgetAllButton().click(view.handleForgetAllButtonClick);
    view.getSortIcons().click(view.handleSortIconsClick);
    view.getEjectIcons().click(view.handleEjectIconsClick);
    view.getDisplayControlSelectedTable().click(view.handleSetTableBasicAdvancedClick);
    view.getDisconnectedDevices().hide();
    tableHelper.truncate(view.getDeviceTableEthernet().find("tbody td.colDeviceName .displayName"));
    tableHelper.truncate(view.getDeviceTablePrimary().find("tbody td.colDeviceName .displayName"));
    tableHelper.truncate(view.getDeviceTableGuest().find("tbody td.colDeviceName .displayName"));
    tableHelper.truncate(view.getDeviceTableUSB().find("tbody td.colDeviceName .displayName"));
    tableHelper.truncate(view.getDeviceTableHPNA().find("tbody td.colDeviceName .displayName"));
    tableHelper.sort(view.getDeviceTableEthernet().find("table"), "displayName", false);
    tableHelper.sort(view.getDeviceTablePrimary().find("table"), "displayName", false);
    tableHelper.sort(view.getDeviceTableGuest().find("table"), "displayName", false);
    tableHelper.sort(view.getDeviceTableUSB().find("table"), "displayName", false);
    tableHelper.sort(view.getDeviceTableHPNA().find("table"), "displayName", false);
    calculateTotalDevicesConnected(view.getDeviceTableEthernet(), view.getNetworkMapContainer().find("#ethernetCircle"));
    calculateTotalDevicesConnected(view.getDeviceTablePrimary(), view.getNetworkMapContainer().find("#primaryWirelessCircle"));
    calculateTotalDevicesConnected(view.getDeviceTableGuest(), view.getNetworkMapContainer().find("#guestWirelessCircle"));
    calculateTotalDevicesConnected(view.getDeviceTableUSB(), view.getNetworkMapContainer().find("#usbCircle"));
    calculateTotalDevicesConnected(view.getDeviceTableHPNA(), view.getNetworkMapContainer().find("#fibeTVCircle"));
    var currentDevices = view.getNetworkMap().attr("class");
    updateNetworkMapCircleSelection(currentDevices);
    if (view.getDisconnectedDevices().length > 0) {
      view.getForgetAllButton().removeAttr("disabled");
    }
    displayEmptyMessage(view.getDeviceTablePrimary(), false);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  function getAppContext() {
    return appContext;
  }
  function updateNetworkMapCircleSelection(currentDevice) {
    view.getNetworkMapContainerMapItemCircle().removeClass("current");
    view.getNetworkMapContainerMapItemCircle().filter('[devicesType="' + currentDevice + '"]').addClass("current");
    view.getNetworkMap().removeClass().addClass(currentDevice);
    view.getNumberCurrentDevices().text(view.getNetworkMapContainerMapItemCircle().filter(".current").attr("numDevices"));
  }
  function updateTotalCountsAfterDisconnectDevice() {
    view.getDevicesTable().each(function(index, table) {
      var totalNumberOfDevices = $(table).find("tbody tr").length;
      var deviceType = $(table).attr("devicesType");
      view.getNetworkMapContainerMapItemCircle().filter('[devicesType="' + deviceType + '"]').attr("numDevices", totalNumberOfDevices);
      view.getNetworkMapContainerMapItemCircle().filter('[devicesType="' + deviceType + '"]').find(".numDevices").text(totalNumberOfDevices);
      if ($(table).is(":visible")) {
        view.getNumberCurrentDevices().text(totalNumberOfDevices);
      }
    });
  }
  function calculateTotalDevicesConnected(table, circle) {
    var totalDevicesConnected = $(table).find("tbody tr").not("[status='DISCONNECTED']").length;
    $(circle).attr("numDevices", totalDevicesConnected);
    $(circle).find(".numDevices").text(totalDevicesConnected);
  }
  function displayEmptyMessage(table, countOnlyVisible) {
    var selector = "tbody tr:visible";
    if (!countOnlyVisible) {
      selector = "tbody tr[status!='DISCONNECTED']";
    }
    var trs = $(table).find(selector).length;
    if (trs == 0) {
      $(table).addClass("empty");
    } else {
      $(table).removeClass("empty");
    }
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/advancedtools", ["js/bundled/q", "lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/utilities", "lib/architecture/features", "lib/architecture/supportedFeaturesProvider", "lib/architecture/services/ServiceManager", "lib/architecture/services/valueHelpers/ServiceStateHelper", "lib/architecture/plume/PlumeHelper", "lib/architecture/modemUI/models/passpointState", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/advancedtools", "app/desktop/views/layout/popup/advancedtools/networking", "app/desktop/views/layout/popup/advancedtools/wifi", "app/desktop/views/layout/popup/advancedtools/modem", "app/desktop/views/layout/popup/advancedtools/tools", "lib/architecture/modemUI/models/upnp", "lib/architecture/modemUI/models/dlna", "lib/architecture/modemUI/models/ipv6", "lib/architecture/modemUI/models/sipAlgState", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var Q = require("js/bundled/q");
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var utilities = require("lib/modemUI/utilities");
  var Features = require("lib/architecture/features");
  var supportedFeaturesProvider = require("lib/architecture/supportedFeaturesProvider").default;
  var ServiceManager = require("lib/architecture/services/ServiceManager");
  var ServiceStateHelper = require("lib/architecture/services/valueHelpers/ServiceStateHelper");
  var PlumeHelper = require("lib/architecture/plume/PlumeHelper");
  var passpointStateRepository = require("lib/architecture/modemUI/models/passpointState").default;
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/advancedtools");
  require("app/desktop/views/layout/popup/advancedtools/networking");
  require("app/desktop/views/layout/popup/advancedtools/wifi");
  require("app/desktop/views/layout/popup/advancedtools/modem");
  require("app/desktop/views/layout/popup/advancedtools/tools");
  var upnpModel = require("lib/architecture/modemUI/models/upnp");
  var dlnaModel = require("lib/architecture/modemUI/models/dlna");
  var ipv6Model = require("lib/architecture/modemUI/models/ipv6");
  var sipAlgStateRepository = require("lib/architecture/modemUI/models/sipAlgState").sipAlgStateRepository;
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var context = {
    path: "advancedtools",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{
          path: "layout/popup/advancedtools/advancedtools",
          children: [{path: "layout/popup/advancedtools/networking"}, {path: "layout/popup/advancedtools/wifi"}, {path: "layout/popup/advancedtools/modem"}, {path: "layout/popup/advancedtools/tools"}]
        }]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "dashboard"
    },
    loadContextData: function(contextData) {
      var L10n = localization.getTranslationsForLanguage();
      var groupDeferredResults = utilities.genDeferred();
      var resultList = {
        upnp: {},
        dlna: {},
        ipv6: {},
        isIPv6Allowed: supportedFeaturesProvider.testFeatures(Features.IPv6Supported),
        sipAlgState: {},
        passpointState: {},
        isPasspointEnable: false,
        title: L10n.advancedTools.title,
        isWholeHomeWifiEnabled: false
      };
      var promiseList = [];
      promiseList.push(upnpModel.getSingle(upnpModel.advancedPrototype).then(function(upnp) {
        resultList.upnp = upnp;
      }).fail(function(e) {
        errorConsole.error("Unable to retrieve primary 2.4GHz network: %O", e);
      }));
      promiseList.push(dlnaModel.getSingle(dlnaModel.advancedPrototype).then(function(data) {
        resultList.dlna = data;
      }).fail(function() {
        console.log("Unable to retrieve DLNA data.");
      }));
      promiseList.push(ipv6Model.getSingle(ipv6Model.fullPrototype).then(function(data) {
        resultList.ipv6 = data;
      }).fail(function() {
        console.log("Unable to fetch IPv6 info.");
      }));
      promiseList.push(sipAlgStateRepository.getSingle().then(function(data) {
        resultList.sipAlgState = data;
      }).fail(function() {
        console.log("Unable to fetch SIP/ALG info");
      }));
      promiseList.push(passpointStateRepository.getSingle().then(function(data) {
        resultList.passpointState = data;
      }).fail(function() {
        console.log("Enable to fetch Passpoint info");
      }));
      promiseList.push(PlumeHelper.checkPlumeEnabled().then(function(isPlumeEnabled) {
        resultList.isPasspointEnable = isPlumeEnabled;
      }).fail(function(err) {
        console.error("Unable to fetch Plume/Whole Home Wifi info - error: " + err);
      }));
      promiseList.push(PlumeHelper.checkPlumeEnabled().then(function(isPlumeEnabled) {
        resultList.isWholeHomeWifiEnabled = isPlumeEnabled;
      }).fail(function(err) {
        console.error("Unable to fetch Plume/Whole Home Wifi info - error: " + err);
      }));
      Q.all(promiseList).then(function() {
        groupDeferredResults.resolve($.extend({}, contextData, resultList));
      }).fail(function(err) {
        groupDeferredResults.reject(err);
      });
      return groupDeferredResults.promise();
    }
  };
  controller.registerAppContext(context);
  function isSubscribedToFibeVoice() {
    var serviceManager = ServiceManager.getInstance();
    var voiceService = serviceManager.getVoiceService();
    var voiceStateHelper = new ServiceStateHelper(voiceService.getState());
    return voiceStateHelper.isEffectivelySubscribed();
  }
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.saveUpnpStatus = function(upnp) {
    var saveDeferred = utilities.genDeferred();
    upnpModel.update(upnp).then(function() {
      saveDeferred.resolve();
    }).fail(function(err) {
      errorConsole.error(err);
      errorConsole.error("Could not set upnp enabled state to " + upnpEnabled + ": %o", err);
      saveDeferred.reject($.extend({}, err, {code: utilities.errors.VALIDATION_ERROR}));
    });
    return saveDeferred.promise();
  };
  context.saveDlnaStatus = function(dlna) {
    var saveDeferred = utilities.genDeferred();
    dlnaModel.update(dlna).then(function() {
      saveDeferred.resolve();
    }).fail(function(err) {
      errorConsole.error(err);
      saveDeferred.reject({code: utilities.errors.SAVE_ERROR});
    });
    return saveDeferred.promise();
  };
  context.saveIPv6Status = function(ipv6) {
    var saveDeferred = utilities.genDeferred();
    ipv6Model.update(ipv6).then(function() {
      saveDeferred.resolve();
    }).fail(function(err) {
      errorConsole.error(err);
      saveDeferred.reject({code: utilities.errors.SAVE_ERROR});
    });
    return saveDeferred.promise();
  };
  context.saveSipAlgState = function(sipAlgState) {
    return sipAlgStateRepository.update(sipAlgState).fail(function(err) {
      errorConsole.error(err);
      return Q.reject({code: utilities.errors.SAVE_ERROR});
    });
  };
  context.savePasspointState = function(passpointState) {
    return passpointStateRepository.update(passpointState).fail(function(err) {
      errorConsole.error(err);
      return Q.reject({code: utilities.errors.SAVE_ERROR});
    });
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/wifi/wps", ["lib/wrapper/jquery", "js/bundled/q", "lib/modemUI/controller", "lib/modemUI/utilities", "lib/modemUI/localization", "lib/architecture/dataMapper", "lib/modemUI/modalHelper", "lib/modemUI/uiHelper", "app/lib/popup/PopupHelper", "app/lib/activity/ActivityHelper", "lib/architecture/wifi/wps/WpsErrors", "app/lib/wifi/wps/WpsTimerHelper", "lib/architecture/wifi/wps/WpsStates", "lib/architecture/wifi/NetworkGroups", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var controller = require("lib/modemUI/controller");
  var utilities = require("lib/modemUI/utilities");
  var localization = require("lib/modemUI/localization");
  var dataMapper = require("lib/architecture/dataMapper");
  var modalHelper = require("lib/modemUI/modalHelper");
  var uiHelper = require("lib/modemUI/uiHelper");
  var formHelper = uiHelper.form;
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var ActivityHelper = require("app/lib/activity/ActivityHelper");
  var WpsErrors = require("lib/architecture/wifi/wps/WpsErrors");
  var WpsTimerHelperLib = require("app/lib/wifi/wps/WpsTimerHelper");
  var WpsStates = require("lib/architecture/wifi/wps/WpsStates");
  var NetworkGroups = require("lib/architecture/wifi/NetworkGroups");
  var WpsTimerHelper = WpsTimerHelperLib.WpsTimerHelper;
  var StateWaiting = WpsStates.StateWaiting;
  var PRIMARY_NETWORK_GROUP = NetworkGroups.PRIMARY_NETWORK_GROUP;
  var IPTV_NETWORK_GROUP = NetworkGroups.IPTV_NETWORK_GROUP;
  var WpsErrorNoNetworks = WpsErrors.WpsErrorNoNetworks;
  var WpsErrorInvalidGroup = WpsErrors.WpsErrorInvalidGroup;
  var WpsErrorMacFilteringEnabled = WpsErrors.WpsErrorMacFilteringEnabled;
  var WpsErrorInvalidMode = WpsErrors.WpsErrorInvalidMode;
  var FormErrorSaveIncomplete = utilities.errors.SAVE_INCOMPLETE;
  var FormErrorSaveFailed = utilities.errors.SAVE_ERROR;
  var FormErrorValidationFailed = utilities.errors.VALIDATION_ERROR;
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/advancedtools/wifi/wps",
    parent: "#content"
  };
  controller.registerView(view);
  var pageHelper = null;
  var primaryTimerHelper = new WpsTimerHelper();
  var iptvTimerHelper = new WpsTimerHelper();
  function getWpsHelper() {
    return pageHelper.getSelectedWpsHelper();
  }
  function getTabHelper() {
    return pageHelper.getSelectedTabHelper();
  }
  function getWpsState() {
    return getTabHelper().getCurrentState();
  }
  view.activityHandler = ActivityHelper.pageActivityHandler();
  view.startActivity = function() {
    view.activityHandler.startActivity();
  };
  view.stopActivity = function() {
    view.activityHandler.stopActivity();
  };
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCloseButtonClick = function(event) {
    view.popupHelper.redirect();
  };
  view.getContainer = function() {
    return $("#WPS-Settings .colContentContainer.formCenter");
  };
  view.getTab = function() {
    return $(".tabContainer .tabHeader .tab");
  };
  view.getOnOffToggle = function() {
    return $("#WPS-Settings .onOffToggle");
  };
  view.getGeneratePINButton = function() {
    return $(".generatePin");
  };
  view.getRequiredResourceDisabledContainer = function() {
    return $("#requiredResourceDisabled");
  };
  view.getPINField = function() {
    return $("#networkPin");
  };
  view.getRegisterButton = function() {
    return $(".register");
  };
  view.getClientPin = function() {
    return $("#clientPin");
  };
  view.handleOnOffClick = function() {
    var $thisToggle = $(this);
    var currentState = $thisToggle.attr("state");
    var isEnabled = currentState == "on" ? false : true;
    updateWpsEnabled(isEnabled).then(function() {
      if (!isEnabled && primaryTimerHelper.isWPSTimerActive()) {
        primaryTimerHelper.stopWPSTimer();
      }
    });
  };
  view.handleGeneratePINButtonClick = function(event) {
    event.preventDefault();
    generatePin().then(function(networkPin) {
      if (networkPin) {
        view.getPINField().val(networkPin);
      }
    });
  };
  view.handleRegisterButtonClick = function(event) {
    event.preventDefault();
    var clientPin = view.getClientPin().val();
    registerPin(clientPin).then(function() {
      view.getClientPin().val("");
    });
  };
  view.handleTabClick = function() {
    var context = $(this).parents(".tabContainer");
    var tabIndex = $(this).index();
    var thisTabBody = context.children(".tabBody");
    $(".tab", context).removeClass("current");
    $(this).addClass("current");
    $(".tabContent", thisTabBody).css("display", "none");
    $(".tabContent:eq(" + tabIndex + ")", thisTabBody).css("display", "block");
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.popupHelper = new PopupHelper(view, data);
    view.getCloseButton().unbind("click").click(view.handleCloseButtonClick);
    var contextData = data.contextData;
    var isIptvSupported = contextData.isIptvSupported;
    pageHelper = contextData.pageHelper;
    if (isIptvSupported) {
      view.getTab().click(view.handleTabClick);
      var currentTab = contextData.selectedTabName;
      if (currentTab != undefined) {
        view.getTab().removeClass("current");
        var newTab = view.getTab().filter("[tab=" + currentTab + "]");
        var index = newTab.index();
        newTab.addClass("current");
        $(".tabContent").hide();
        $(".tabContent:eq(" + index + ")").show();
      }
    }
    view.getOnOffToggle().click(view.handleOnOffClick);
    view.getGeneratePINButton().click(view.handleGeneratePINButtonClick);
    view.getRegisterButton().click(view.handleRegisterButtonClick);
    var primaryTabHelper = pageHelper.getTabHelperForGroup(PRIMARY_NETWORK_GROUP);
    var primaryWpsHelper = primaryTabHelper.getWpsHelper();
    var primaryWpsState = primaryTabHelper.getCurrentState();
    primaryTimerHelper.bindOverlayElement("#WPS-Settings #primaryTabContent .overlay").bindContainerElement("#primaryTabContent div#timer").bindLabelElement("#primaryTabContent #timer div").bindLabelElement("#primaryTabContent #timer div").bindMessageHandler(generateMessageHandler(PRIMARY_NETWORK_GROUP)).init(primaryWpsHelper, primaryWpsState);
    updateToggle(primaryWpsState.isEnabled);
    primaryTimerHelper.listenWPSStatusChange();
    primaryTimerHelper.createProgressBarElement(1);
    if (primaryTimerHelper.refreshWPSCountdownTime() || primaryWpsState.wpsButtonState.toUpperCase() == StateWaiting) {
      primaryTimerHelper.showOverlay();
    }
    primaryTimerHelper.initWPSTimer();
    if (isIptvSupported) {
      var iptvTabHelper = pageHelper.getTabHelperForGroup(IPTV_NETWORK_GROUP);
      var iptvWpsHelper = iptvTabHelper.getWpsHelper();
      var iptvWpsState = iptvTabHelper.getCurrentState();
      iptvTimerHelper.bindOverlayElement("#WPS-Settings #iptvTabContent .overlay").bindContainerElement("#iptvTabContent div#timer").bindLabelElement("#iptvTabContent #timer div").bindMessageHandler(generateMessageHandler(IPTV_NETWORK_GROUP)).init(iptvWpsHelper, iptvWpsState);
      iptvTimerHelper.listenWPSStatusChange();
      iptvTimerHelper.createProgressBarElement(1);
      if (iptvTimerHelper.refreshWPSCountdownTime() || iptvWpsState.wpsButtonState.toUpperCase() == StateWaiting) {
        iptvTimerHelper.showOverlay();
      }
      iptvTimerHelper.initWPSTimer();
    }
    displayErrorsRelatedToWirelessBandDisabled();
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
    if (primaryTimerHelper) {
      primaryTimerHelper.cleanupListeners();
    }
    if (iptvTimerHelper) {
      iptvTimerHelper.cleanupListeners();
    }
  };
  function updateToggle(enabled) {
    if (enabled) {
      primaryTimerHelper.hideOverlay();
    } else {
      primaryTimerHelper.showOverlay();
    }
    view.getOnOffToggle().attr("state", enabled ? "on" : "off");
  }
  function setTimerCookie(expiryTimestamp) {
    $.cookie("modemUI-wpsTimerExpiry", expiryTimestamp);
  }
  function readTimerCookie() {
    return $.cookie("modemUI-wpsTimerExpiry");
  }
  function findNetworkContainerForElement(selector) {
    return $(selector).closest("[data-network-group-id]");
  }
  function findNetworkGroupIdForElement(selector) {
    return findNetworkContainerForElement(selector).data("network-group-id");
  }
  function getNetworkFormByGroupId(groupId) {
    return $("[data-network-group-id=" + groupId + "]");
  }
  var messageTimeout = null;
  var MESSAGE_DURATION = 15 * 1000;
  function getGeneralMessage(container) {
    container = container || getNetworkFormByGroupId(PRIMARY_NETWORK_GROUP);
    return $(".wpsSettingsMessage", container);
  }
  function generateMessageHandler(groupId) {
    var formContainer = getNetworkFormByGroupId(groupId);
    var messageContainer = getGeneralMessage(formContainer);
    var clearMessage = function() {
      clearTimeout(messageTimeout);
      messageContainer.fadeOut("slow", function() {
        messageContainer.empty();
      });
      messageTimeout = null;
    };
    return function(messageId, isSuccess) {
      var L10n = localization.getTranslationsForLanguage();
      var message = messageId ? L10n.manageWiFi.wps[messageId] : "";
      if (message) {
        messageContainer.empty().toggleClass("success", isSuccess).text(message).show();
        messageTimeout = setTimeout(function() {
          clearMessage();
        }, MESSAGE_DURATION);
      } else {
        clearMessage();
      }
    };
  }
  function preUpdate() {
    formHelper.clearAllFieldFormMessages();
    getGeneralMessage().empty();
    view.startActivity();
  }
  function postUpdateSuccess() {
    view.stopActivity();
  }
  function handleValidationMessages(validationErrors) {
    var validationMap = formHelper.generateValidationFieldMap(validationErrors, {
      clientPin: "clientPin",
      networkPin: "networkPin"
    }, {});
    formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
  }
  function simplePostUpdateFailure(err) {
    var L10n = localization.getTranslationsForLanguage();
    view.stopActivity();
    if (err && err.code) {
      switch (err.code) {
        case FormErrorValidationFailed:
          handleValidationMessages(err.validationErrors);
          return ;
        case FormErrorSaveFailed:
          modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
          return ;
        case FormErrorSaveIncomplete:
          modalHelper.modalSuccessError([L10n.validation.wps_save_pin_on_all_networks_failed], modalHelper.TYPES.ERROR);
          return ;
      }
    }
    errorConsole.error("Unexpected error:", err);
    modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
  }
  function postUpdateFailure(err) {
    var L10n = localization.getTranslationsForLanguage();
    view.stopActivity();
    if (err && err.code) {
      switch (err.code) {
        case FormErrorValidationFailed:
          handleValidationMessages(err.validationErrors);
          return ;
        case FormErrorSaveFailed:
        case FormErrorSaveIncomplete:
          modalHelper.modalSuccessError([L10n.validation.generic_failure], modalHelper.TYPES.ERROR);
          return ;
        case WpsErrorMacFilteringEnabled:
          modalHelper.modalConfirm([L10n.advanced_wifi.mac_filtering_and_wps, L10n.advanced_wifi.turn_off_mac_filtering], function() {
            getWpsHelper().disableMacFiltering().then(function() {
              return updateWpsEnabled(true);
            }).fail(function(err) {
              modalHelper.modalSuccessError([L10n.manageWiFi.macFiltering.error_to_disable], modalHelper.TYPES.ERROR);
            });
          }, function() {});
          return ;
      }
      errorConsole.error("Unexpected error:", err);
      modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
    }
  }
  function updateWpsEnabled(isEnabled) {
    var wpsHelper = getWpsHelper();
    return Q(void 0).then(function() {
      return preUpdate();
    }).then(function() {
      return wpsHelper.enableWps(isEnabled);
    }).then(function() {
      return Q(void 0).then(function() {
        postUpdateSuccess();
      }).then(function() {
        updateToggle(isEnabled);
      });
    }).fail(function(err) {
      return postUpdateFailure(err);
    });
  }
  function generatePin() {
    var wpsHelper = getWpsHelper();
    return Q(void 0).then(function() {
      return preUpdate();
    }).then(function() {
      return wpsHelper.generateNetworkPin();
    }).then(function(networkPin) {
      return Q(void 0).then(function() {
        postUpdateSuccess();
      }).then(function() {
        return networkPin;
      });
    }).fail(function(err) {
      return simplePostUpdateFailure(err);
    });
  }
  function registerPin(devicePin) {
    var wpsHelper = getWpsHelper();
    return Q(void 0).then(function() {
      return preUpdate();
    }).then(function() {
      return wpsHelper.registerDevicePin(devicePin);
    }).then(function(networkPin) {
      return postUpdateSuccess();
    }).fail(function(err) {
      return postUpdateFailure(err);
    });
  }
  function displayErrorsRelatedToWirelessBandDisabled() {
    var messagesToDisplay = getTabHelper().getWirelessBandMessages();
    if (messagesToDisplay.length > 0) {
      view.getRequiredResourceDisabledContainer().show();
      $(messagesToDisplay.toString()).show();
    }
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/wifi/macfiltering", ["lib/wrapper/jquery", "js/bundled/q", "npm:underscore@1.8.3", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/utilities", "lib/modemUI/gatewayInfo", "app/lib/wifi/MacFilteringHelper", "lib/architecture/wifi/isMacFilteringDevice", "lib/architecture/plume/PlumeHelper", "lib/architecture/modemUI/models/deviceCustom", "lib/architecture/modemUI/models/device", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/wifi/macfiltering", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var _ = require("npm:underscore@1.8.3");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var utilities = require("lib/modemUI/utilities");
  var gatewayInfo = require("lib/modemUI/gatewayInfo");
  var MacFilteringHelper = require("app/lib/wifi/MacFilteringHelper");
  var isMacFilteringDeviceModule = require("lib/architecture/wifi/isMacFilteringDevice");
  const PlumeHelper = require("lib/architecture/plume/PlumeHelper");
  var deviceCustomModel = require("lib/architecture/modemUI/models/deviceCustom");
  var deviceModel = require("lib/architecture/modemUI/models/device");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/wifi/macfiltering");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var macFilteringHelper = null;
  var isMacFilteringDevice = isMacFilteringDeviceModule.isMacFilteringDevice;
  var context = {
    path: "advancedtools/macfiltering",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/advancedtools/wifi/macfiltering"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "advancedtools"
    },
    loadContextData: function(contextData) {
      if (macFilteringHelper === null)
        macFilteringHelper = new MacFilteringHelper();
      var groupDeferredResults = new $.Deferred();
      var resultList = {
        devices: [],
        filteredMacs: [],
        isReducedControl: false
      };
      var L10n = localization.getTranslationsForLanguage();
      var promiseList = [];
      var p;
      promiseList.push(PlumeHelper.checkPlumeEnabled().then(function(isPlumeEnabled) {
        resultList.isReducedControl = !isPlumeEnabled;
      }).fail(function(err) {
        errorConsole.error("Unable to fetch Plume/Whole Home Wifi info - error: " + err);
      }));
      p = deviceCustomModel.getCachedDeviceListing().then(function(data) {
        resultList.devices = _.filter(data.devices, isMacFilteringDevice);
      }).fail(function(err) {
        errorConsole.error("Unable to retrieve devices: %o", err);
      });
      promiseList.push(p);
      p = macFilteringHelper.syncState();
      promiseList.push(p);
      p = macFilteringHelper.getFilteredMacs().then(function(macAddresses) {
        resultList.filteredMacs = macAddresses;
      });
      promiseList.push(p);
      Q.all(promiseList).then(function() {
        groupDeferredResults.resolve($.extend({}, contextData, {
          devices: resultList.devices,
          filteredMacs: resultList.filteredMacs,
          isReducedControl: resultList.isReducedControl,
          title: L10n.manageWiFi.macFiltering.title
        }));
      });
      return groupDeferredResults.promise();
    }
  };
  controller.registerAppContext(context);
  context.isMacFilteringEnabled = function() {
    return macFilteringHelper.isMacFilteringEnabled();
  };
  context.isWpsEnabled = function() {
    return macFilteringHelper.isWpsEnabled();
  };
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.saveMACFiltering = function(filteringEnabled, macAddresses) {
    return Q(void 0).then(function() {
      return macFilteringHelper.update(filteringEnabled, macAddresses);
    });
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/plume/checkPlumeEnabled", ["lib/architecture/plume/plumeRepository"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var plumeRepository_1 = require("lib/architecture/plume/plumeRepository");
  exports.checkPlumeEnabled = function() {
    return plumeRepository_1.fetchPlumeData({isEnabled: null}).then(function(_a) {
      var isEnabled = _a.isEnabled;
      return isEnabled || false;
    });
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/managewifi/extractSecurityModes", ["app/lib/wifi/desktop/managewifi/toSecurityModeSettings"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var toSecurityModeSettings_1 = require("app/lib/wifi/desktop/managewifi/toSecurityModeSettings");
  exports.extractSecurityModes = function(list) {
    return list.map(toSecurityModeSettings_1.toSecurityModeSettings);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/popup/popupPageHelper", ["lib/wrapper/jquery", "app/lib/popup/selectors"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var $ = require("lib/wrapper/jquery");
  var selectors_1 = require("app/lib/popup/selectors");
  exports.getCloseButton = function(buttonSelector) {
    if (buttonSelector === void 0) {
      buttonSelector = selectors_1.CloseButton;
    }
    return $(buttonSelector);
  };
  exports.bindCloseButtonHandler = function(handler, buttonSelector) {
    exports.getCloseButton(buttonSelector).unbind("click").on("click", handler);
  };
  exports.unbindCloseButtonHandler = function(buttonSelector) {
    exports.getCloseButton(buttonSelector).unbind("click");
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/popup/closePopup", ["app/lib/popup/constants", "app/lib/popup/goToPrevious", "app/lib/popup/triggerCardReload", "app/lib/popup/removeOverlay", "app/lib/popup/clearContents", "app/lib/popup/popupPageHelper", "app/lib/popup/selectors"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var constants_1 = require("app/lib/popup/constants");
  var goToPrevious_1 = require("app/lib/popup/goToPrevious");
  var triggerCardReload_1 = require("app/lib/popup/triggerCardReload");
  var removeOverlay_1 = require("app/lib/popup/removeOverlay");
  var clearContents_1 = require("app/lib/popup/clearContents");
  var popupPageHelper_1 = require("app/lib/popup/popupPageHelper");
  var selectors_1 = require("app/lib/popup/selectors");
  exports.closePopup = function(previousUrl, isInnerPopup, containerSelector) {
    if (isInnerPopup === void 0) {
      isInnerPopup = false;
    }
    if (containerSelector === void 0) {
      containerSelector = selectors_1.MainContainer;
    }
    removeOverlay_1.removeOverlay(containerSelector);
    if (isInnerPopup) {
      clearContents_1.clearContents(containerSelector);
    } else if (previousUrl === constants_1.DASHBOARD_URL) {
      triggerCardReload_1.triggerCardReload();
    }
    popupPageHelper_1.unbindCloseButtonHandler();
    goToPrevious_1.goToPrevious(previousUrl);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/popup/confirmNavigation", ["app/lib/popup/showNavigationConfirmation"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var showNavigationConfirmation_1 = require("app/lib/popup/showNavigationConfirmation");
  exports.confirmNavigation = function(navigationHandler, checkConfirmationRequired) {
    checkConfirmationRequired() ? showNavigationConfirmation_1.showNavigationConfirmation(navigationHandler) : navigationHandler();
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/managewifi/formState", ["app/lib/wifi/common/form/useSimpleState", "npm:underscore@1.8.3"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var useSimpleState_1 = require("app/lib/wifi/common/form/useSimpleState");
  var _ = require("npm:underscore@1.8.3");
  var formStateEventHandlers = [];
  exports.formState = {
    plumeEnabledState: useSimpleState_1.useSimpleState(false),
    guestEnabledState: useSimpleState_1.useSimpleState(false),
    formInputState: useSimpleState_1.useSimpleState({}),
    securityModeState: useSimpleState_1.useSimpleState([])
  };
  exports.formStateArray = function() {
    return _.toArray(exports.formState);
  };
  exports.isFormStateChanged = function() {
    return exports.formStateArray().some(function(state) {
      return state.isStateChanged();
    });
  };
  exports.triggerFormStateChange = function() {
    formStateEventHandlers.forEach(function(handler) {
      return handler();
    });
  };
  exports.bindFormStateChangeHandler = function(handler) {
    formStateEventHandlers.push(function() {
      handler();
    });
  };
  exports.resetFormStateChangeHandlers = function() {
    formStateEventHandlers = [];
  };
  exports.initializeState = function(formData, contextData) {
    var guestList = contextData.guestList,
        isPlumeEnabled = contextData.isPlumeEnabled,
        securityModes = contextData.securityModes;
    var isGuestEnabled = guestList.some(function(settings) {
      return settings.isEnabled;
    });
    exports.formState.plumeEnabledState = useSimpleState_1.useSimpleState(isPlumeEnabled, exports.triggerFormStateChange);
    exports.formState.guestEnabledState = useSimpleState_1.useSimpleState(isGuestEnabled, exports.triggerFormStateChange);
    exports.formState.formInputState = useSimpleState_1.useSimpleState(formData, exports.triggerFormStateChange);
    exports.formState.securityModeState = useSimpleState_1.useSimpleState(securityModes);
  };
  exports.cleanupState = function() {
    exports.resetFormStateChangeHandlers();
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/localization/index", ["app/lib/localization/LocalizationHelper"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  function __export(m) {
    for (var p in m)
      if (!exports.hasOwnProperty(p))
        exports[p] = m[p];
  }
  exports.__esModule = true;
  __export(require("app/lib/localization/LocalizationHelper"));
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/settings/BasicNetworkUpdateSettings", ["lib/architecture/wifi/helpers/backupStateToBoolean", "lib/architecture/wifi/helpers/cleanUndefined"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var backupStateToBoolean_1 = require("lib/architecture/wifi/helpers/backupStateToBoolean");
  var cleanUndefined_1 = require("lib/architecture/wifi/helpers/cleanUndefined");
  exports.basicUpdateToNetworkPrototype = function(update) {
    var uid = update.uid,
        ssid = update.ssid,
        password = update.password,
        isEnabled = update.isEnabled,
        setBackup = update.setBackup,
        securityMode = update.securityMode;
    return cleanUndefined_1.cleanUndefined({
      uid: uid,
      ssid: ssid,
      password: password,
      enableAP: isEnabled,
      enableSSID: isEnabled,
      backupState: setBackup ? backupStateToBoolean_1.booleanToBackupState(isEnabled) : undefined,
      securityMode: securityMode
    });
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/common/form/handleSaveSuccess", ["app/lib/wifi/common/form/showSuccessModal", "app/lib/wifi/common/controller/reloadPage"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var showSuccessModal_1 = require("app/lib/wifi/common/form/showSuccessModal");
  var reloadPage_1 = require("app/lib/wifi/common/controller/reloadPage");
  exports.handleSaveSuccess = function() {
    return reloadPage_1.reloadPage().then(function() {
      showSuccessModal_1.showSuccessModal();
    });
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/managewifi/bindAdvancedSettingsButton", ["lib/wrapper/jquery", "app/lib/popup/confirmNavigation", "app/lib/popup/goToPage", "app/lib/wifi/desktop/managewifi/formState", "app/lib/wifi/desktop/managewifi/pageBaseDef"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var $ = require("lib/wrapper/jquery");
  var confirmNavigation_1 = require("app/lib/popup/confirmNavigation");
  var goToPage_1 = require("app/lib/popup/goToPage");
  var formState_1 = require("app/lib/wifi/desktop/managewifi/formState");
  var pageBaseDef_1 = require("app/lib/wifi/desktop/managewifi/pageBaseDef");
  var AdvancedSettingsButtonSelector = "#advanced-settings";
  var advancedSettingsButton;
  exports.bindAdvancedSettingsButton = function() {
    advancedSettingsButton = $(AdvancedSettingsButtonSelector);
    var navigateUrl = advancedSettingsButton.data("redirect");
    if (navigateUrl) {
      advancedSettingsButton.on("click", function() {
        confirmNavigation_1.confirmNavigation(function() {
          return goToPage_1.goToPage(navigateUrl, pageBaseDef_1.pageBaseDef.path);
        }, function() {
          return formState_1.isFormStateChanged();
        });
      });
    }
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/form/ChannelBandwidthOptions", ["app/lib/wifi/form/ChannelBandwidthValues", "lib/architecture/wifi/helpers/frequency", "lib/architecture/supportedFeaturesProvider", "lib/architecture/wifi/frequencies", "lib/architecture/features"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var ChannelBandwidthValues_1 = require("app/lib/wifi/form/ChannelBandwidthValues");
  var frequency_1 = require("lib/architecture/wifi/helpers/frequency");
  var supportedFeaturesProvider_1 = require("lib/architecture/supportedFeaturesProvider");
  var Frequencies = require("lib/architecture/wifi/frequencies");
  var Features = require("lib/architecture/features");
  var channelBandwidthOptions24Ghz = [{
    value: ChannelBandwidthValues_1.ChannelBandwidthValues.Auto,
    label: "advanced.autoBandwidth24GHz"
  }, {
    value: ChannelBandwidthValues_1.ChannelBandwidthValues.MHz20,
    label: "20"
  }, {
    value: ChannelBandwidthValues_1.ChannelBandwidthValues.MHz40,
    label: "40"
  }];
  var channelBandwidthOptions50Ghz = [{
    value: ChannelBandwidthValues_1.ChannelBandwidthValues.Auto,
    label: "advanced.autoBandwidth50GHz"
  }, {
    value: ChannelBandwidthValues_1.ChannelBandwidthValues.MHz20,
    label: "20"
  }, {
    value: ChannelBandwidthValues_1.ChannelBandwidthValues.MHz40,
    label: "40"
  }, {
    value: ChannelBandwidthValues_1.ChannelBandwidthValues.MHz80,
    label: "80"
  }, {
    value: ChannelBandwidthValues_1.ChannelBandwidthValues.MHz160,
    label: "160"
  }];
  var channelBandwidthOptions60GhzWith320MHz = [{
    value: ChannelBandwidthValues_1.ChannelBandwidthValues.Auto,
    label: "advanced.autoBandwidth60GHzWith320MHz"
  }, {
    value: ChannelBandwidthValues_1.ChannelBandwidthValues.MHz20,
    label: "20"
  }, {
    value: ChannelBandwidthValues_1.ChannelBandwidthValues.MHz40,
    label: "40"
  }, {
    value: ChannelBandwidthValues_1.ChannelBandwidthValues.MHz80,
    label: "80"
  }, {
    value: ChannelBandwidthValues_1.ChannelBandwidthValues.MHz160,
    label: "160"
  }, {
    value: ChannelBandwidthValues_1.ChannelBandwidthValues.MHz320_1,
    label: "320-1"
  }, {
    value: ChannelBandwidthValues_1.ChannelBandwidthValues.MHz320_2,
    label: "320-2"
  }];
  exports.getOptionsForFrequency = function(frequency) {
    var supportedFeatures = supportedFeaturesProvider_1["default"].instance();
    switch (frequency) {
      case Frequencies.Frequency24GHz:
        return channelBandwidthOptions24Ghz;
      case Frequencies.Frequency5GHz:
        return channelBandwidthOptions50Ghz;
      case Frequencies.Frequency6GHz:
        return supportedFeaturesProvider_1["default"].testFeatures(Features.WiFi7) ? channelBandwidthOptions60GhzWith320MHz : channelBandwidthOptions50Ghz;
    }
    return [];
  };
  exports.getOptionsForNetworkId = function(networkId) {
    return exports.getOptionsForFrequency(frequency_1.getFrequencyFromNetworkId(networkId));
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/advancedsettings/bindSaveButton", ["app/lib/wifi/desktop/advancedsettings/formState", "lib/wrapper/jquery", "app/lib/wifi/settings/AdvancedNetworkUpdateSettings", "app/lib/wifi/common/form/extractStateArrays", "app/lib/wifi/form-new/groupNetworkUpdates", "lib/architecture/wifi/helpers/networkIds", "js/bundled/q", "app/lib/wifi/common/form/formActivityOverlay", "app/lib/wifi/form-new/propagateSettings", "lib/architecture/wifi/networkRepository", "app/lib/wifi/common/form/handleSaveFailure", "app/lib/wifi/common/form/handleSaveSuccess", "app/lib/wifi/common/form/clearFieldValidationMessages", "app/lib/wifi/settings/uniqueSsidValidator", "lib/architecture/supportedFeaturesProvider", "app/lib/wifi/form-new/throwRejected", "npm:underscore@1.8.3", "lib/architecture/wifi/saveIsCommonPrimarySsid"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __assign = (this && this.__assign) || Object.assign || function(t) {
    for (var s,
        i = 1,
        n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s)
        if (Object.prototype.hasOwnProperty.call(s, p))
          t[p] = s[p];
    }
    return t;
  };
  var __rest = (this && this.__rest) || function(s, e) {
    var t = {};
    for (var p in s)
      if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
      for (var i = 0,
          p = Object.getOwnPropertySymbols(s); i < p.length; i++)
        if (e.indexOf(p[i]) < 0)
          t[p[i]] = s[p[i]];
    return t;
  };
  exports.__esModule = true;
  var formState_1 = require("app/lib/wifi/desktop/advancedsettings/formState");
  var $ = require("lib/wrapper/jquery");
  var AdvancedNetworkUpdateSettings_1 = require("app/lib/wifi/settings/AdvancedNetworkUpdateSettings");
  var extractStateArrays_1 = require("app/lib/wifi/common/form/extractStateArrays");
  var groupNetworkUpdates_1 = require("app/lib/wifi/form-new/groupNetworkUpdates");
  var networkIds_1 = require("lib/architecture/wifi/helpers/networkIds");
  var Q = require("js/bundled/q");
  var formActivityOverlay_1 = require("app/lib/wifi/common/form/formActivityOverlay");
  var propagateSettings_1 = require("app/lib/wifi/form-new/propagateSettings");
  var networkRepository_1 = require("lib/architecture/wifi/networkRepository");
  var handleSaveFailure_1 = require("app/lib/wifi/common/form/handleSaveFailure");
  var handleSaveSuccess_1 = require("app/lib/wifi/common/form/handleSaveSuccess");
  var clearFieldValidationMessages_1 = require("app/lib/wifi/common/form/clearFieldValidationMessages");
  var uniqueSsidValidator_1 = require("app/lib/wifi/settings/uniqueSsidValidator");
  var supportedFeaturesProvider_1 = require("lib/architecture/supportedFeaturesProvider");
  var throwRejected_1 = require("app/lib/wifi/form-new/throwRejected");
  var underscore_1 = require("npm:underscore@1.8.3");
  var saveIsCommonPrimarySsid_1 = require("lib/architecture/wifi/saveIsCommonPrimarySsid");
  var SaveButtonSelector = "#form-save";
  const channels =["Auto",5,21,37,53,69,85,101,117,133,149,165,181,197,213];
  const channels_for_320_1 =["Auto",5,21,37,53,69,85,101,117,133,149,165,181];
  const channels_for_320_2 =["Auto",37,53,69,85,101,117,133,149,165,181,197,213];

  exports.bindSaveButton = function() {
    var supportedFeatures = supportedFeaturesProvider_1["default"].instance();
    $(SaveButtonSelector).on("click", function(e) {
      e.preventDefault();
      handleSaveClicked();
    });
    var handleFormChanged = function() {
      if(supportedFeaturesProvider_1.default.supportedFeatures.WiFi7){
        channelSelect = document.getElementById("selectedChannel-11");
        bandwidthSelect = document.getElementById("channelBandwidth-11");
        selectedBandwidth = bandwidthSelect.value;
        currentChannelValue = channelSelect.value;
        channelSelect.innerHTML = "";
        const option = document.createElement("option");
        option.value = "AUTO";
        option.textContent = "Auto";
        channelSelect.appendChild(option);
        if(selectedBandwidth=="320MHZ_1"){
          const channel = channels_for_320_1.slice(1);
          channel.forEach(channel => {
            const option = document.createElement("option");
            option.value = channel;
            option.textContent = channel;
            channelSelect.appendChild(option);
          });
        }else if(selectedBandwidth=="320MHZ_2"){
          const channel = channels_for_320_2.slice(1)
          channel.forEach(channel => {
            const option = document.createElement("option");
            option.value = channel;
            option.textContent = channel;
            channelSelect.appendChild(option);
          });
        }else{
          const channel = channels.slice(1);
          channel.forEach(channel => {
            const option = document.createElement("option");
            option.value = channel;
            option.textContent = channel;
            channelSelect.appendChild(option);
          });
        }

        // Reapply the previously selected channel value, if it exists
        const reselectOption = Array.from(channelSelect.options).find(
            (option) => option.value == currentChannelValue
        );
        if (reselectOption) {
            reselectOption.selected = true;
        }
        selectedChannel = parseInt(channelSelect.value);
        isIn320MHZ1 = channels_for_320_1.includes(selectedChannel);
        isIn320MHZ2 = channels_for_320_2.includes(selectedChannel);
        const option320MHZ1 = bandwidthSelect.querySelector('option[value="320MHZ_1"]');
        const option320MHZ2 = bandwidthSelect.querySelector('option[value="320MHZ_2"]');

        if (isIn320MHZ1 && !isIn320MHZ2) {
          if (option320MHZ2)
            option320MHZ2.remove(); 
          if (!option320MHZ1){
            const option1 = document.createElement("option");
            option1.value = "320MHZ_1";
            option1.textContent = "320-1";
            bandwidthSelect.appendChild(option1);
          }
        } else if (isIn320MHZ2 && !isIn320MHZ1) {
          if (option320MHZ1)
            option320MHZ1.remove();
          if (!option320MHZ2){
            const option2 = document.createElement("option");
            option2.value = "320MHZ_2";
            option2.textContent = "320-2";
            bandwidthSelect.appendChild(option2);
          }
        } else {
            if (!option320MHZ1 && option320MHZ2) {
                option320MHZ2.remove();
                const option1 = document.createElement("option");
                option1.value = "320MHZ_1";
                option1.textContent = "320-1";
                bandwidthSelect.appendChild(option1);
                const option2 = document.createElement("option");
                option2.value = "320MHZ_2";
                option2.textContent = "320-2";
                bandwidthSelect.appendChild(option2);
            }else if (!option320MHZ1 && !option320MHZ2){
                const option1 = document.createElement("option");
                option1.value = "320MHZ_1";
                option1.textContent = "320-1";
                bandwidthSelect.appendChild(option1);
            }
            if (!option320MHZ2) {
                const option2 = document.createElement("option");
                option2.value = "320MHZ_2";
                option2.textContent = "320-2";
                bandwidthSelect.appendChild(option2);
            }
        }
      }
      $(SaveButtonSelector).prop("disabled", !formState_1.isFormStateChanged());
    };
    handleFormChanged();
    formState_1.bindFormStateChangeHandler(handleFormChanged);
  };
  var handleSaveClicked = function() {
    return Q(undefined).then(clearFieldValidationMessages_1.clearFieldValidationMessages).then(formActivityOverlay_1.showActivityOverlay).then(getFormState).tap(function(data) {
      return exports.logData("form state", data);
    }).then(processFormUpdates).tap(function(data) {
      return exports.logData("form updates", data);
    }).tap(validateFormUpdates).then(saveFormUpdates).tap(function(data) {
      return exports.logData("form success", data);
    }).then(handleSaveSuccess_1.handleSaveSuccess)["catch"](handleSaveFailure_1.handleSaveFailure)["finally"](formActivityOverlay_1.hideActivityOverlay).done();
  };
  exports.logData = function(message, data) {};
  var getFormState = function() {
    var formInpupData = formState_1.formState.formInputState.getState();
    return __assign({isCommonSsid: isCommonSsidEnabled(formInpupData)}, exports.getWirelessNetworkSettings(formInpupData));
  };
  var CommonSsidFieldName = "keep-common-ssid";
  var isCommonSsidEnabled = function(formInputData) {
    return Boolean(formInputData[CommonSsidFieldName]);
  };
  var processFormUpdates = function(_a) {
    var isCommonSsid = _a.isCommonSsid,
        primaryList = _a.primaryList,
        guestList = _a.guestList;
    return {
      networkUpdates: getPrimaryUpdates(primaryList).concat(getGuestUpdates(guestList)),
      isCommonSsid: isCommonSsid
    };
  };
  exports.getWirelessNetworkSettings = function(formInputData) {
    return groupNetworkUpdates_1.groupNetworkUpdates(extractStateArrays_1.extractStateArrays(formInputData).map(mapWirelessSetings));
  };
  var mapWirelessSetings = function(state) {
    var isEnabled = state.isEnabled,
        remainingProps = __rest(state, ["isEnabled"]);
    return __assign({}, remainingProps, {isEnabled: !underscore_1.isEmpty(isEnabled)});
  };
  var getPrimaryUpdates = function(list) {
    return list.map(AdvancedNetworkUpdateSettings_1.advancedUpdateToNetworkPrototype);
  };
  var getGuestUpdates = function(list) {
    var mainGuest = list[0];
    if (list.length > 1) {
      window.console.warn("Unexpected multiple guest network settings");
    }
    return propagateGuest(mainGuest).map(AdvancedNetworkUpdateSettings_1.advancedUpdateToNetworkPrototype);
  };
  var propagateGuest = function(update) {
    return propagateSettings_1.propagateBasicNetworkSettings(update, networkIds_1.getGuestNetworkIds());
  };
  var validateFormUpdates = function(updates) {
    var networkUpdates = updates.networkUpdates;
    return Q.allSettled(networkUpdates.map(uniqueSsidValidator_1.uniqueSsidValidator(networkUpdates)).concat(networkUpdates.map(networkRepository_1.validateNetworkData))).then(throwRejected_1.throwRejected);
  };
  var saveFormUpdates = function(updates) {
    var networkUpdates = updates.networkUpdates,
        isCommonSsid = updates.isCommonSsid;
    return Q.allSettled(networkUpdates.map(networkRepository_1.saveNetworkData).concat([saveIsCommonPrimarySsid_1.saveIsCommonPrimarySsid(isCommonSsid)])).then(throwRejected_1.throwRejected);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/advancedsettings/bindAuthenticationInputs", ["app/lib/wifi/common/form/bindFormInputs", "app/lib/wifi/desktop/advancedsettings/bindCommonSsidCheckbox", "app/lib/wifi/desktop/advancedsettings/bindSecurityModeSelect", "app/lib/wifi/common/form/pushValueToInput", "app/lib/wifi/common/form/getArrayInputDetails", "app/lib/wifi/settings/enforcedClone/getMainToCloneMapping", "app/lib/wifi/form-new/getInputProperty", "lib/architecture/wifi/helpers/SecurityMode/findCompatibleSecurityMode"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var bindFormInputs_1 = require("app/lib/wifi/common/form/bindFormInputs");
  var bindCommonSsidCheckbox_1 = require("app/lib/wifi/desktop/advancedsettings/bindCommonSsidCheckbox");
  var bindSecurityModeSelect_1 = require("app/lib/wifi/desktop/advancedsettings/bindSecurityModeSelect");
  var pushValueToInput_1 = require("app/lib/wifi/common/form/pushValueToInput");
  var getArrayInputDetails_1 = require("app/lib/wifi/common/form/getArrayInputDetails");
  var getMainToCloneMapping_1 = require("app/lib/wifi/settings/enforcedClone/getMainToCloneMapping");
  var getInputProperty_1 = require("app/lib/wifi/form-new/getInputProperty");
  var findCompatibleSecurityMode_1 = require("lib/architecture/wifi/helpers/SecurityMode/findCompatibleSecurityMode");
  var AuthenticationContainerSelector = "[data-tab='primary'] [data-section='authentication']";
  var pushToCommonSsidSelector = function(property) {
    return "[data-property='" + property + "']";
  };
  var pushToCloneSelector = function(fieldName, uid) {
    return "#" + fieldName + "-" + uid;
  };
  var SecurityModeProperty = "securityMode";
  var toggledFromSwitch = true;
  exports.bindAuthenticationInputs = function(formInputState) {
    document.querySelectorAll('.onOffToggle').forEach(function(toggle) {
    if (!toggle.classList.contains('listener-added')) {
      toggle.classList.add('listener-added');
      toggle.addEventListener('click', function () {
            toggledFromSwitch = false;
      });
    }
  });
    var $inputs = exports.getAuthenticationInputs();
    var pushHandler = usePushHandler(formInputState);
    var inputHandler = useCommonInputHandler($inputs);
    $inputs.on("push", pushHandler);
    $inputs.on("input", inputHandler);
  };
  exports.getAuthenticationInputs = function() {
    return bindFormInputs_1.getFormInputs(AuthenticationContainerSelector);
  };
  var usePushHandler = function(formInputState) {
    var stateHandler = bindFormInputs_1.useFormInputStateHandler(formInputState);
    return function(event, value) {
      var target = event.target;
      var isSecurityMode = isSecurityModeInput(target);
      if (isSecurityMode) {
        //pushEquivalentSecurityMode(target, value);
        if (toggledFromSwitch || target.id != "securityMode-1") {
          if (toggledFromSwitch) {
            pushEquivalentSecurityMode(target, value);
          } else {
            toggledFromSwitch = true;
            console.log("kipping pushEquivalentSecurityMode because change came from toggle switch");
          }
        }

        bindSecurityModeSelect_1.handleSecurityModeChanged(event);
      } else {
        pushValueToInput_1.pushValueToInput(target, value);
      }
      stateHandler(event);
    };
  };
  var useCommonInputHandler = function($inputs) {
    var pushToCommon = exports.usePushToCommonSsid($inputs);
    var pushToClone = usePushToClone();
    return function(_a) {
      var target = _a.target;
      if (bindCommonSsidCheckbox_1.isCommonSsidEnabled()) {
        pushToCommon(target);
      } else {
        pushToClone(target);
      }
    };
  };
  exports.usePushToCommonSsid = function($inputs) {
    return function(from) {
      var _a = getCommonInputDetails(from),
          property = _a.property,
          value = _a.value;
      $inputs.filter(pushToCommonSsidSelector(property)).not(from).trigger("push", value);
    };
  };
  var usePushToClone = function() {
    var enforcedMap = getMainToCloneMapping_1.getMainToCloneMapping();
    return function(from) {
      var _a = getArrayInputDetails_1.getArrayInputDetails(from),
          uid = _a.uid,
          fieldName = _a.fieldName,
          value = _a.value;
      var cloneId = enforcedMap[uid];
      if (cloneId) {
        $(pushToCloneSelector(fieldName, cloneId)).trigger("push", value);
      }
    };
  };
  var getCommonInputDetails = function(target) {
    var value = bindFormInputs_1.getInputValue(target);
    var property = getInputProperty_1.getInputProperty(target);
    return {
      property: property,
      value: value
    };
  };
  var isSecurityModeInput = function(selector) {
    return isSecurityModeProperty(getInputProperty_1.getInputProperty(selector));
  };
  var isSecurityModeProperty = function(property) {
    return property === SecurityModeProperty;
  };
  var pushEquivalentSecurityMode = function(target, mode) {
    var options = bindFormInputs_1.getSelectOptionValues(target);
    var pushMode = findCompatibleSecurityMode_1.findCompatibleSecurityMode(mode, options);
    if (pushMode) {
      pushValueToInput_1.pushValueToInput(target, pushMode);
    } else {
      window.console.error("Unable to push security mode:", {
        mode: mode,
        pushMode: pushMode,
        options: options
      });
    }
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/advancedsettings/mergePrimarySsid", ["app/lib/wifi/common/form/WithUid", "app/lib/wifi/desktop/advancedsettings/bindSaveButton", "app/lib/wifi/common/form/EmptyUid", "app/lib/wifi/desktop/advancedsettings/formState"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var WithUid_1 = require("app/lib/wifi/common/form/WithUid");
  var bindSaveButton_1 = require("app/lib/wifi/desktop/advancedsettings/bindSaveButton");
  var EmptyUid_1 = require("app/lib/wifi/common/form/EmptyUid");
  var formState_1 = require("app/lib/wifi/desktop/advancedsettings/formState");
  exports.mergePrimarySsid = function(managedNetworkIds) {
    return function() {
      var main = getMainForPrimary(managedNetworkIds);
      var clones = managedNetworkIds.filter(excludeUid(main));
      return {
        main: main,
        clones: clones
      };
    };
  };
  var excludeUid = function(haystack) {
    return function(needle) {
      return needle !== haystack;
    };
  };
  var getMainForPrimary = function(managedNetworkIds) {
    var primaryList = getPrimarySettings().filter(WithUid_1.includeByUid(managedNetworkIds)).filter(includeEnabledSettings).sort();
    return primaryList[0] ? primaryList[0].uid : EmptyUid_1.EmptyUid;
  };
  var getPrimarySettings = function() {
    return getFormSettings().primaryList;
  };
  var getFormSettings = function() {
    return bindSaveButton_1.getWirelessNetworkSettings(formState_1.formState.formInputState.getState());
  };
  var includeEnabledSettings = function(settings) {
    return settings.isEnabled;
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/advancedsettings/addEnforcedCloneOverlays", ["app/lib/wifi/settings/enforcedClone/getUnmanageablePrimarySsids", "app/lib/wifi/desktop/advancedsettings/bindCommonSsidCheckbox"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var getUnmanageablePrimarySsids_1 = require("app/lib/wifi/settings/enforcedClone/getUnmanageablePrimarySsids");
  var bindCommonSsidCheckbox_1 = require("app/lib/wifi/desktop/advancedsettings/bindCommonSsidCheckbox");
  exports.addEnforcedCloneOverlays = function() {
    getUnmanageablePrimarySsids_1.getUnmanageablePrimarySsids().forEach(bindCommonSsidCheckbox_1.addAuthenticationOverlay);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/networking/dhcp", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/uiHelper", "lib/architecture/convert", "lib/modemUI/dhcpHelper", "lib/modemUI/utilities", "lib/architecture/modemUI/models/dhcp", "lib/architecture/modemUI/models/device", "lib/architecture/modemUI/models/deviceCustom", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/networking/dhcp", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var uiHelper = require("lib/modemUI/uiHelper");
  var convert = require("lib/architecture/convert");
  var dhcpHelper = require("lib/modemUI/dhcpHelper");
  var utilities = require("lib/modemUI/utilities");
  var dhcpModel = require("lib/architecture/modemUI/models/dhcp");
  var deviceModel = require("lib/architecture/modemUI/models/device");
  var deviceCustomModel = require("lib/architecture/modemUI/models/deviceCustom");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/networking/dhcp");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var context = {
    path: "advancedtools/dhcp",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/advancedtools/networking/dhcp"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "advancedtools"
    },
    loadContextData: function(contextData) {
      var L10n = localization.getTranslationsForLanguage();
      var groupDeferredResults = new $.Deferred();
      var resultList = {
        devices: {},
        dhcp: {}
      };
      var promiseList = [];
      var p;
      p = convert.toJQueryPromise(dhcpModel.getSingle(dhcpModel.advancedPrototype)).done(function(data) {
        resultList.dhcp = data;
        var leaseTimeSecs = resultList.dhcp.leaseTime;
        var s = leaseTimeSecs;
        var leaseTimeObj = uiHelper.convertSecsToTimeObj(leaseTimeSecs);
        resultList.dhcp.leaseTime = leaseTimeObj;
      }).fail(function() {
        console.log("Unable to retrieve DHCP data.");
      });
      promiseList.push(p);
      p = (function() {
        var d = new $.Deferred();
        deviceCustomModel.forceDhcpLeaseUpdate().then(function() {
          deviceCustomModel.find().then(function(data) {
            var devices = data.devices;
            var finalDeviceList = [];
            for (var i = 0; i < devices.length; i++) {
              if (devices[i].ipType == deviceModel.IP_TYPE_DYNAMIC) {
                finalDeviceList.push(devices[i]);
              }
            }
            resultList.devices = finalDeviceList;
            d.resolve();
          }).fail(function() {
            errorConsole.error("Unable to retrieve devices.");
            saveDeferred.reject();
          });
        }).fail(function() {
          errorConsole.error("Could not force DHCP leases to refresh.");
        });
        return d.promise();
      })();
      promiseList.push(p);
      $.when.apply(this, promiseList).then(function() {
        groupDeferredResults.resolve($.extend({}, contextData, {
          devices: resultList.devices,
          dhcp: resultList.dhcp,
          title: L10n.networkSettings.dhcp.settings_title
        }));
      });
      return groupDeferredResults.promise();
    }
  };
  controller.registerAppContext(context);
  var guestIP,
      guestSubnetMask;
  var ROUTER_IP_INSIDE_RANGE_ERROR = 15;
  var ROUTER_IP_INSIDE_GUEST_NETWORK_ERROR = 16;
  var ROUTER_INVALID_LAST_OCTET_ERROR = 17;
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
    guestIP = data.contextData.dhcp.guestIP;
    guestSubnetMask = data.contextData.dhcp.guestSubnetMask;
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.saveDHCP = function(dhcp) {
    var saveDeferred = new $.Deferred();
    dhcpModel.validate(dhcp).then(function() {
      var modemIP = utilities.ipV4StringToInteger(dhcp.ip);
      var startIP = utilities.ipV4StringToInteger(dhcp.rangeStart);
      var endIP = utilities.ipV4StringToInteger(dhcp.rangeEnd);
      if (modemIP >= startIP && modemIP <= endIP) {
        saveDeferred.reject({code: ROUTER_IP_INSIDE_RANGE_ERROR});
      } else {
        modemIP = utilities.ipV4StringToInteger(dhcp.ip);
        if (dhcpHelper.doesAddressOverlapSubnetRange(modemIP, guestIP, guestSubnetMask)) {
          saveDeferred.reject({code: ROUTER_IP_INSIDE_GUEST_NETWORK_ERROR});
        } else {
          var subnetMaskLastOctet,
              modemIPLastOctet;
          var subject;
          subject = dhcp.ip;
          modemIPLastOctet = String(subject.substr(subject.lastIndexOf(".") + 1));
          subject = dhcp.subnetMask;
          subnetMaskLastOctet = String(subject.substr(subject.lastIndexOf(".") + 1));
          var isError = false;
          var badOctets = [];
          var start;
          switch (subnetMaskLastOctet) {
            case "0":
              start = 255;
              break;
            case "128":
              start = 127;
              break;
            case "192":
              start = 63;
              break;
            case "224":
              start = 31;
              break;
            case "240":
              start = 15;
              break;
            case "248":
              start = 7;
              break;
            case "252":
              start = 3;
              break;
          }
          var i = 1;
          var multiplier = start + 1;
          var value = start + i * multiplier;
          badOctets.push(start);
          while (start + i * multiplier <= 255) {
            value = start + i * multiplier;
            badOctets.push(value);
            i++;
          }
          if ($.inArray(parseInt(modemIPLastOctet), badOctets) > -1) {
            saveDeferred.reject({code: ROUTER_INVALID_LAST_OCTET_ERROR});
          } else {
            dhcp.dnsServers = dhcp.ip;
            dhcp.guestDnsServers = dhcp.ip;
            dhcp.ipRouters = dhcp.ip;
            dhcpModel.update(dhcp).then(function() {
              saveDeferred.resolve();
            }).fail(function(err) {
              saveDeferred.reject($.extend({}, err, {code: utilities.errors.SAVE_ERROR}));
            });
          }
        }
      }
    }).fail(function(err) {
      saveDeferred.reject($.extend({}, err, {code: utilities.errors.VALIDATION_ERROR}));
    });
    return saveDeferred.promise();
  };
  context.removeLeaseDevices = function() {
    var d = new $.Deferred();
    dhcpModel.flushLeases().then(function() {
      d.resolve();
    }).fail(function(err) {
      d.reject();
    });
    return d.promise();
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/networking/ddns", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/oneOfHelper", "lib/modemUI/utilities", "lib/modemUI/modalHelper", "lib/modemUI/modalFormHelper", "lib/modemUI/uiHelper", "lib/modemUI/localization", "js/bundled/q", "app/lib/popup/PopupHelper", "lib/architecture/modemUI/models/dyndns", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var oneOfHelper = require("lib/modemUI/oneOfHelper");
  var utilities = require("lib/modemUI/utilities");
  var modalHelper = require("lib/modemUI/modalHelper");
  var modalFormHelper = require("lib/modemUI/modalFormHelper");
  var uiHelper = require("lib/modemUI/uiHelper");
  var formHelper = uiHelper.form;
  var localization = require("lib/modemUI/localization");
  var Q = require("js/bundled/q");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var dyndnsModel = require("lib/architecture/modemUI/models/dyndns");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/advancedtools/networking/ddns",
    parent: "#content"
  };
  var STATUSES = {
    SYNCHRONIZED: "SYNCHRONIZED",
    SYNCHRONIZING: "SYNCHRONIZING",
    DISABLED: "DISABLED",
    ERROR: "ERROR"
  };
  var appContext = null;
  var statusListenerData = null;
  var ddns = null;
  controller.registerView(view);
  view.getOnOffToggle = function() {
    return $("#DDNS-Settings .onOffToggle");
  };
  view.getOverlay = function() {
    return $("#DDNS-Settings .overlay");
  };
  view.getDdnsStatus = function() {
    return $("#DDNS-Settings");
  };
  view.getCancelButton = function() {
    return $("#cancel");
  };
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCancelButtonClick = function(event) {
    event.preventDefault();
    view.popupHelper.close();
  };
  view.getSaveButton = function() {
    return $("#save");
  };
  view.getDdnsForm = function() {
    return $("form[name='ddns-settings']");
  };
  view.getProviderSelect = function() {
    return $("select#provider");
  };
  view.handleSaveButtonClick = function(event) {
    event.preventDefault();
    var $form = view.getDdnsForm();
    var formArray = $form.serializeArray();
    var data = {};
    for (var i = 0; i < formArray.length; i += 1) {
      if (formArray[i].name == "provider") {
        data[formArray[i].name] = "Device/Services/DynamicDNS/Services/Service[Name='" + formArray[i].value + "']";
      } else {
        data[formArray[i].name] = formArray[i].value;
      }
    }
    data["dynDnsEnabled"] = view.getOnOffToggle().attr("state") == "on" ? true : false;
    formHelper.clearAllFieldFormMessages();
    var L10n = localization.getTranslationsForLanguage();
    getAppContext().saveDdns(data).done(function(saveData) {
      ddns = saveData;
      modalHelper.modalSuccessError([L10n.validation.save_success], modalHelper.TYPES.SUCCESS);
      view.updateSaveState();
    }).fail(function(err) {
      if (err.code == utilities.errors.VALIDATION_ERROR) {
        var validationMap = formHelper.generateValidationFieldMap(err.validationErrors, {
          provider: "provider",
          username: "username",
          password: "password",
          hostname: "hostname"
        }, {});
        formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
      } else {
        modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
      }
    });
  };
  view.handleOnOffToggleClick = function() {
    var $thisToggle = $(this);
    var currentState = $thisToggle.attr("state");
    updateToggle(currentState == "on" ? false : true);
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    appContext = data.appContext;
    ddns = data.contextData.ddns;
    view.popupHelper = new PopupHelper(view, data);
    view.getOnOffToggle().click(view.handleOnOffToggleClick);
    view.getCancelButton().click(view.handleCancelButtonClick);
    view.getSaveButton().click(view.handleSaveButtonClick);
    view.getCloseButton().unbind("click").click(view.handleCancelButtonClick);
    updateToggle(ddns.dynDnsEnabled);
    var processedProviderValues = oneOfHelper.getSupportedValuesWithUIStrings(oneOfHelper.MODEL_NAMES.DYNDNS, oneOfHelper.CAPABILITY_NAMES.PROVIDER);
    oneOfHelper.populateSelectFromOptionsObject(processedProviderValues, "select#provider");
    view.getProviderSelect().find('option[value="' + ddns.provider + '"]').attr("selected", "selected");
    monitorStatus(function(dynDnsStatus) {
      updateStatusAndErrorMessages(dynDnsStatus);
    });
    updateStatusAndErrorMessages(ddns);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
    cleanupStatusListener();
  };
  function getAppContext() {
    return appContext;
  }
  function updateToggle(enabled) {
    if (enabled) {
      view.getOverlay().removeClass("disabled");
    } else {
      view.getOverlay().addClass("disabled");
    }
    view.getOnOffToggle().attr("state", enabled ? "on" : "off");
  }
  function monitorStatus(callback) {
    var d = new $.Deferred();
    cleanupStatusListener().fin(function() {
      dyndnsModel.monitorStatus(callback).then(function(data) {
        statusListenerData = data[0];
        d.resolve(data[1]);
      }).fail(function(err) {
        errorConsole.error(err);
        d.reject(err);
      });
    });
    return d.promise();
  }
  function updateStatusAndErrorMessages(data) {
    function parseDynDNSData(data) {
      var returnObj = {
        status: null,
        errorMessage: null
      };
      switch (data.status) {
        case "ENABLED":
          returnObj.status = STATUSES.SYNCHRONIZED;
          break;
        case "DISABLED":
          returnObj.status = STATUSES.DISABLED;
          break;
        case "ERROR":
          returnObj.status = STATUSES.ERROR;
          if (data.statusMessage != dyndnsModel.STATUS_NO_ERROR) {
            returnObj.errorMessage = data.statusMessage;
          }
          break;
        default:
          returnObj.status = STATUSES.SYNCHRONIZING;
          break;
      }
      if (!data.dynDnsEnabled) {
        returnObj.status = STATUSES.DISABLED;
      }
      return returnObj;
    }
    var dynDNSData = parseDynDNSData(data);
    var curStatus = dynDNSData.status;
    view.getDdnsStatus().removeClass().addClass(curStatus.toLowerCase());
  }
  function cleanupStatusListener() {
    if (statusListenerData) {
      return dyndnsModel.stopMonitoringStatus(statusListenerData);
    }
    return Q();
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/networking/dmz", ["lib/wrapper/jquery", "js/bundled/q", "npm:underscore@1.8.3", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/utilities", "lib/architecture/features", "lib/architecture/supportedFeaturesProvider", "lib/architecture/modemUI/models/fibeInternetService", "lib/architecture/modemUI/models/dmz", "lib/architecture/modemUI/models/dhcp", "lib/architecture/modemUI/models/device", "lib/architecture/modemUI/models/deviceCustom", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/networking/dmz", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var _ = require("npm:underscore@1.8.3");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var utilities = require("lib/modemUI/utilities");
  var Features = require("lib/architecture/features");
  var supportedFeaturesProvider = require("lib/architecture/supportedFeaturesProvider").default;
  var fibeInternetServiceModel = require("lib/architecture/modemUI/models/fibeInternetService");
  var dmzModel = require("lib/architecture/modemUI/models/dmz");
  var dhcpModel = require("lib/architecture/modemUI/models/dhcp");
  var deviceModel = require("lib/architecture/modemUI/models/device");
  var deviceCustomModel = require("lib/architecture/modemUI/models/deviceCustom");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/networking/dmz");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var context = {
    path: "advancedtools/dmz",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/advancedtools/networking/dmz"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "advancedtools"
    },
    loadContextData: function(contextData) {
      var groupDeferredResults = new $.Deferred();
      var resultList = {
        dmz: {},
        dhcp: {},
        devices: {},
        guestDevices: [],
        wanIpAddress: null
      };
      var L10n = localization.getTranslationsForLanguage();
      var promiseList = [];
      var p;
      var supportsAdvancedDMZ = supportedFeaturesProvider.testFeatures(Features.AdvancedDMZ);
      var isAdvancedDMZEnabled = false;
      function isNotEmpty(selectedDevice) {
        return selectedDevice;
      }
      p = dmzModel.getSingle(dmzModel.advancedPrototype).then(function(data) {
        var dmz = data;
        resultList.dmz = dmz;
        if (supportsAdvancedDMZ) {
          isAdvancedDMZEnabled = dmz.advancedDMZEnabled;
          if (!dmz.advancedDMZEnabled && !dmz.enabled && !isNotEmpty(dmz.selectedDevice) && isNotEmpty(dmz.advancedDMZDevice)) {
            isAdvancedDMZEnabled = true;
          }
        }
      }).fail(function() {
        console.log("Unable to retrieve dmz data.");
      });
      promiseList.push(p);
      p = dhcpModel.getSingle(dhcpModel.advancedPrototype).then(function(data) {
        resultList.dhcp = data;
      }).fail(function(err) {
        console.log("Unable to retrieve DHCP data: %o", err);
      });
      promiseList.push(p);
      p = deviceCustomModel.getCachedDeviceListing().then(function(data) {
        resultList.devices = _.filter(data.devices, function(device) {
          return device.isFibeTVReceiver == false && device.interfaceType != deviceModel.HOST_INTERFACETYPE_USB;
        });
      }).fail(function(err) {
        console.log("Unable to retrieve devices: %o", err);
      });
      promiseList.push(p);
      p = fibeInternetServiceModel.getSingle(fibeInternetServiceModel.ipPrototype).then(function(data) {
        resultList.wanIpAddress = data.ip;
      }).fail(function(err) {
        console.log("Unable to retrieve ip address: %o", err);
      });
      promiseList.push(p);
      Q.all(promiseList).then(function() {
        groupDeferredResults.resolve($.extend({}, contextData, {
          dmz: resultList.dmz,
          dhcp: resultList.dhcp,
          devices: resultList.devices,
          supportsAdvancedDMZ: supportsAdvancedDMZ,
          wanIpAddress: resultList.wanIpAddress,
          isAdvancedDMZEnabled: isAdvancedDMZEnabled,
          title: L10n.networkSettings.dmz.title
        }));
      });
      return groupDeferredResults.promise();
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.saveDMZ = function(dmz) {
    var saveDeferred = utilities.genDeferred();
    if (dmz.supportsAdvancedDMZ) {
      if (dmz.advancedDMZEnabled) {
        dmz.enabled = false;
        dmz.selectedDevice = "";
      }
    }
    dmzModel.update(dmz).then(function() {
      saveDeferred.resolve();
    }).fail(function(err) {
      errorConsole.error(err);
      saveDeferred.reject($.extend({}, err, {code: utilities.errors.VALIDATION_ERROR}));
    });
    return saveDeferred.promise();
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/wan/helper", ["lib/architecture/services/consoles", "lib/architecture/modemUI/models/wan", "lib/architecture/wan/WanMode"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var consoles_1 = require("lib/architecture/services/consoles");
  var repo = require("lib/architecture/modemUI/models/wan");
  var WanMode_1 = require("lib/architecture/wan/WanMode");
  exports.fetchCurrentWanMode = function() {
    return repo.getSingle({wanModeDetail: null}).then(function(_a) {
      var wanModeDetail = _a.wanModeDetail;
      return WanMode_1.sanitizeWanMode(wanModeDetail);
    })["catch"](function(err) {
      consoles_1.errorConsole.log("Invalid wan mode");
      throw err;
    });
  };
  ;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/wifi/statistics/parseWirelessStatistics", ["npm:sprintf-js@1.0.3", "lib/architecture/wifi/helpers/interfaceType", "lib/architecture/localization/helper", "lib/architecture/wifi/helpers/getFriendlyNameForRadio", "lib/architecture/wifi/helpers/radioIds", "lib/architecture/wifi/helpers/frequency", "app/lib/wifi/form/localizeSecurityMode"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var sprintf_js_1 = require("npm:sprintf-js@1.0.3");
  var interfaceType_1 = require("lib/architecture/wifi/helpers/interfaceType");
  var helper_1 = require("lib/architecture/localization/helper");
  var getFriendlyNameForRadio_1 = require("lib/architecture/wifi/helpers/getFriendlyNameForRadio");
  var radioIds_1 = require("lib/architecture/wifi/helpers/radioIds");
  var frequency_1 = require("lib/architecture/wifi/helpers/frequency");
  var localizeSecurityMode_1 = require("app/lib/wifi/form/localizeSecurityMode");
  var getNetworkName = function(networkId) {
    return getFriendlyNameForRadio_1.getFriendlyNameForRadio(radioIds_1.getRadioIdFromNetworkId(networkId));
  };
  var getFrequencyName = function(networkId) {
    return frequency_1.getFriendlyFrequencyName(frequency_1.getRealFrequencyFromNetworkId(networkId));
  };
  var parseNetworkChannel = function(networkChannel, isAuto) {
    if (networkChannel === void 0) {
      networkChannel = "";
    }
    return isAuto ? sprintf_js_1.sprintf("%s (%d)", helper_1.translate('advanced.auto'), networkChannel) : networkChannel;
  };
  var parseNetworkChannelBandwidth = function(channelBandwidth) {
    if (channelBandwidth === void 0) {
      channelBandwidth = "";
    }
    if (channelBandwidth.toLowerCase() == "auto") {
      return helper_1.translate('advanced.auto');
    } else {
      return channelBandwidth.replace(/MHz/i, "MHz");
    }
  };
  var parseInterfaceType = function(interFaceType) {
    if (interFaceType === void 0) {
      interFaceType = "";
    }
    return "802.11 " + interfaceType_1.getOperatingStandardsList(interFaceType).join("/");
  };
  var parseSecurityModeType = function(securityMode) {
    if (securityMode === void 0) {
      securityMode = "";
    }
    return localizeSecurityMode_1.localizeSecurityMode(securityMode);
  };
  exports.parseWirelessStatistics = function(_a) {
    var uid = _a.uid,
        networkChannel = _a.networkChannel,
        networkChannelAuto = _a.networkChannelAuto,
        networkChannelBandwidth = _a.networkChannelBandwidth,
        interfaceType = _a.interfaceType,
        securityMode = _a.securityMode;
    return ({
      networkName: getNetworkName(uid),
      networkFrequency: getFrequencyName(uid),
      networkChannel: parseNetworkChannel(networkChannel, networkChannelAuto),
      networkChannelBandwidth: parseNetworkChannelBandwidth(networkChannelBandwidth),
      interfaceType: parseInterfaceType(interfaceType),
      securityMode: parseSecurityModeType(securityMode)
    });
  };
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/tools/logs", ["lib/wrapper/jquery", "js/bundled/q", "lib/modemUI/controller", "lib/modemUI/localization", "lib/logs/mac", "lib/modemUI/dateTimeHelper", "lib/architecture/supportedFeaturesProvider", "lib/architecture/features", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/tools/logs", "lib/architecture/modemUI/models/deviceCustom", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var macLogs = require("lib/logs/mac");
  var dateTimeHelper = require("lib/modemUI/dateTimeHelper");
  var supportedFeaturesProvider = require("lib/architecture/supportedFeaturesProvider").default;
  var Features = require("lib/architecture/features");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/tools/logs");
  var deviceCustomModel = require("lib/architecture/modemUI/models/deviceCustom");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var LOG_FILE_NAME = "utilsLogFile";
  var context = {
    path: "advancedtools/logs",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/advancedtools/tools/logs"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "advancedtools"
    },
    loadContextData: function(contextData) {
      var groupDeferredResults = new $.Deferred();
      var resultList = {
        logLines: {},
        devices: {}
      };
      var L10n = localization.getTranslationsForLanguage();
      Q.all([deviceCustomModel.getCachedDeviceListing().then(function(data) {
        var devices = data.devices;
        resultList.devices = devices;
      }).fail(function() {
        console.log("Unable to retrieve devices.");
      }), retrieveLogLines().then(function(data) {
        resultList.logLines = data;
      }).fail(function() {
        console.log("Unable to Log Lines.");
      })]).then(function() {
        groupDeferredResults.resolve($.extend({}, contextData, {
          logLines: formatLog(resultList.logLines, resultList.devices),
          supportsLTE: supportedFeaturesProvider.testFeatures(Features.LTE),
          supportsHPNA: supportedFeaturesProvider.testFeatures(Features.HPNA),
          supportsSFP: supportedFeaturesProvider.testFeatures(Features.SFP),
          supportsVoice: supportedFeaturesProvider.testFeatures(Features.VoIP),
          title: L10n.utilities.logs.title
        }));
      });
      return groupDeferredResults.promise();
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  function retrieveLogLines() {
    return deviceCustomModel.rpcGetVendorLogDownloadURI({FileName: LOG_FILE_NAME}).then(function(rpcData) {
      return $.ajax({
        url: rpcData.uri,
        dataType: "text"
      }).done(function(data) {
        return data;
      }).fail(function(jqXHR, textStatus, err) {
        return Q.reject(err);
      });
    }).fail(function(err) {
      errorConsole.error("RPC call to retrieve path to log file failed: %o", err);
      return Q.reject(err);
    });
  }
  function formatLog(txt, devices) {
    var lines = parseTxtData(txt);
    var deviceNames = convertDeviceNames(devices);
    for (var i = 0; i < lines.length; i++) {
      if (lines[i].replacement_flag == "1") {
        lines[i].event_message = doReplacement(lines[i].event_message, deviceNames);
      }
    }
    return lines;
  }
  function parseTxtData(data) {
    var LogLineObj = function() {
      this.date = "";
      this.level = "";
      this.module_name = "";
      this.replacement_flag = "";
      this.event_message = "";
    };
    var levelMap = {
      INF: "INF",
      WRN: "WRN",
      ERR: "ERR"
    };
    var logLines = [];
    var logLineTxt;
    var logLinesTxt = [];
    var tokens;
    var delimiter = " ";
    var newLineDelimiter = "\n";
    var eventMessageStartPos = 5;
    var DATA_TOKEN = 0;
    var TIME_TOKEN = 1;
    var LEVEL_TOKEN = 2;
    var MODULE_NAME_TOKEN = 3;
    var REPLACEMENT_FLAG_TOKEN = 4;
    logLinesTxt = data.split(newLineDelimiter);
    for (var i = 0; i < logLinesTxt.length; i++) {
      logLineTxt = logLinesTxt[i].replace(/\r/gm, "");
      if (logLineTxt == "")
        continue;
      tokens = logLineTxt.split(delimiter);
      var logLine = new LogLineObj();
      var dateTime = dateTimeHelper.parseSystemLogTime(tokens[DATA_TOKEN], tokens[TIME_TOKEN]);
      logLine.date = dateTimeHelper.formatDateTime(dateTime);
      logLine.level = levelMap[tokens[LEVEL_TOKEN]];
      logLine.module_name = tokens[MODULE_NAME_TOKEN];
      logLine.replacement_flag = tokens[REPLACEMENT_FLAG_TOKEN];
      logLine.event_message = tokens.slice(eventMessageStartPos).join(delimiter);
      logLines.push(logLine);
    }
    return logLines;
  }
  function convertDeviceNames(devices) {
    var devicesNames = {};
    var deviceName;
    for (var i = 0; i < devices.length; i++) {
      deviceName = "";
      if (devices[i].alias != null && devices[i].alias != "") {
        deviceName = devices[i].alias;
      } else {
        deviceName = devices[i].hostname;
      }
      devicesNames[devices[i].mac.toUpperCase()] = deviceName;
    }
    return devicesNames;
  }
  function doReplacement(line, devices) {
    var replaceTxt;
    var deviceName;
    replaceTxt = line;
    macLogs.forEachDistinctMacAddressIn(replaceTxt, function(mac) {
      deviceName = (deviceName = devices[mac.toUpperCase()]) === undefined ? mac : deviceName + " [" + mac + "]";
      replaceTxt = replaceTxt.split(mac).join(deviceName);
    });
    return replaceTxt;
  }
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/tools/utilities", ["lib/wrapper/jquery", "npm:underscore@1.8.3", "lib/modemUI/controller", "lib/modemUI/gatewayInfo", "lib/modemUI/localization", "lib/modemUI/uiHelper", "lib/modemUI/modalHelper", "lib/architecture/dataMapper", "lib/modemUI/utilities", "lib/modemUI/dateTimeHelper", "lib/architecture/dataHelper/client", "app/lib/activity/ActivityHelper", "app/lib/popup/PopupHelper", "lib/modemUI/formatHelper", "lib/architecture/modemUI/models/fibeVoiceServiceTest", "lib/architecture/modemUI/models/utilsNslookup", "lib/architecture/modemUI/models/utilsTraceroute", "lib/architecture/modemUI/models/utilsPing", "lib/architecture/modemUI/models/utilsNetinf", "lib/modemUI/debug", "lib/modemUI/template"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var _ = require("npm:underscore@1.8.3");
  var controller = require("lib/modemUI/controller");
  var gatewayInfo = require("lib/modemUI/gatewayInfo");
  var localization = require("lib/modemUI/localization");
  var uiHelper = require("lib/modemUI/uiHelper");
  var formHelper = uiHelper.form;
  var modalHelper = require("lib/modemUI/modalHelper");
  var dataMapper = require("lib/architecture/dataMapper");
  var utilities = require("lib/modemUI/utilities");
  var dateTimeHelper = require("lib/modemUI/dateTimeHelper");
  var client = require("lib/architecture/dataHelper/client");
  var ActivityHelper = require("app/lib/activity/ActivityHelper");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var formatHelper = require("lib/modemUI/formatHelper");
  var fibeVoiceServiceTestModel = require("lib/architecture/modemUI/models/fibeVoiceServiceTest");
  var utilsNslookupModel = require("lib/architecture/modemUI/models/utilsNslookup");
  var utilsTracerouteModel = require("lib/architecture/modemUI/models/utilsTraceroute");
  var utilsPingModel = require("lib/architecture/modemUI/models/utilsPing");
  var utilsNetinfModel = require("lib/architecture/modemUI/models/utilsNetinf");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var Template = require("lib/modemUI/template");
  Template.importTemplate("partials/popup/advancedtools/tools/utilities-netper");
  Template.importTemplate("partials/popup/advancedtools/tools/utilities-netinf");
  Template.importTemplate("partials/popup/advancedtools/tools/utilities-phoneLine");
  Template.importTemplate("partials/popup/advancedtools/tools/utilities-ping");
  Template.importTemplate("partials/popup/advancedtools/tools/utilities-traceroute");
  Template.importTemplate("partials/popup/advancedtools/tools/utilities-nslookup");
  var NETPERTABLE_URL = "partials/popup/advancedtools/tools/utilities-netper-resultTable";
  var DEFAULT_HOST = "www.google.com";
  var DEFAULT_NUMBER_OF_PINGS = 4;
  var TAB_COOKIE = "modem/utils-view_tab";
  var keepAliveTimer = {};
  var INTERVAL_TIME = 240000;
  var LINE_ID = "line-id";
  var VOIP_LINE_1 = fibeVoiceServiceTestModel.Line1;
  var VOIP_LINE_2 = fibeVoiceServiceTestModel.Line2;
  var VOIP_TEST_TIMEOUT = 20 * 1000;
  var voipLineTestTimeout;
  var voipLineTestInProgress = {};
  var voipTestRequestedFor = null;
  var nslookupStatusListener = null;
  var tracerouteStatusListener = null;
  var pingStatusListener = null;
  var netinfStatusListener = null;
  var voipStatusListeners = [];
  var view = {
    path: "layout/popup/advancedtools/tools/utilities",
    parent: "#content"
  };
  controller.registerView(view);
  var appContext = null;
  var L10n = null;
  view.activityHandler = ActivityHelper.pageActivityHandler();
  view.startActivity = function() {
    if (!view.activityHandler.isActivityStarted()) {
      view.activityHandler.startActivity();
    }
  };
  view.stopActivity = function() {
    view.activityHandler.stopActivity();
  };
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCloseButtonClick = function(event) {
    view.popupHelper.redirect();
  };
  view.getPage = function() {
    return $("div[page='utilities']");
  };
  view.getTab = function() {
    return $(".tabContainer .tabHeader .tab");
  };
  view.getNetperResultContainer = function() {
    return $("#netper-result-container");
  };
  view.getNetperDeviceSelect = function() {
    return $("#selectDevice");
  };
  view.getNetperRefreshButton = function() {
    return $("#refresh");
  };
  view.getNetperSaveHTMLButton = function() {
    return $("#saveHTML");
  };
  view.getVoipResetButton = function() {
    return $("#resetVoip");
  };
  view.getVoipFirstLineButton = function() {
    return $("#firstLine");
  };
  view.getVoipSecondLineButton = function() {
    return $("#secondLine");
  };
  view.getNsLookupHost = function() {
    return $("#hostNSLookup");
  };
  view.getNsLookupTestButton = function() {
    return $("#nslookupTest");
  };
  view.getNsLookupTestResultContainer = function() {
    return $(".nslookup-result-container");
  };
  view.getTracerouteHost = function() {
    return $("#hostTraceroute");
  };
  view.getTracerouteProtocol = function() {
    return $("#hostProtocol");
  };
  view.getTracerouteTestButton = function() {
    return $("#tracerouteTest");
  };
  view.getTracerouteResultContainer = function() {
    return $(".traceroute-result-container");
  };
  view.getPingHost = function() {
    return $("#hostPing");
  };
  view.getPingNumber = function() {
    return $("#numberPing");
  };
  view.getPingProtocol = function() {
    return $("#protocolPing");
  };
  view.getPingTestButton = function() {
    return $("#pingTest");
  };
  view.getPingResultContainer = function() {
    return $(".ping-result-container");
  };
  view.getNetinfResultContainer = function() {
    return $("#netinf-result-container");
  };
  view.getNetinfPreviousTestSelect = function() {
    return $("#previousTest");
  };
  view.getNetinfNumberOfPacketsInput = function() {
    return $("#numberPackets");
  };
  view.getNetinfSaveHTMLButton = function() {
    return $("#netinfSaveHTML");
  };
  view.getNetinfLastResultsButton = function() {
    return $("#showLastResults");
  };
  view.getNetinfTestButton = function() {
    return $("#netinfTest");
  };
  view.getAllTestButtons = function() {
    return $("button.test");
  };
  view.handleNsLookupTestButtonClick = function(e) {
    e.preventDefault();
    function showNslookupError() {
      var errorMessage = L10n.maintenance.error_cannotresolvehostname;
      var html = '<div class="error">' + errorMessage + "</div>";
      view.getNsLookupTestResultContainer().find("#message").empty().append(html);
      view.getNsLookupTestResultContainer().find("#content").empty();
      view.getNsLookupTestResultContainer().show();
    }
    if (!$(this).is(":disabled")) {
      clearErrorsCurrentTab();
      var nsLookupHostTest = {host: view.getNsLookupHost().val()};
      var curentTab = getCurrentTab();
      view.getNsLookupTestResultContainer().hide();
      setTestInProgress(curentTab, true);
      getAppContext().runNSLookupTest(nsLookupHostTest).done(function(resultsData) {
        var html = "<p>" + L10n.myModem.about.modem_name + ": " + resultsData.name + "</br>" + L10n.maintenance.address + ": " + resultsData.ipAddress + "</p>";
        if (resultsData.resultStatus === "SUCCESS") {
          view.getNsLookupTestResultContainer().find("#message").empty();
          view.getNsLookupTestResultContainer().find("#content").empty().append(html);
          view.getNsLookupTestResultContainer().show();
        } else {
          showNslookupError();
        }
        setTestInProgress(curentTab, false);
      }).fail(function(err) {
        setTestInProgress(curentTab, false);
        if (err.code === utilities.errors.VALIDATION_ERROR) {
          var validationMap = formHelper.generateValidationFieldMap(err.validationErrors, {host: "nslookup-host"}, {});
          formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
        } else if (err.code === utilities.errors.TEST_RUNNING_ERROR) {
          showNslookupError();
        }
      });
    }
  };
  view.handleTracerouteTestButtonClick = function(e) {
    e.preventDefault();
    function parseRtTimes(rtTimes) {
      if (rtTimes == "")
        return "";
      var rtTimesParsed = rtTimes.split(",");
      for (var i = 0; i < rtTimesParsed.length; i++) {
        rtTimesParsed[i] += " ms";
      }
      return rtTimesParsed.join(" ");
    }
    if (!$(this).is(":disabled")) {
      clearErrorsCurrentTab();
      var curentTab = getCurrentTab();
      var tracerouteHostTest = {
        host: view.getTracerouteHost().val(),
        protocol: view.getTracerouteProtocol().val() || "IPV4"
      };
      view.getTracerouteResultContainer().hide();
      setTestInProgress(curentTab, true);
      getAppContext().runTracerouteTest(tracerouteHostTest).done(function(data) {
        var msg = L10n.maintenance.traceroute_line.replace("<HTTP>", data.host).replace("<IP Address>", "").replace("<number>", data.maxHopCount);
        var html = "";
        var hopsdata = _.sortBy(data.hopsdata, function(each) {
          return each.uid;
        });
        for (var i = 0; i < hopsdata.length; i++) {
          var hosts = "";
          if (hopsdata[i].hostAddress == null && hopsdata[i].hostAddress == "") {
            hosts = hopsdata[i].host;
          } else {
            hosts = hopsdata[i].host + " " + hopsdata[i].hostAddress;
          }
          html += "<li>" + parseRtTimes(hopsdata[i].rtTimes) + " " + hosts + "</li>";
        }
        console.log(hopsdata);
        view.getTracerouteResultContainer().find(".message").empty().append(msg);
        view.getTracerouteResultContainer().find(".content").empty().append(html);
        view.getTracerouteResultContainer().show();
        setTestInProgress(curentTab, false);
      }).fail(function(err) {
        setTestInProgress(curentTab, false);
        if (err.code === utilities.errors.VALIDATION_ERROR) {
          var validationMap = formHelper.generateValidationFieldMap(err.validationErrors, {host: "traceroute-host"}, {});
          formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
        } else if (err.code === utilities.errors.TEST_RUNNING_ERROR) {
          var errorMessage;
          switch (err.msg) {
            case utilsTracerouteModel.NON_REQUESTED_STATES.ERROR_CANNOTRESOLVEHOSTNAME:
              errorMessage = L10n.maintenance.error_cannotresolvehostname;
              break;
            case utilsTracerouteModel.NON_REQUESTED_STATES.ERROR_MAXHOPCOUNTEXCEEDED:
              errorMessage = L10n.maintenance.error_maxhopcountexceeded;
              break;
            default:
              errorMessage = L10n.validation.generic_failure;
              break;
          }
          view.getTracerouteResultContainer().find(".message").empty().append('<div class="error">' + errorMessage + "</div>");
          view.getTracerouteResultContainer().find(".content").empty();
          view.getTracerouteResultContainer().show();
        }
      });
    }
  };
  function addTwoDots(text) {
    return formatHelper.formatColon(text, localization.language);
  }
  view.handlePingTestButtonClick = function(e) {
    e.preventDefault();
    function showPingResults(data) {
      var results = addTwoDots(L10n.maintenance.packets) + " " + L10n.maintenance.sent + " = " + data.numPing + ", " + L10n.maintenance.received + " = " + data.successCount + ", " + L10n.maintenance.lost + " = " + data.failureCount + " (" + data.failureCount / data.numPing * 100 + "% " + L10n.maintenance.loss.toLowerCase() + ")";
      results += "</br></br>" + addTwoDots(L10n.maintenance.times) + " " + L10n.maintenance.minimum + " = " + data.minResponseTime + " ms, " + L10n.maintenance.maximum + " = " + data.maxResponseTime + " ms, " + L10n.maintenance.average + " = " + data.avgResponseTime + " ms";
      view.getPingResultContainer().find(".message").text(L10n.maintenance.pinging_with_bytes_of_data.replace("<host>", data.host).replace("<number>", data.dataBlockSize) + ":");
      view.getPingResultContainer().find(".statistics-message").text(L10n.maintenance.ping_statistics_for + " " + data.host);
      view.getPingResultContainer().find(".content").html(results);
      view.getPingResultContainer().show();
    }
    if (!$(this).is(":disabled")) {
      clearErrorsCurrentTab();
      var pingTest = {
        host: view.getPingHost().val(),
        numPing: view.getPingNumber().val(),
        protocol: view.getPingProtocol().val() || "IPV4"
      };
      var curentTab = getCurrentTab();
      view.getPingResultContainer().hide();
      setTestInProgress(curentTab, true);
      getAppContext().runPingTest(pingTest).done(function(data) {
        setTestInProgress(curentTab, false);
        showPingResults(data);
      }).fail(function(err) {
        setTestInProgress(curentTab, false);
        if (err.code === utilities.errors.VALIDATION_ERROR) {
          var isPingNumBlank = false;
          var newValidationErrorsArray = [];
          $.each(err.validationErrors, function(index, object) {
            if (object.fieldName == "numPing" && object.validationType == "requiredField") {
              isPingNumBlank = true;
              newValidationErrorsArray.push(object);
            }
            if (isPingNumBlank) {
              if (object.fieldName != "numPing") {
                newValidationErrorsArray.push(object);
              }
            } else {
              newValidationErrorsArray.push(object);
            }
          });
          err.validationErrors = newValidationErrorsArray;
          var validationMap = formHelper.generateValidationFieldMap(err.validationErrors, {
            numPing: "ping-num",
            host: "ping-host"
          }, {});
          formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
        }
      });
    }
  };
  view.handleTabClick = function() {
    if (!view.getPage().hasClass("testInProgress")) {
      setCurrentTab($(this).attr("tab"));
    }
  };
  view.handleNetperDeviceRefresh = function(e) {
    e.preventDefault();
    var mac = view.getNetperDeviceSelect().val();
    refreshNetperTable(mac);
  };
  view.handleNetperSaveHTMLButtonClick = function(e) {
    e.preventDefault();
    uiHelper.openWindowWithMarkup(view.getNetperResultContainer());
  };
  view.handleNetinfSaveHTMLButtonClick = function(e) {
    e.preventDefault();
    uiHelper.openWindowWithMarkup(view.getNetinfResultContainer().find(".tableContainer"));
  };
  view.handleNetinfLastResultsButtonClick = function(e) {
    e.preventDefault();
    if (!$(this).is(":disabled")) {
      clearErrorsCurrentTab();
      var selectedDate = {pid: view.getNetinfPreviousTestSelect().val()};
      var curentTab = getCurrentTab();
      setTestInProgress(curentTab, true);
      getAppContext().getNetinfPreviousTestResults(selectedDate).done(function(results) {
        setTestInProgress(curentTab, false);
        view.getNetinfResultContainer().hide();
        view.getNetinfResultContainer().find(".status").empty();
        view.getNetinfResultContainer().find(".tableContainer").empty();
        showNetinfResults(results);
        view.getNetinfResultContainer().find(".status").html(checkTestStatus(results));
        view.getNetinfResultContainer().show();
      }).fail(function(err) {
        setTestInProgress(curentTab, false);
        if (err.code == utilities.errors.TEST_RUNNING_GENERIC_ERROR) {
          modalHelper.modalSuccessError([L10n.validation.test_failed], modalHelper.TYPES.ERROR);
        }
      });
    }
  };
  view.handleNetinfTestButtonClick = function(e) {
    e.preventDefault();
    function clearNetinfResults() {
      view.getNetinfResultContainer().hide();
      view.getNetinfResultContainer().find(".status").empty();
      view.getNetinfResultContainer().find(".tableContainer").empty();
    }
    if (!$(this).is(":disabled")) {
      modalHelper.modalConfirm([L10n.utilities.utilities.netinf_test_warning], function() {
        clearErrorsCurrentTab();
        var netinf = {numPackets: view.getNetinfNumberOfPacketsInput().val()};
        var curentTab = getCurrentTab();
        setTestInProgress(curentTab, true);
        setKeepAliveTimer(keepAliveTimer, INTERVAL_TIME);
        getAppContext().runNetinfTest(netinf).done(function(results) {
          setTestInProgress(curentTab, false);
          clearNetinfResults();
          showNetinfResults(results);
          view.getNetinfResultContainer().find(".status").html(checkTestStatus(results));
          view.getNetinfResultContainer().show();
          getAppContext().reloadPreviousTests().done(function(data) {
            populateNetinfPreviuosTestsSelect(data);
          }).fail(function(err) {
            errorConsole.error("Unable to retrieve NETINF previous result: %o", e);
          });
        }).fail(function(err) {
          setTestInProgress(curentTab, false);
          if (err.code == utilities.errors.VALIDATION_ERROR) {
            var validationMap = formHelper.generateValidationFieldMap(err.validationErrors, {numPackets: "netinf-num-packages"}, {});
            formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
          } else if (err.code == utilities.errors.TEST_RUNNING_GENERIC_ERROR) {
            modalHelper.modalSuccessError([L10n.validation.test_failed], modalHelper.TYPES.ERROR);
          } else if (err.code == utilities.errors.TEST_RUNNING_ERROR) {
            clearNetinfResults();
            var errorMessage = L10n.validation.generic_failure;
            view.getNetinfResultContainer().find(".status").html('<h3><span class="failed">' + errorMessage + "</span></h3>");
            view.getNetinfResultContainer().show();
          }
        });
      }, function() {});
    }
  };
  view.handleVoipResetButtonClick = function(e) {
    e.preventDefault();
    if (!$(this).is(":disabled")) {
      modalHelper.modalConfirm([L10n.utilities.utilities.voip_test_experience_impact], function() {
        getAppContext().resetAllVoipLines();
      }, function() {});
    }
  };
  view.handleLineTestButtonClick = function() {
    if (!$(this).is(":disabled")) {
      var modelLineId = $(this).data(LINE_ID);
      var button = $(this);
      startVoipTest(modelLineId);
    }
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    L10n = localization.getTranslationsForLanguage();
    view.popupHelper = new PopupHelper(view, data);
    view.getCloseButton().unbind("click").click(view.handleCloseButtonClick);
    appContext = data.appContext;
    var isSubscribedToFibeVoice = data.contextData.isSubscribedToFibeVoice;
    var hasHPNA = data.contextData.hasHPNA;
    var hasConnectedHPNADevices = data.contextData.hasConnectedHPNADevices;
    var currentTab = $.cookie(TAB_COOKIE);
    if (currentTab == undefined || currentTab == null) {
      currentTab = view.getTab().first().attr("tab");
    }
    setCurrentTab(currentTab);
    view.getTab().click(view.handleTabClick);
    if (hasHPNA) {
      refreshNetperTable();
      view.getNetperDeviceSelect().change(view.handleNetperDeviceRefresh);
      view.getNetperSaveHTMLButton().click(view.handleNetperSaveHTMLButtonClick);
      view.getNetperRefreshButton().click(view.handleNetperDeviceRefresh);
      var prevTests = data.contextData.netinf.previous;
      populateNetinfPreviuosTestsSelect(prevTests);
      refresthNetinfTable();
      view.getNetinfSaveHTMLButton().click(view.handleNetinfSaveHTMLButtonClick);
      view.getNetinfLastResultsButton().click(view.handleNetinfLastResultsButtonClick);
      listenNetinfStatus(defaultListenerHandler);
      view.getNetinfTestButton().click(view.handleNetinfTestButtonClick);
    }
    if (isSubscribedToFibeVoice) {
      var phones = data.contextData.phones;
      voipLineTestInProgress[VOIP_LINE_1] = phones.firstLine.isStatusRequested;
      voipLineTestInProgress[VOIP_LINE_2] = phones.secondLine.isStatusRequested;
      syncVoipButtonState();
      view.getVoipResetButton().click(view.handleVoipResetButtonClick);
      view.getVoipFirstLineButton().click(view.handleLineTestButtonClick).data(LINE_ID, VOIP_LINE_1);
      view.getVoipSecondLineButton().click(view.handleLineTestButtonClick).data(LINE_ID, VOIP_LINE_2);
      listenToVoipTestState();
    }
    view.getNsLookupHost().val(DEFAULT_HOST);
    view.getNsLookupTestButton().click(view.handleNsLookupTestButtonClick);
    listenNslookupStatus(defaultListenerHandler);
    view.getTracerouteHost().val(DEFAULT_HOST);
    view.getTracerouteTestButton().click(view.handleTracerouteTestButtonClick);
    listenTracerouteStatus(defaultListenerHandler);
    view.getPingHost().val(DEFAULT_HOST);
    view.getPingNumber().val(DEFAULT_NUMBER_OF_PINGS);
    view.getPingTestButton().click(view.handlePingTestButtonClick);
    listenPingStatus(defaultListenerHandler);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
    dataMapper.removeListListeners(voipStatusListeners);
    dataMapper.removeListener(nslookupStatusListener);
    dataMapper.removeListener(tracerouteStatusListener);
    dataMapper.removeListener(pingStatusListener);
    dataMapper.removeListener(netinfStatusListener);
    $.cookie(TAB_COOKIE, null);
  };
  function getAppContext() {
    return appContext;
  }
  function clearErrorsCurrentTab() {
    var curentTab = getCurrentTab();
    formHelper.clearAllFieldFormMessages({scope: curentTab});
  }
  function getCurrentTab() {
    return ("[tab='" + view.getTab().filter(".current").attr("tab") + "']");
  }
  function refreshNetperTable(mac) {
    getAppContext().getNetperResults(mac).done(function(netper) {
      populateNetPerDeviceList(netper.hpnaDevices, mac);
      var data = {
        netper: netper,
        L10n: L10n
      };
      view.getNetperResultContainer().modemUI_loadTemplate(NETPERTABLE_URL, data);
    }).fail(function(err) {
      errorConsole.error("Unable to retrieve NETPER data: %o", err);
    });
  }
  function populateNetPerDeviceList(hpnaDevices, selected) {
    var jqSelect = view.getNetperDeviceSelect();
    if (selected == "all")
      selected = "";
    jqSelect.empty();
    function createOption(value, label) {
      return $("<option />").val(value).text(label).attr("selected", value == selected);
    }
    createOption("", L10n.device.show_all).appendTo(jqSelect);
    $.each(hpnaDevices, function(mac, label) {
      createOption(mac, label).appendTo(jqSelect);
    });
  }
  function refresthNetinfTable() {
    getAppContext().getNetinfResults().done(function(results) {
      showNetinfResults(results);
      view.getNetinfResultContainer().find(".status").html(checkTestStatus(results));
    }).fail(function(err) {
      errorConsole.error("Unable to retrieve NETINF data");
    });
  }
  function checkTestStatus(data) {
    var result = "<h3>" + L10n.maintenance.completed.toUpperCase() + ' - <span class="passed">' + L10n.maintenance.passed.toUpperCase() + "</span>";
    for (var i = 0; i < data.length; i++) {
      if (!data[i].resultPassed) {
        result = "<h3>" + L10n.maintenance.completed.toUpperCase() + ' - <span class="failed">' + L10n.maintenance.failed.toUpperCase() + "</span>";
        break;
      }
    }
    result += "</h3>";
    return result;
  }
  function showNetinfResults(data) {
    var html = "";
    for (var i = 0; i < data.length; i++) {
      var section = i % 2 == 0 ? "left" : "right";
      html += '<div class="section ' + section + '">';
      html += "<h4>" + L10n.maintenance.source_device + " (" + data[i].sourceDevice + ")</h4>";
      html += '<table class="utilsTable">';
      html += "<thead>";
      html += "<tr>";
      html += "<th>" + L10n.maintenance.destination_device + "</th>";
      html += "<th>(" + data[i].destinationDevice + ")</th>";
      html += "</tr>";
      html += "</thead>";
      html += "<tbody>";
      html += "<tr>";
      html += "<td><span>" + L10n.maintenance.result + "</span></td>";
      html += "<td><span>" + (data[i].resultPassed ? L10n.maintenance.passed.toUpperCase() : L10n.maintenance.failed.toUpperCase()) + "</span></td>";
      html += "</tr>";
      html += "<tr>";
      html += "<td><span>" + L10n.maintenance.packets + "</span></td>";
      html += "<td><span>" + data[i].packetsReceived + "/" + data[i].numPackets + "</span></td>";
      html += "</tr>";
      html += "<tr>";
      html += "<td><span>" + L10n.maintenance.per + "</span></td>";
      html += "<td><span>" + data[i].per + "</span></td>";
      html += "</tr>";
      html += "<tr>";
      html += "<td><span>" + L10n.maintenance.rate + "</span></td>";
      html += "<td><span>" + data[i].rate + " Mbps</span></td>";
      html += "</tr>";
      html += "<tr>";
      html += "<td><span>" + "SNR" + "</span></td>";
      html += "<td><span>" + data[i].snr / 10 + " dBm</span></td>";
      html += "</tr>";
      html += "<tr>";
      html += "<td><span>" + L10n.maintenance.attenuation + "</span></td>";
      html += "<td><span>" + data[i].attenuation / 10 + " dBm</span></td>";
      html += "</tr>";
      html += "</tbody>";
      html += "</table>";
      html += "</div>";
    }
    view.getNetinfResultContainer().find(".tableContainer").html(html);
  }
  function populateNetinfPreviuosTestsSelect(prevTests) {
    var options = "";
    for (var i = 0; i < prevTests.length; i++) {
      var testDate = dateTimeHelper.parseStandardDateTime(prevTests[i].testDateTime);
      options += '<option value="' + prevTests[i].uid + '">' + dateTimeHelper.formatDateTime(testDate) + "</option>";
    }
    view.getNetinfPreviousTestSelect().empty().html(options);
  }
  function setButtonDisabled(element, disabled) {
    $(element).attr("disabled", disabled);
  }
  function setCurrentTab(tab) {
    view.getTab().removeClass("current");
    view.getTab().filter("[tab='" + tab + "']").addClass("current");
    var defaultTabIndex = $(".tabContainer .tabHeader .tab.current").index();
    $(".tabContent").css("display", "none");
    $(".tabContent:eq(" + defaultTabIndex + ")").css("display", "block");
  }
  function setTestInProgress(tab, isInProgress) {
    var tabName = $(tab).attr("tab");
    view.getPage().attr("tab", tabName);
    $.cookie(TAB_COOKIE, tabName);
    if (isInProgress) {
      view.startActivity();
      view.getPage().addClass("testInProgress");
    } else {
      view.stopActivity();
      view.getPage().removeClass("testInProgress");
    }
  }
  function isValidLineIdentifier(modelLineId) {
    return modelLineId === VOIP_LINE_1 || modelLineId === VOIP_LINE_2;
  }
  function syncVoipButtonState() {
    setButtonDisabled(view.getVoipFirstLineButton(), voipLineTestInProgress[VOIP_LINE_1]);
    setButtonDisabled(view.getVoipSecondLineButton(), voipLineTestInProgress[VOIP_LINE_2]);
  }
  function startVoipTest(modelLineId) {
    setTestInProgress(view.getTab().filter(".current"), true);
    voipTestRequestedFor = modelLineId;
    getAppContext().runVoiceTest(modelLineId);
    createVoipLineTestTimeout();
  }
  function endVoipTest() {
    setTestInProgress(view.getTab().filter(".current"), false);
    voipTestRequestedFor = null;
  }
  function voipTestInProgress() {
    return voipTestRequestedFor && voipLineTestInProgress[voipTestRequestedFor];
  }
  function syncVoipActivityState() {
    if (!voipTestInProgress()) {
      endVoipTest();
    }
  }
  function defaultListenerHandler(inProgress) {
    setButtonDisabled(view.getAllTestButtons(), inProgress);
    setTestInProgress(getCurrentTab(), inProgress);
    if (!inProgress) {
      removeKeepAliveTimer(keepAliveTimer);
    }
  }
  function listenToVoipTestState() {
    function handleStateChanged(testState, modelLineId) {
      warningConsole.warn("VoIP Line: %s Test State: ", modelLineId, testState);
      var inProgress = fibeVoiceServiceTestModel.isStateRequested(testState);
      voipLineTestInProgress[modelLineId] = inProgress;
      syncVoipButtonState();
      syncVoipActivityState();
    }
    _.each([VOIP_LINE_1, VOIP_LINE_2], function(modelLineId) {
      fibeVoiceServiceTestModel.listenToLine(modelLineId, function(testState) {
        handleStateChanged(testState, modelLineId);
      }).then(function(listener) {
        voipStatusListeners.push(listener);
      });
    });
  }
  function listenNslookupStatus(callback) {
    var statusPrototype = {diagnosticsState: null};
    utilsNslookupModel.listenToSingle(statusPrototype, function(v, c, r) {
      if (r == utilsNslookupModel.EXPECTED_LISTENER_XPATH) {
        warningConsole.warn("Nslookup Status:", v);
        var isTestRunning = v == utilsNslookupModel.REQUESTED_STATE;
        callback(isTestRunning);
      }
    }).then(function(listener) {
      nslookupStatusListener = listener;
    });
  }
  function listenTracerouteStatus(callback) {
    var statusPrototype = {diagnosticsState: null};
    utilsTracerouteModel.listenToSingle(statusPrototype, function(v, c, r) {
      if (r == utilsTracerouteModel.EXPECTED_LISTENER_XPATH) {
        warningConsole.warn("TraceRoute Status:", v);
        var isTestRunning = v == utilsTracerouteModel.REQUESTED_STATE;
        callback(isTestRunning);
      }
    }).then(function(listener) {
      tracerouteStatusListener = listener;
    });
  }
  function listenPingStatus(callback) {
    var statusPrototype = {diagnosticsState: null};
    utilsPingModel.listenToSingle(statusPrototype, function(v, c, r) {
      if (r == utilsPingModel.EXPECTED_LISTENER_XPATH) {
        warningConsole.warn("Ping Status:", v);
        var isTestRunning = v == utilsPingModel.REQUESTED_STATE;
        callback(isTestRunning);
      }
    }).then(function(listener) {
      pingStatusListener = listener;
    });
  }
  function listenNetinfStatus(callback) {
    var statusPrototype = {diagnosticsState: null};
    utilsNetinfModel.listenToSingle(statusPrototype, function(v, c, r) {
      if (r == utilsNetinfModel.DIAGNOSTICS_STATE_XPATH) {
        warningConsole.warn("Netinf Status:", v);
        var isTestRunning = v == utilsNetinfModel.DIAGNOSTICS_STATES.REQUESTED;
        callback(isTestRunning);
      }
    }).then(function(listener) {
      netinfStatusListener = listener;
    });
  }
  function clearVoipLineTestTimeout() {
    clearTimeout(voipLineTestTimeout);
    voipLineTestTimeout = null;
  }
  function createVoipLineTestTimeout() {
    clearVoipLineTestTimeout();
    voipLineTestTimeout = setTimeout(function() {
      if (voipTestInProgress()) {
        var modelLineId = voipTestRequestedFor;
        getAppContext().findVoipLineState(modelLineId).done(function(isRequested) {
          voipLineTestInProgress[modelLineId] = isRequested;
          syncVoipButtonState();
          endVoipTest();
        });
      }
    }, VOIP_TEST_TIMEOUT);
  }
  function setKeepAliveTimer(handler, time) {
    if (handler.id == null) {
      handler.id = setInterval(function() {
        client.testConnection();
        warningConsole.warn("KeepAliveTimer");
      }, time);
    }
  }
  function removeKeepAliveTimer(handler) {
    if (handler.id != null) {
      clearInterval(handler.id);
      handler.id = null;
    }
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("lib/modemUI/monitoringHelper", ["lib/wrapper/jquery", "lib/modemUI/localization", "lib/architecture/modemUI/models/monitoring", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var localization = require("lib/modemUI/localization");
  var monitoringModel = require("lib/architecture/modemUI/models/monitoring");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("monitoringHelper.js");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var BYTE_CONVERSION_FACTOR = 1024;
  var FORCE_MB_CONVERSION = false;
  var monitoringHelper = {
    getStaticData: function() {
      var d = new $.Deferred();
      monitoringModel.getStaticData().then(function(data) {
        d.resolve(data);
      }).fail(function(error) {
        errorConsole.error("Unable to retrieve crash history", error);
        d.reject(error);
      });
      return d.promise();
    },
    runDiagnostics: function() {
      var d = new $.Deferred();
      var scope = this;
      monitoringModel.run().then(function(data) {
        var result = createMapGroup();
        scope._createMemoryMap(result, data);
        scope._createAverageMap(result, data);
        scope._createCPUMap(result, data);
        $.extend(result, {processStatus: {
            title: "",
            entries: $.parseJSON(data.ProcessStatus)
          }});
        d.resolve(result);
      }).fail(function(error) {
        errorConsole.error("Unable to retrieve monitoring statuses", error);
        d.reject(error);
      });
      return d.promise();
    },
    localizeTitles: function(result, L10n) {
      $.each(result, function(groupId, group) {
        group.title = localization.findByPathInDictionary(L10n, $.sprintf("diagnostics.monitoring.%s.title", groupId));
        $.each(group.entries, function(entryId, entry) {
          entry.title = localization.findByPathInDictionary(L10n, $.sprintf("diagnostics.monitoring.%s.entries.%s.title", groupId, entryId));
          if (entry.values != undefined) {
            $.each(entry.values, function(valueId, value) {
              value.title = localization.findByPathInDictionary(L10n, $.sprintf("diagnostics.monitoring.%s.entries.%s.%s.title", groupId, entryId, valueId));
            });
          }
        });
      });
      return result;
    },
    _createMemoryMap: function(result, data) {
      var physicalMemory = {
        freeMemory: createMemoryMapEntry(data.FreeMemory),
        totalMemory: createMemoryMapEntry(data.TotalMemory)
      };
      var flashMemory = {
        availableFlashMemory: createMemoryMapEntry(data.AvailableFlashMemory),
        usedFlashMemory: createMemoryMapEntry(data.UsedFlashMemory)
      };
      $.extend(result.memory.entries, {
        physical: createMapSubGroup(physicalMemory),
        flash: createMapSubGroup(flashMemory)
      });
    },
    _createAverageMap: function(result, data) {
      $.extend(result.average.entries, {
        loadAverage: createMapEntry(data.LoadAverage),
        loadAverage5: createMapEntry(data.LoadAverage5),
        loadAverage15: createMapEntry(data.LoadAverage15)
      });
    },
    _createCPUMap: function(result, data) {
      $.extend(result.cpu.entries, {cpuUsage: createMapEntry(data.CPUUsage, "%")});
    },
    makeArray: function(iterable) {
      return $.map(iterable, function(v) {
        return v;
      });
    },
    testStatusToCssClass: function(status) {
      if (status) {
        return status.toLowerCase().replace("_", "-");
      }
    },
    groupNameToCssClass: function(group) {
      if (group) {
        return group.toLowerCase().replace("_", "-");
      }
    }
  };
  function createMapEntry(value, unity) {
    return {
      title: "",
      value: value,
      unity: unity
    };
  }
  function createMemoryMapEntry(value) {
    var size = value;
    var units = "KB";
    if (FORCE_MB_CONVERSION || size >= BYTE_CONVERSION_FACTOR) {
      units = "MB";
      size = size / BYTE_CONVERSION_FACTOR;
      size = Math.round(size * 100) / 100;
    }
    return createMapEntry(size, units);
  }
  function createMapSubGroup(values) {
    return {
      title: "",
      values: values
    };
  }
  function createMapGroup() {
    return {
      memory: {
        id: "memory",
        title: "",
        entries: {}
      },
      average: {
        id: "average",
        title: "",
        entries: {}
      },
      cpu: {
        id: "cpu",
        title: "",
        entries: {}
      },
      processStatus: {
        id: "processStatus",
        title: "",
        entries: []
      }
    };
  }
  module.exports = monitoringHelper;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/tools/ethernet", ["lib/wrapper/jquery", "js/bundled/q", "lib/modemUI/controller", "lib/architecture/convert", "lib/modemUI/utilities", "lib/modemUI/localization", "lib/architecture/ethernet/InterfaceIds", "lib/architecture/ethernet/helper", "lib/architecture/modemUI/models/statsEthernet", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/tools/ethernet", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var controller = require("lib/modemUI/controller");
  var convert = require("lib/architecture/convert");
  var utilities = require("lib/modemUI/utilities");
  var localization = require("lib/modemUI/localization");
  var InterfaceIds = require("lib/architecture/ethernet/InterfaceIds");
  var helper = require("lib/architecture/ethernet/helper");
  var statsEthernetModel = require("lib/architecture/modemUI/models/statsEthernet");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/tools/ethernet");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  const fetchEthernet = helper.fetchInterfaceForEthernetForm;
  var context = {
    path: "advancedtools/ethernet",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/advancedtools/tools/ethernet"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "advancedtools"
    },
    loadContextData: function(contextData) {
      const L10n = localization.getTranslationsForLanguage();
      const isTenGEnabled = helper.supportsEthernet10G();
      let promiseList = [fetchEthernet(InterfaceIds.ETHERNETLAN1), fetchEthernet(InterfaceIds.ETHERNETLAN2), fetchEthernet(InterfaceIds.ETHERNETLAN3), fetchEthernet(InterfaceIds.ETHERNETLAN4)];
      if (isTenGEnabled) {
        promiseList.push(fetchEthernet(InterfaceIds.ETHERNETLAN10G));
        promiseList.push(fetchEthernet(InterfaceIds.ETHERNETWAN10G));
      }
      var result = Q.all(promiseList).spread(function(lan1, lan2, lan3, lan4, lan10G, wan10G) {
        let ethernet = {
          lan1: lan1,
          lan2: lan2,
          lan3: lan3,
          lan4: lan4
        };
        if (isTenGEnabled) {
          const both10G = {
            lan10G: lan10G,
            wan10G: wan10G
          };
          if (lan10G.speed !== wan10G.speed || lan10G.duplex !== wan10G.duplex)
            errorConsole.warn("10G speed mismatch:", both10G);
          ethernet.tenG = $.extend({}, lan10G, {is10G: true});
        }
        return $.extend({}, contextData, {
          title: L10n.advancedTools.tools.ethernet,
          tenGEnabled: isTenGEnabled,
          ethernet: ethernet
        });
      });
      return convert.toJQueryPromise(result);
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.saveEthernet = function(ethernet) {
    return helper.saveInterfaceForEthernetForm(ethernet).catch(function(err) {
      throw $.extend({}, err, {code: utilities.errors.SAVE_ERROR});
    });
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("lib/modemUI/interfaceDiagnosticHelper", ["lib/wrapper/jquery", "lib/architecture/services/ServiceManager", "lib/architecture/services/valueHelpers/InterfaceTypeHelper", "lib/architecture/services/valueHelpers/ServiceStateHelper", "lib/modemUI/localization", "lib/architecture/supportedFeaturesProvider", "lib/architecture/features", "lib/architecture/wifi/helpers/getFriendlyNameForRadio", "lib/architecture/wifi/spec/radioIds", "lib/architecture/modemUI/models/interfaceDiagnostic", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var ServiceManager = require("lib/architecture/services/ServiceManager");
  var InterfaceTypeHelper = require("lib/architecture/services/valueHelpers/InterfaceTypeHelper");
  var ServiceStateHelper = require("lib/architecture/services/valueHelpers/ServiceStateHelper");
  var localization = require("lib/modemUI/localization");
  var supportedFeaturesProvider = require("lib/architecture/supportedFeaturesProvider").default;
  var Features = require("lib/architecture/features");
  var getFriendlyNameForRadio = require("lib/architecture/wifi/helpers/getFriendlyNameForRadio").getFriendlyNameForRadio;
  var RadioIds = require("lib/architecture/wifi/spec/radioIds");
  var interfaceDiagnosticModel = require("lib/architecture/modemUI/models/interfaceDiagnostic");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("interfaceDiagnosticHelper.js");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  const AUTO_STATUS = "auto_status";
  const FINAL_STATUS = "final_status";
  const DSL_LINE1_STATUS = "dsl_line1_status";
  const DSL_LINE2_STATUS = "dsl_line2_status";
  const WAN_STATUS = "wan_interface_status";
  const WAN_10G_STATUS = "wan_interface6_status";
  const LAN_INTERFACE1_STATUS = "lan_interface1_status";
  const LAN_INTERFACE2_STATUS = "lan_interface2_status";
  const LAN_INTERFACE3_STATUS = "lan_interface3_status";
  const LAN_INTERFACE4_STATUS = "lan_interface4_status";
  const LAN_10G_STATUS = "lan_interface5_status";
  const HPNA_STATUS = "hpna_interface_status";
  const WIFI_24_STATUS = "wifi_24_status";
  const WIFI_5a_STATUS = "wifi_5a_status";
  const WIFI_5b_STATUS = "wifi_5b_status";
  const WIFI_6_STATUS = "wifi_6_status";
  const SFP_STATUS = "sfp_interface_status";
  const ONT_STATUS = "ont_interface_status";
  const map = {
    lan_status: [LAN_INTERFACE1_STATUS, LAN_INTERFACE2_STATUS, LAN_INTERFACE3_STATUS, LAN_INTERFACE4_STATUS, LAN_10G_STATUS],
    wan_status: [WAN_STATUS, WAN_10G_STATUS],
    dsl_status: [DSL_LINE1_STATUS, DSL_LINE2_STATUS],
    wifi_status: [WIFI_24_STATUS, WIFI_5a_STATUS, WIFI_5b_STATUS, WIFI_6_STATUS],
    sfp_status: [SFP_STATUS],
    ont_status: [ONT_STATUS],
    hpna_status: [HPNA_STATUS]
  };
  var interfaceDiagnosticHelper = {
    Status: {
      PASS: "PASS",
      FAIL: "FAIL",
      CHECK_CONNECTIVITY: "CHECK_CONNECTIVITY",
      DISABLED: "DISABLED"
    },
    getStatuses: function() {
      const d = new $.Deferred();
      const exclude = testsToNotBePerformedAccordingSupportedFeatures();
      interfaceDiagnosticModel.getStatuses(exclude).then(function(modelData) {
        const statusesMap = generateStatusesMap(modelData);
        d.resolve(includeExtraStatuses(statusesMap));
      }).fail(function(error) {
        errorConsole.error("Unable to retrieve status for diagnostics", error);
        d.reject(error);
      });
      return d.promise();
    },
    localizeStatusMap: function(statusMap, L10n) {
      $.each(statusMap, function(groupId, group) {
        group.title = localization.findByPathInDictionary(L10n, $.sprintf("diagnostics.interfaceTest.testGroups.%s.title", groupId));
        $.each(group.entries, function(testId, entry) {
          entry.title = localization.findByPathInDictionary(L10n, $.sprintf("diagnostics.interfaceTest.testGroups.%s.tests.%s.title", groupId, testId));
          entry.statusText = localization.findByPathInDictionary(L10n, $.sprintf("diagnostics.interfaceTest.states.%s", entry.status));
          entry.message = localization.findByPathInDictionary(L10n, $.sprintf("diagnostics.interfaceTest.testGroups.%s.tests.%s.%s", groupId, testId, entry.status));
        });
      });
      statusMap.wifi_status.entries.wifi_24_status.title = getFriendlyNameForRadio(RadioIds.RADIO_2G4);
      statusMap.wifi_status.entries.wifi_5a_status.title = getFriendlyNameForRadio(RadioIds.RADIO_5G_A);
      statusMap.wifi_status.entries.wifi_5b_status.title = getFriendlyNameForRadio(RadioIds.RADIO_5G_B);
      statusMap.wifi_status.entries.wifi_6_status.title = getFriendlyNameForRadio(RadioIds.RADIO_6);
      ;
      return statusMap;
    }
  };
  function createStatusGroup(id) {
    return {
      id: id,
      title: id,
      visible: false,
      entries: {},
      status: interfaceDiagnosticHelper.Status.PASS
    };
  }
  function createStatusEntry(id) {
    return {
      id: id,
      title: id,
      visible: false,
      status: interfaceDiagnosticHelper.Status.PASS,
      statusText: "",
      message: ""
    };
  }
  function generateStatusesMap(interfaceDiagnosticModel) {
    const statusesMap = {};
    $.each(map, function(groupId, groupItems) {
      const statusGroup = createStatusGroup(groupId);
      $.each(groupItems, function(index, testId) {
        const statusEntry = createStatusEntry(testId);
        statusGroup.entries[testId] = statusEntry;
        if (testId in interfaceDiagnosticModel) {
          const status = convertStatus(interfaceDiagnosticModel[testId], groupId);
          const visible = canDisplayForThisProperty(testId);
          statusGroup.visible = statusGroup.visible || visible;
          $.extend(statusEntry, {
            status: status,
            visible: visible
          });
          if (visible) {
            if (status != interfaceDiagnosticHelper.Status.PASS && statusGroup.status != interfaceDiagnosticHelper.Status.FAIL) {
              statusGroup.status = status;
            }
          }
        }
      });
      statusesMap[groupId] = statusGroup;
    });
    return statusesMap;
  }
  function getInternetService() {
    return getServiceManager().getInternetService();
  }
  function getTvService() {
    return getServiceManager().getTvService();
  }
  function getServiceManager() {
    return ServiceManager.getInstance();
  }
  function getInternetInterfaceTypeHelper() {
    var internetService = getInternetService();
    var interfaceType = internetService.getInterfaceType();
    var helper = new InterfaceTypeHelper(interfaceType);
    return helper;
  }
  function isInternetBondingEnabled() {
    var internetService = getInternetService();
    return internetService.isBondingEnabled();
  }
  function isSubscribedToTvService() {
    var tvService = getTvService();
    var state = tvService.getState();
    var helper = new ServiceStateHelper(state);
    return helper.isEffectivelySubscribed();
  }
  function isHpnaSupported() {
    return supportedFeaturesProvider.testFeatures(Features.HPNA);
  }
  function isSFPSupported() {
    return supportedFeaturesProvider.testFeatures(Features.SFP);
  }
  function isTwoDSLSupported() {
    return supportedFeaturesProvider.testFeatures(Features.TwoDSL);
  }
  function isWifiRadio24Supported() {
    return supportedFeaturesProvider.testFeatures(Features.Radio24);
  }
  function isWifiRadio5aSupported() {
    return supportedFeaturesProvider.testFeatures(Features.Radio5a);
  }
  function isWifiRadio5bSupported() {
    return supportedFeaturesProvider.testFeatures(Features.Radio5b);
  }
  function isWifiRadio6Supported() {
    return supportedFeaturesProvider.testFeatures(Features.Radio6);
  }
  function isEthernet10GSupported() {
    return supportedFeaturesProvider.testFeatures(Features.Ethernet10G);
  }
  function isONTSupported() {
    return supportedFeaturesProvider.testFeatures(Features.ONT);
  }
  function includeExtraStatuses(statusesMap) {
    var autoStatusGroup = createStatusGroup(AUTO_STATUS);
    var autoStatusEntry = createStatusEntry(AUTO_STATUS);
    autoStatusGroup.entries[AUTO_STATUS] = autoStatusEntry;
    var autoStatus = generateAutoStatus(statusesMap);
    var autoVisible = getInternetInterfaceTypeHelper().isAuto();
    autoStatusGroup.visible = autoStatusGroup.visible || autoVisible;
    $.extend(autoStatusEntry, {
      status: autoStatus,
      visible: autoVisible
    });
    autoStatusGroup.status = autoStatus;
    statusesMap[AUTO_STATUS] = autoStatusGroup;
    var finalStatusGroup = createStatusGroup(FINAL_STATUS);
    var finalStatusEntry = createStatusEntry(FINAL_STATUS);
    finalStatusGroup.entries[FINAL_STATUS] = finalStatusEntry;
    var finalStatus = interfaceDiagnosticHelper.Status.PASS;
    var finalVisible = true;
    $.each(statusesMap, function(groupId, statusGroup) {
      if (statusGroup.visible) {
        $.each(statusGroup.entries, function(testId, statusEntry) {
          if (statusEntry.visible) {
            switch (statusEntry.status) {
              case interfaceDiagnosticHelper.Status.FAIL:
                finalStatus = interfaceDiagnosticHelper.Status.FAIL;
                return false;
              case interfaceDiagnosticHelper.Status.PASS:
                break;
              case interfaceDiagnosticHelper.Status.DISABLED:
              case interfaceDiagnosticHelper.Status.CHECK_CONNECTIVITY:
              default:
                finalStatus = interfaceDiagnosticHelper.Status.CHECK_CONNECTIVITY;
            }
          }
        });
        if (finalStatus == interfaceDiagnosticHelper.Status.FAIL) {
          return false;
        }
      }
    });
    finalStatusGroup.visible = finalStatusGroup.visible || finalVisible;
    $.extend(finalStatusEntry, {
      status: finalStatus,
      visible: finalVisible
    });
    statusesMap[FINAL_STATUS] = finalStatusGroup;
    return statusesMap;
  }
  function generateAutoStatus(statusesMap) {
    var availableStatus = interfaceDiagnosticHelper.Status;
    var wan = isEthernet10GSupported() ? statusesMap.wan_status.entries[WAN_10G_STATUS].status : statusesMap.wan_status.entries[WAN_STATUS].status;
    if (isTwoDSLSupported()) {
      var dsl1 = statusesMap.dsl_status.entries[DSL_LINE1_STATUS].status;
      var dsl2 = statusesMap.dsl_status.entries[DSL_LINE2_STATUS].status;
      var sfp = statusesMap.sfp_status.entries[SFP_STATUS].status;
      if (isSFPSupported()) {
        if (dsl1 == availableStatus.FAIL || dsl2 == availableStatus.FAIL || wan == availableStatus.FAIL || sfp == availableStatus.FAIL) {
          return availableStatus.FAIL;
        } else if (dsl1 == availableStatus.CHECK_CONNECTIVITY) {
          if (wan == availableStatus.PASS || sfp == availableStatus.PASS) {
            return availableStatus.PASS;
          } else {
            return availableStatus.CHECK_CONNECTIVITY;
          }
        } else if (dsl1 == availableStatus.PASS && dsl2 == availableStatus.PASS) {
          return availableStatus.PASS;
        } else if (dsl2 == availableStatus.CHECK_CONNECTIVITY) {
          return availableStatus.CHECK_CONNECTIVITY;
        }
      } else {
        if (dsl1 == availableStatus.PASS && dsl2 == availableStatus.PASS) {
          return availableStatus.PASS;
        } else if (dsl1 == availableStatus.FAIL || dsl2 == availableStatus.FAIL) {
          return availableStatus.FAIL;
        } else if (dsl1 == availableStatus.CHECK_CONNECTIVITY && dsl2 == availableStatus.CHECK_CONNECTIVITY) {
          return wan;
        } else if (dsl1 == availableStatus.CHECK_CONNECTIVITY) {
          return dsl2;
        } else {
          return dsl1;
        }
      }
    } else {
      var dsl_status = statusesMap.dsl_status.entries[DSL_LINE1_STATUS].status;
      if (dsl_status == availableStatus.PASS) {
        return availableStatus.PASS;
      } else if (dsl_status == availableStatus.FAIL) {
        if (wan == availableStatus.PASS) {
          return availableStatus.PASS;
        } else {
          return availableStatus.FAIL;
        }
      } else {
        return wan;
      }
    }
  }
  function convertStatus(statusToConvert, property) {
    if (property == "lan_status" || property == "wan_status" || property == "hpna_status") {
      return convertStatusLanWanHpna(statusToConvert);
    } else if (property == "dsl_status") {
      return convertStatusDsl(statusToConvert);
    } else if (property == "wifi_status") {
      return convertStatusWifi(statusToConvert);
    } else if (property == "sfp_status" || property == "ont_status") {
      return convertStatusSFPONT(statusToConvert);
    }
    return null;
  }
  function convertStatusSFPONT(statusToConvert) {
    switch (statusToConvert) {
      case interfaceDiagnosticModel.SFPONTStatus.UP:
        return interfaceDiagnosticHelper.Status.PASS;
      case interfaceDiagnosticModel.SFPONTStatus.DORMANT:
        return interfaceDiagnosticHelper.Status.DISABLED;
      default:
        return interfaceDiagnosticHelper.Status.FAIL;
    }
  }
  function convertStatusLanWanHpna(statusToConvert) {
    switch (statusToConvert) {
      case interfaceDiagnosticModel.LanWanHPNAStatus.UP:
        return interfaceDiagnosticHelper.Status.PASS;
      case interfaceDiagnosticModel.LanWanHPNAStatus.DORMANT:
        return interfaceDiagnosticHelper.Status.CHECK_CONNECTIVITY;
      default:
        return interfaceDiagnosticHelper.Status.FAIL;
    }
  }
  function convertStatusDsl(statusToConvert) {
    switch (statusToConvert) {
      case interfaceDiagnosticModel.DSLStatus.UP:
        return interfaceDiagnosticHelper.Status.PASS;
      case interfaceDiagnosticModel.DSLStatus.DISABLED:
        return interfaceDiagnosticHelper.Status.FAIL;
      case interfaceDiagnosticModel.DSLStatus.ERROR:
        return interfaceDiagnosticHelper.Status.FAIL;
      default:
        return interfaceDiagnosticHelper.Status.CHECK_CONNECTIVITY;
    }
  }
  function convertStatusWifi(statusToConvert) {
    switch (statusToConvert) {
      case interfaceDiagnosticModel.WiFiStatus.UP:
        return interfaceDiagnosticHelper.Status.PASS;
      case interfaceDiagnosticModel.WiFiStatus.DORMANT:
        return interfaceDiagnosticHelper.Status.DISABLED;
      default:
        return interfaceDiagnosticHelper.Status.FAIL;
    }
  }
  function canDisplayForThisProperty(property) {
    const interfaceTypeHelper = getInternetInterfaceTypeHelper();
    if (property == WAN_STATUS) {
      return interfaceTypeHelper.isFTTH() && !isEthernet10GSupported();
    } else if (property == WAN_10G_STATUS) {
      return interfaceTypeHelper.isFTTH() && isEthernet10GSupported();
    } else if (property == HPNA_STATUS) {
      return isHpnaSupported() && isSubscribedToTvService();
    } else if (property == SFP_STATUS) {
      return isSFPSupported() && interfaceTypeHelper.isSFP();
    } else if (property == WIFI_24_STATUS) {
      return isWifiRadio24Supported();
    } else if (property == WIFI_5a_STATUS) {
      return isWifiRadio5aSupported();
    } else if (property == WIFI_5b_STATUS) {
      return isWifiRadio5bSupported();
    } else if (property == WIFI_6_STATUS) {
      return isWifiRadio6Supported();
    } else if (property == DSL_LINE1_STATUS) {
      return interfaceTypeHelper.isDSL();
    } else if (property == DSL_LINE2_STATUS) {
      return interfaceTypeHelper.isDSL() && isInternetBondingEnabled();
    } else if (property == LAN_10G_STATUS) {
      return !interfaceTypeHelper.isFTTH() && isEthernet10GSupported();
    } else if (property == ONT_STATUS) {
      return isONTSupported();
    }
    return true;
  }
  function testsToNotBePerformedAccordingSupportedFeatures() {
    var items = [];
    if (!isHpnaSupported()) {
      items.push(map.hpna_status[0]);
    }
    if (!isTwoDSLSupported()) {
      items.push(map.dsl_status[1]);
    }
    if (!isSFPSupported()) {
      items.push(map.sfp_status[0]);
    }
    if (!isWifiRadio24Supported()) {
      items.push(map.wifi_status[0]);
    }
    if (!isWifiRadio5aSupported()) {
      items.push(map.wifi_status[1]);
    }
    if (!isWifiRadio5bSupported()) {
      items.push(map.wifi_status[2]);
    }
    if (!isWifiRadio6Supported()) {
      items.push(map.wifi_status[3]);
    }
    return items;
  }
  module.exports = interfaceDiagnosticHelper;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/modemUI/models/clear", ["lib/architecture/features", "lib/architecture/repository", "lib/architecture/dataMapper/boundPropertyMode", "lib/architecture/dataMapper", "lib/architecture/dataHelper/client", "lib/architecture/RestoreMode", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var Features = require("lib/architecture/features");
  var Repository = require("lib/architecture/repository");
  var BoundPropertyMode = require("lib/architecture/dataMapper/boundPropertyMode");
  var dataMapper = require("lib/architecture/dataMapper");
  var client = require("lib/architecture/dataHelper/client");
  var RestoreMode_1 = require("lib/architecture/RestoreMode");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("dataMapper");
  var errorConsole = consoles.error;
  var MODEL_NAME = "clear";
  dataMapper.registerModelMapping(MODEL_NAME, {
    clearInternetCredentials: {
      path: "Device/Services/BellNetworkCfg/ResetInternetService",
      defaultValue: false
    },
    clearTVCredentials: {
      path: "Device/Services/BellNetworkCfg/ResetIPTVService",
      defaultValue: false,
      requiredFeatures: Features.IPTV
    },
    clearVOIPCredentials: {
      path: "Device/Services/BellNetworkCfg/ResetVoiceService",
      defaultValue: false,
      requiredFeatures: Features.VoIP
    },
    activationRequestCount: {
      path: "Device/Services/Activation/RequestCount",
      mode: BoundPropertyMode.read | BoundPropertyMode.write,
      requiredFeatures: Features.ActivationRequestCount
    }
  });
  var ClearRepository = (function(_super) {
    __extends(ClearRepository, _super);
    function ClearRepository(dataMapper) {
      var _this = _super.call(this, MODEL_NAME, dataMapper) || this;
      _this.basicPrototype = {
        clearInternetCredentials: null,
        clearTVCredentials: null,
        clearVOIPCredentials: null
      };
      _this.activationRequestCountPrototype = {activationRequestCount: null};
      return _this;
    }
    ClearRepository.prototype.getSingle = function(prototype) {
      return this.dataMapper.getSingle(this.modelName, prototype);
    };
    ClearRepository.prototype.update = function(obj) {
      return this.dataMapper.update(this.modelName, obj);
    };
    ClearRepository.prototype.resetServiceSettings = function() {
      var _this = this;
      return this.update({
        clearInternetCredentials: true,
        clearTVCredentials: true,
        clearVOIPCredentials: true
      }).then(function() {
        return _this.incrementActivationRequestCount();
      });
    };
    ClearRepository.prototype.incrementActivationRequestCount = function() {
      var _this = this;
      return this.getSingle(this.activationRequestCountPrototype).then(function(_a) {
        var _b = _a.activationRequestCount,
            activationRequestCount = _b === void 0 ? 0 : _b;
        return _this.update({activationRequestCount: activationRequestCount + 1});
      })["catch"](function(error) {
        return errorConsole.error("Unable to increment activation request count", error);
      });
    };
    ClearRepository.prototype.rpcReinitialize = function(restoreMode, source) {
      if (restoreMode === void 0) {
        restoreMode = RestoreMode_1.RestoreMode.Factory;
      }
      var params = {RestoreMode: restoreMode, source: 0};
      return client.doRpc("reinitialize", null, params);
    };
    ClearRepository.prototype.rpcReboot = function(source) {
      var params = {source: 0};
      return client.doRpc("reboot", null, params);
    };
    return ClearRepository;
  }(Repository));
  var instance = new ClearRepository(dataMapper);
  module.exports = instance;
  global.define = __define;
  return module.exports;
});

System.register("app/lib/services/WanModeUiHelper", ["lib/architecture/services/WanModeValues", "lib/architecture/services/WanModeHelper", "js/bundled/q", "lib/modemUI/localization", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __extends = (this && this.__extends) || (function() {
    var extendStatics = Object.setPrototypeOf || ({__proto__: []} instanceof Array && function(d, b) {
      d.__proto__ = b;
    }) || function(d, b) {
      for (var p in b)
        if (b.hasOwnProperty(p))
          d[p] = b[p];
    };
    return function(d, b) {
      extendStatics(d, b);
      function __() {
        this.constructor = d;
      }
      d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
  })();
  var WanModeValues = require("lib/architecture/services/WanModeValues");
  var WanModeHelper = require("lib/architecture/services/WanModeHelper");
  var Q = require("js/bundled/q");
  var localization = require("lib/modemUI/localization");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("services");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var WanModeUiHelper = (function(_super) {
    __extends(WanModeUiHelper, _super);
    function WanModeUiHelper() {
      return _super !== null && _super.apply(this, arguments) || this;
    }
    WanModeUiHelper.prototype.getInterfaceTypeDescription = function(interfaceType, L10n) {
      if (L10n === void 0)
        L10n = localization.getTranslationsForLanguage();
      switch (interfaceType) {
        case WanModeValues.XMO_INTERFACE_TYPES.AUTO:
          return L10n.advanced.auto;
        case WanModeValues.XMO_INTERFACE_TYPES.ADSL:
          return L10n.one_of.ADSL;
        case WanModeValues.XMO_INTERFACE_TYPES.VDSL:
          return L10n.one_of.VDSL;
        case WanModeValues.XMO_INTERFACE_TYPES.FTTH:
          return L10n.one_of.wan_ethernet;
        case WanModeValues.XMO_INTERFACE_TYPES.SFP:
          return L10n.one_of.SFP;
        case WanModeValues.XMO_INTERFACE_TYPES.GPON:
          return L10n.one_of.GPON;
        case WanModeValues.XMO_INTERFACE_TYPES.XGSPON:
          return L10n.one_of.XGSPON;
        default:
          return interfaceType;
      }
    };
    WanModeUiHelper.prototype.getWanModeDetailDescription = function(wanModeDetail, L10n) {
      if (L10n === void 0)
        L10n = localization.getTranslationsForLanguage();
      switch (wanModeDetail) {
        case WanModeValues.XMO_WAN_MODES.ADSL:
          return L10n.one_of.ADSL;
        case WanModeValues.XMO_WAN_MODES.FTTH:
          return L10n.one_of.wan_ethernet;
        default:
          return wanModeDetail;
      }
    };
    WanModeUiHelper.prototype.getSensingModeCapabilityEnumValues = function(L10n) {
      var _this = this;
      return Q(void 0).then(function() {
        return _super.prototype.getSensingModeCapabilityEnumValues.call(_this);
      }).then(function(enumValues) {
        return enumValues.map(function(enumValue) {
          enumValue.description = _this.getInterfaceTypeDescription(enumValue.name, L10n);
          return enumValue;
        });
      }).fail(function(err) {
        errorConsole.error("Capability for sensing mode unavailable:", err);
        return Q.reject(err);
      });
    };
    WanModeUiHelper.prototype.isSensingTypeForUi = function(interfaceType) {
      return !WanModeValues.isInterfaceTypeNone(interfaceType);
    };
    WanModeUiHelper.prototype.getFilteredSensingTypes = function() {
      var _this = this;
      return Q(void 0).then(function() {
        return _this.getXmoSensingTypes();
      }).then(function(xmoSensingTypes) {
        return xmoSensingTypes.filter(function(interfaceType) {
          return _this.isSensingTypeForUi(interfaceType);
        });
      });
    };
    WanModeUiHelper.prototype.getFilteredSensingTypeEnumValuesForOneOfHelper = function(L10n) {
      var _this = this;
      return Q(void 0).then(function() {
        return _this.getSensingModeCapabilityEnumValues(L10n);
      }).then(function(enumValues) {
        return enumValues.filter(function(enumValue) {
          return _this.isSensingTypeForUi(enumValue.name);
        });
      });
    };
    return WanModeUiHelper;
  }(WanModeHelper));
  module.exports = WanModeUiHelper;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/modem/about", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/gatewayInfo", "lib/architecture/services/ServiceManager", "lib/architecture/features", "lib/architecture/supportedFeaturesProvider", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/modem/about", "lib/architecture/modemUI/models/gateway", "lib/architecture/modemUI/models/statsEthernet", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var gatewayInfo = require("lib/modemUI/gatewayInfo");
  var ServiceManager = require("lib/architecture/services/ServiceManager");
  var Features = require("lib/architecture/features");
  var supportedFeaturesProvider = require("lib/architecture/supportedFeaturesProvider").default;
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/modem/about");
  var gatewayModel = require("lib/architecture/modemUI/models/gateway");
  var statsEthernetModel = require("lib/architecture/modemUI/models/statsEthernet");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var context = {
    path: "advancedtools/about",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/advancedtools/modem/about"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "advancedtools"
    },
    loadContextData: function(contextData) {
      var deferred = new $.Deferred();
      var L10n = localization.getTranslationsForLanguage();
      var supportedFeatures = supportedFeaturesProvider.instance();
      gatewayModel.getSingle(gatewayModel.basicPrototype).then(function(gateway) {
        statsEthernetModel.get(statsEthernetModel.advancedPrototype, 1).then(function(statsEthernet) {
          const title = L10n.general_settings[gatewayInfo.getL10nKey()];
          const serviceManager = ServiceManager.getInstance();
          const voiceService = serviceManager.getVoiceService();
          const shouldShowModemLightDetails = !contextData.application.gateway.isHH4K && !contextData.application.gateway.isGigaHub && !contextData.application.gateway.isModel5697;
          const shouldShowFirmwareUpdateText = !contextData.application.gateway.isUBIG && !contextData.application.gateway.isHH4K && !contextData.application.gateway.isGigaHub && !contextData.application.gateway.isModel5697;
          ;
          deferred.resolve($.extend({}, contextData, {
            gateway: gateway,
            statsEthernet: statsEthernet,
            isFibeVoiceVisible: voiceService.isVisible(),
            isSFPEnabled: supportedFeatures[Features.SFP],
            isONTEnabled: supportedFeatures[Features.ONT],
            shouldShowModemLightDetails: shouldShowModemLightDetails,
            shouldShowFirmwareUpdateText: shouldShowFirmwareUpdateText,
            title: title
          }));
        }).fail(function(err) {
          errorConsole.error(err);
          console.log("Unable to retrieve ethernet info");
          deferred.reject(["Unable to retrieve ethernet info"]);
        });
      }).fail(function(err) {
        errorConsole.error(err);
        console.log("Unable to retrieve gateway info.");
        deferred.reject(["Unable to retrieve gateway info."]);
      });
      return deferred.promise();
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/lib/dns/DnsStateHelper", ["lib/architecture/modemUI/models/dns", "js/bundled/q", "lib/architecture/services/ServiceManager", "lib/architecture/modemUI/models/wirelessInternetBackup"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __assign = (this && this.__assign) || Object.assign || function(t) {
    for (var s,
        i = 1,
        n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s)
        if (Object.prototype.hasOwnProperty.call(s, p))
          t[p] = s[p];
    }
    return t;
  };
  var dnsRepository = require("lib/architecture/modemUI/models/dns");
  var Q = require("js/bundled/q");
  var ServiceManager = require("lib/architecture/services/ServiceManager");
  var wibModel = require("lib/architecture/modemUI/models/wirelessInternetBackup");
  var IPV4_STATIC_PRIMARY = 1;
  var IPV4_STATIC_SECONDARY = 2;
  var IPV4_AUTO_IPCP_PRIMARY = 3;
  var IPV4_AUTO_IPCP_SECONDARY = 4;
  var IPV4_AUTO_DHCP_PRIMARY = 9;
  var IPV4_AUTO_DHCP_SECONDARY = 10;
  var IPV6_AUTO_PRIMARY = 11;
  var IPV6_AUTO_SECONDARY = 12;
  var IPV4_DHCPV4_BACKUP_PRIMARY = 13;
  var IPV4_DHCPV4_BACKUP_SECONDARY = 14;
  var IPV6_DHCPV6_BACKUP_PRIMARY = 15;
  var IPV6_DHCPV6_BACKUP_SECONDARY = 16;
  var IPV4_STATIC_BACKUP_PRIMARY = 17;
  var IPV4_STATIC_BACKUP_SECONDARY = 18;
  var IPV4_STATIC_IDS = [IPV4_STATIC_PRIMARY, IPV4_STATIC_SECONDARY];
  var IPV4_IPCP_IDS = [IPV4_AUTO_IPCP_PRIMARY, IPV4_AUTO_IPCP_SECONDARY];
  var IPV4_DHCP_IDS = [IPV4_AUTO_DHCP_PRIMARY, IPV4_AUTO_DHCP_SECONDARY];
  var IPV4_AUTO_IDS = IPV4_IPCP_IDS.concat(IPV4_DHCP_IDS);
  var IPV4_ALL_IDS = IPV4_STATIC_IDS.concat(IPV4_AUTO_IDS);
  var IPV6_AUTO_IDS = [IPV6_AUTO_PRIMARY, IPV6_AUTO_SECONDARY];
  var IPV4_DHCP_BACKUP_IDS = [IPV4_DHCPV4_BACKUP_PRIMARY, IPV4_DHCPV4_BACKUP_SECONDARY];
  var IPV6_DHCP_BACKUP_IDS = [IPV6_DHCPV6_BACKUP_PRIMARY, IPV6_DHCPV6_BACKUP_SECONDARY];
  var IPV4_STATIC_BACKUP_IDS = [IPV4_STATIC_BACKUP_PRIMARY, IPV4_STATIC_BACKUP_SECONDARY];
  var BACKUP_AUTO_IDS = IPV4_DHCP_BACKUP_IDS.concat(IPV6_DHCP_BACKUP_IDS);
  var BACKUP_ALL_IDS = BACKUP_AUTO_IDS.concat(IPV4_STATIC_BACKUP_IDS);
  var ALL_IDS = IPV4_STATIC_IDS.concat(IPV4_AUTO_IDS, IPV6_AUTO_IDS);
  function isBackupWanMode() {
    return wibModel.getStatus().then(function(wibStatus) {
      if (!wibStatus) {
        return false;
      }
      var isBackupWanActive = wibStatus.BackupWanStatus === true || wibStatus.BackupWanStatus === "true";
      var isMainWanUp = wibStatus.MainWanStatus === true || wibStatus.MainWanStatus === "true";
      return isBackupWanActive && !isMainWanUp;
    })["catch"](function(err) {
      window.console.error("DnsStateHelper: Error checking WAN mode", err);
      return false;
    });
  }
  function useDhcpForAuto() {
    return !ServiceManager.getInstance().getInternetService().usesPpp();
  }
  function isManualId(uid) {
    return IPV4_STATIC_IDS.indexOf(uid) !== -1 || IPV4_STATIC_BACKUP_IDS.indexOf(uid) !== -1;
  }
  function isBackupId(uid) {
    return BACKUP_ALL_IDS.indexOf(uid) !== -1;
  }
  function getPrimaryAutoV4() {
    return useDhcpForAuto() ? IPV4_AUTO_DHCP_PRIMARY : IPV4_AUTO_IPCP_PRIMARY;
  }
  function getSecondaryAutoV4() {
    return useDhcpForAuto() ? IPV4_AUTO_DHCP_SECONDARY : IPV4_AUTO_IPCP_SECONDARY;
  }
  var DnsStateHelper = (function() {
    function DnsStateHelper() {
      this.isManual = false;
      this.hostNames = "";
      this.primaryManualServer = "";
      this.secondaryManualServer = "";
      this.primaryAutoServer = "";
      this.secondaryAutoServer = "";
      this.primaryAutoServerV6 = "";
      this.secondaryAutoServerV6 = "";
    }
    DnsStateHelper.prototype.fetchDnsEntry = function(uid) {
      return dnsRepository.get(dnsRepository.fullPrototype, uid);
    };
    DnsStateHelper.prototype.saveDnsEntry = function(entry) {
      return dnsRepository.update(entry)["catch"](function(err) {
        err.uid = entry.uid;
        return Q.reject(err);
      });
    };
    DnsStateHelper.prototype.clearState = function() {
      this.isManual = false;
      this.hostNames = "";
      this.primaryManualServer = "";
      this.secondaryManualServer = "";
      this.primaryAutoServer = "";
      this.secondaryAutoServer = "";
      this.primaryAutoServerV6 = "";
      this.secondaryAutoServerV6 = "";
    };
    DnsStateHelper.prototype.addToState = function(_a) {
      var uid = _a.uid,
          serverName = _a.ip;
      var IPV4_PRIMARY_AUTO = getPrimaryAutoV4();
      var IPV4_SECONDARY_AUTO = getSecondaryAutoV4();
      switch (uid) {
        case IPV4_STATIC_PRIMARY:
        case IPV4_STATIC_BACKUP_PRIMARY:
          this.primaryManualServer = serverName;
          break;
        case IPV4_STATIC_SECONDARY:
        case IPV4_STATIC_BACKUP_SECONDARY:
          this.secondaryManualServer = serverName;
          break;
        case IPV4_PRIMARY_AUTO:
        case IPV4_DHCPV4_BACKUP_PRIMARY:
          this.primaryAutoServer = serverName;
          break;
        case IPV4_SECONDARY_AUTO:
        case IPV4_DHCPV4_BACKUP_SECONDARY:
          this.secondaryAutoServer = serverName;
          break;
        case IPV6_AUTO_PRIMARY:
        case IPV6_DHCPV6_BACKUP_PRIMARY:
          this.primaryAutoServerV6 = serverName;
          break;
        case IPV6_AUTO_SECONDARY:
        case IPV6_DHCPV6_BACKUP_SECONDARY:
          this.secondaryAutoServerV6 = serverName;
          break;
      }
    };
    DnsStateHelper.prototype.getFromState = function(uid) {
      switch (uid) {
        case IPV4_STATIC_PRIMARY:
          return this.primaryManualServer;
        case IPV4_STATIC_SECONDARY:
          return this.secondaryManualServer;
      }
    };
    DnsStateHelper.prototype.loadState = function() {
      var _this = this;
      return Q(void 0).then(function() {
        return _this.clearState();
      }).then(function() {
        return isBackupWanMode();
      }).then(function(useBackupDns) {
        var idsToLoad = useBackupDns ? BACKUP_ALL_IDS : ALL_IDS;
        return Q.all(idsToLoad.map(function(uid) {
          return _this.fetchDnsEntry(uid);
        }));
      }).then(function(entries) {
        _this.hostNames = entries[0].hostname;
        entries.forEach(function(entry) {
          var isManualEntry = isManualId(entry.uid);
          _this.isManual = _this.isManual || (isManualEntry && entry.enable);
          _this.addToState(entry);
        });
      }).then(function() {
        return _this.extractRawState();
      });
    };
    DnsStateHelper.prototype.saveState = function() {
      var _this = this;
      return Q(void 0).then(function() {
        return isBackupWanMode();
      }).then(function(useBackupDns) {
        var entryUpdates = [];
        var mainWanIds = IPV4_ALL_IDS.concat(IPV6_AUTO_IDS);
        
        // ALWAYS update main WAN UIDs (1-12)
        mainWanIds.forEach(function(uid) {
          var isManualEntry = isManualId(uid);
          var enable = !useBackupDns && (_this.isManual === isManualEntry);
          var entity = {
            uid: uid,
            enable: enable
          };
          if (isManualEntry && _this.isManual) {
            var ip = _this.getFromState(uid);
            entity = __assign({}, entity, {
              ip: ip,
              hostname: _this.hostNames
            });
          }
          entryUpdates.push(entity);
        });
        
        // ALWAYS update backup WAN UIDs (13-18)
        BACKUP_ALL_IDS.forEach(function(uid) {
          var isManualEntry = isManualId(uid);
          var enable = useBackupDns && (_this.isManual === isManualEntry);
          var entity = {
            uid: uid,
            enable: enable
          };
          if (isManualEntry && _this.isManual) {
            var ip = _this.getFromState(uid === IPV4_STATIC_BACKUP_PRIMARY ? IPV4_STATIC_PRIMARY : IPV4_STATIC_SECONDARY);
            entity = __assign({}, entity, {
              ip: ip,
              hostname: _this.hostNames
            });
          }
          entryUpdates.push(entity);
        });
        
        return entryUpdates;
      }).then(function(entryUpdates) {
        return Q.all(entryUpdates.map(function(entry) {
          return _this.saveDnsEntry(entry);
        }));
      })["catch"](function(err) {
        window.console.error("Failed to save DNS state", err);
        return Q.reject(err);
      });
    };
    DnsStateHelper.prototype.extractRawState = function() {
      return {
        isManual: this.isManual,
        hostNames: this.hostNames,
        primaryManualServer: this.primaryManualServer,
        secondaryManualServer: this.secondaryManualServer,
        primaryAutoServer: this.primaryAutoServer,
        secondaryAutoServer: this.secondaryAutoServer,
        primaryAutoServerV6: this.primaryAutoServerV6,
        secondaryAutoServerV6: this.secondaryAutoServerV6
      };
    };
    DnsStateHelper.syncDnsForWanMode = function() {
      var useBackupDns = null;
      var isCurrentlyManual = false;
      return Q(void 0).then(function() {
        return isBackupWanMode();
      }).then(function(isBackup) {
        useBackupDns = isBackup;
        var fetchPromises = [];
        var mainWanIds = IPV4_ALL_IDS.concat(IPV6_AUTO_IDS);
        fetchPromises = mainWanIds.concat(BACKUP_ALL_IDS).map(function(uid) {
          return dnsRepository.get(dnsRepository.fullPrototype, uid);
        });
        return Q.all(fetchPromises);
      }).then(function(entries) {
        var static1 = entries.find(function(e) { return e.uid === IPV4_STATIC_PRIMARY; });
        var static2 = entries.find(function(e) { return e.uid === IPV4_STATIC_SECONDARY; });
        var backupStatic1 = entries.find(function(e) { return e.uid === IPV4_STATIC_BACKUP_PRIMARY; });
        var backupStatic2 = entries.find(function(e) { return e.uid === IPV4_STATIC_BACKUP_SECONDARY; });
        
        var mainHasStaticIPs = (static1 && static1.ip && static1.ip !== "") || 
                               (static2 && static2.ip && static2.ip !== "");
        var backupHasStaticIPs = (backupStatic1 && backupStatic1.ip && backupStatic1.ip !== "") || 
                                 (backupStatic2 && backupStatic2.ip && backupStatic2.ip !== "");
        
        isCurrentlyManual = mainHasStaticIPs || backupHasStaticIPs;
        
        var updatePromises = [];
        var mainWanIds = IPV4_ALL_IDS.concat(IPV6_AUTO_IDS);
        
        mainWanIds.forEach(function(uid) {
          var isManualEntry = isManualId(uid);
          var enable = !useBackupDns && (isCurrentlyManual === isManualEntry);
          updatePromises.push(dnsRepository.update({
            uid: uid,
            enable: enable
          }));
        });
        
        BACKUP_ALL_IDS.forEach(function(uid) {
          var isManualEntry = isManualId(uid);
          var enable = useBackupDns && (isCurrentlyManual === isManualEntry);
          updatePromises.push(dnsRepository.update({
            uid: uid,
            enable: enable
          }));
        });
        
        return Q.all(updatePromises);
      })["catch"](function(err) {
        window.console.error("DnsStateHelper: Failed to sync DNS for WAN mode", err);
        return Q.reject(err);
      });
    };
    return DnsStateHelper;
  }());
  module.exports = DnsStateHelper;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/notifications", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "app/desktop/views/layout/popup/inner-popup", "app/desktop/views/layout/popup/notifications", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  require("app/desktop/views/layout/popup/inner-popup");
  require("app/desktop/views/layout/popup/notifications");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var context = {
    path: "notifications",
    type: controller.CONTEXT_INNER_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/inner-popup",
        children: [{path: "layout/popup/notifications"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard"
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/accessdenied", ["lib/wrapper/jquery", "lib/modemUI/controller", "app/desktop/views/layout/popup/accessdenied", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  require("app/desktop/views/layout/popup/accessdenied");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var infoConsole = consoles.info;
  var context = {
    path: "accessdenied",
    type: controller.CONTEXT_PAGE,
    views: {layout: [{path: "layout/popup/accessdenied"}]}
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/modals/login", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/modalHelper", "lib/modemUI/backgroundOverlayHelper", "lib/modemUI/uiHelper", "app/lib/currentApplication", "lib/architecture/convert", "app/lib/login/passwordToggle", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  const $ = require("lib/wrapper/jquery");
  const controller = require("lib/modemUI/controller");
  const localization = require("lib/modemUI/localization");
  const modalHelper = require("lib/modemUI/modalHelper");
  const backgroundOverlayHelper = require("lib/modemUI/backgroundOverlayHelper");
  const uiHelper = require("lib/modemUI/uiHelper");
  const formHelper = uiHelper.form;
  const currentApplication = require("app/lib/currentApplication");
  const toJQueryPromise = require("lib/architecture/convert").toJQueryPromise;
  const bindPasswordToggleHandler = require("app/lib/login/passwordToggle").bindPasswordToggleHandler;
  const consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  const infoConsole = consoles.info;
  const view = {
    path: "layout/modals/login",
    parent: "#login-popup",
    alwaysReload: true
  };
  let targetPath = null;
  const MAIN_PAGE = "dashboard";
  const USERNAME = "admin";
  controller.registerView(view);
  view.getLoginButton = function() {
    return $("#loginButton");
  };
  view.getCloseButton = function() {
    return $("#closeLoginPopup");
  };
  view.getPasswordField = function() {
    return $("#password");
  };
  view.getLoginForm = function() {
    return $("form[name='login']");
  };
  view.getContainer = function() {
    return $("#login-popup");
  };
  view.handleCloseButtonClick = function() {
    view.getContainer().empty();
    backgroundOverlayHelper.removeOverlay(view.getContainer());
    currentApplication().goToPage(MAIN_PAGE);
  };
  view.handleLoginButtonClick = function(e) {
    e.preventDefault();
    view.getLoginButton().attr("disabled", true);
    const L10n = localization.getTranslationsForLanguage();
    const password = view.getPasswordField().val();
    const errorMap = {"admin-password": []};
    formHelper.clearAllFieldFormMessages();
    function showErrors(map) {
      formHelper.pushMappedFieldFormErrors(map);
    }
    if (false && !password) {
      errorMap["admin-password"].push(L10n.validation.empty_password);
      showErrors(errorMap);
      view.getLoginButton().removeAttr("disabled");
    } else {
      const appSession = currentApplication().session;
      if (targetPath) {
        appSession.loginDestination.updateDestination(targetPath);
      }
      appSession.login(USERNAME, password).then(function() {
        view.getContainer().empty();
        backgroundOverlayHelper.removeOverlay(view.getContainer());
        $("#headerActions").removeClass("guestUser").addClass("authenticatedUser");
        appSession.loginDestination.gotoDestinationOrRefresh();
      }).fail(function() {
        view.getPasswordField().val("");
        showErrors({"admin-password": [L10n.validation.bad_credentials]});
        view.getLoginButton().removeAttr("disabled");
      });
    }
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    backgroundOverlayHelper.showOverlay(view.getContainer());
    targetPath = data.contextData.targetPath;
    view.getCloseButton().click(view.handleCloseButtonClick);
    view.getLoginButton().click(view.handleLoginButtonClick);
    view.getLoginForm().submit(view.handleLoginButtonClick);
    bindPasswordToggleHandler();
    setTimeout(function() {
      view.getPasswordField().focus();
    }, 500);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/plume/PlumeHelper", ["js/bundled/q", "lib/architecture/features", "lib/architecture/supportedFeaturesProvider", "lib/architecture/modemUI/models/plume", "lib/architecture/plume/consoles"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var Q = require("js/bundled/q");
  var Features = require("lib/architecture/features");
  var supportedFeaturesProvider_1 = require("lib/architecture/supportedFeaturesProvider");
  var plumeRepository = require("lib/architecture/modemUI/models/plume");
  var consoles_1 = require("lib/architecture/plume/consoles");
  function checkPlumeEnabled() {
    return Q(void 0).then(function() {
      if (supportedFeaturesProvider_1["default"].testFeatures(Features.Plume)) {
        return plumeRepository.getSingle(plumeRepository.fullPrototype).then(function(data) {
          return data.isEnabled;
        }).fail(function(e) {
          consoles_1.errorConsole.error("Get plume state failed:", e);
          return false;
        });
      }
      consoles_1.warningConsole.warn("Plume not supported");
      return false;
    });
  }
  exports.checkPlumeEnabled = checkPlumeEnabled;
  function checkPlumeHasPods() {
    return Q(void 0).then(function() {
      if (supportedFeaturesProvider_1["default"].testFeatures(Features.Plume)) {
        return plumeRepository.getSingle(plumeRepository.fullPrototype).then(function(_a) {
          var hasPods = _a.hasPods;
          return hasPods;
        }).fail(function(e) {
          consoles_1.errorConsole.error("Get plume state failed:", e);
          return false;
        });
      }
      consoles_1.warningConsole.warn("Plume not supported");
      return false;
    });
  }
  exports.checkPlumeHasPods = checkPlumeHasPods;
  function updatePlumeEnabled(isEnabled) {
    return Q(void 0).then(function() {
      if (supportedFeaturesProvider_1["default"].testFeatures(Features.Plume)) {
        return plumeRepository.update({isEnabled: isEnabled}).fail(function(e) {
          consoles_1.errorConsole.error("Set plume state failed:", e);
          throw e;
        });
      }
      consoles_1.warningConsole.warn("Plume not supported");
      throw new Error("Plume not supported");
    });
  }
  exports.updatePlumeEnabled = updatePlumeEnabled;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/sitemap", ["lib/wrapper/jquery", "lib/modemUI/controller", "app/lib/popup/PopupHelper", "app/lib/currentApplication", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var currentApplication = require("app/lib/currentApplication");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/sitemap",
    parent: "#content"
  };
  var SITEMAP_URL = "sitemap";
  controller.registerView(view);
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCloseButtonClick = function(event) {
    view.popupHelper.redirect();
  };
  view.getLinks = function() {
    return $("#siteMap div[link], #siteMap li[link]");
  };
  view.handleLinkClick = function() {
    var $this = $(this);
    var link = $this.attr("link");
    currentApplication().goToPage(link, {previousUrl: SITEMAP_URL});
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.popupHelper = new PopupHelper(view, data);
    view.getCloseButton().unbind("click").click(view.handleCloseButtonClick);
    view.getLinks().click(view.handleLinkClick);
    var section = $("#advancedTools ul");
    var items = section.find("li");
    items.sort(function(first, second) {
      var firstValue = $(first).text(),
          secondValue = $(second).text();
      firstValue = firstValue.toLowerCase();
      secondValue = secondValue.toLowerCase();
      return firstValue.localeCompare(secondValue);
    });
    items.detach().appendTo(section);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/myusage/myusage", ["lib/wrapper/jquery", "npm:underscore@1.8.3", "app/lib/usage/UsageDateDropdownHelper", "lib/modemUI/controller", "lib/modemUI/modalHelper", "lib/modemUI/localization", "app/lib/activity/ActivityHelper", "lib/modemUI/modalHelper", "app/lib/popup/PopupHelper", "lib/modemUI/formatHelper", "lib/architecture/bandwidthUsage/BandwidthUsageHelper", "lib/architecture/bandwidthUsage/BandwidthUsageErrors", "lib/architecture/modemUI/models/bandwidthUsage", "lib/modemUI/debug", "lib/modemUI/template"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var _ = require("npm:underscore@1.8.3");
  var UsageDateDropdownHelper = require("app/lib/usage/UsageDateDropdownHelper");
  var controller = require("lib/modemUI/controller");
  var modalHelper = require("lib/modemUI/modalHelper");
  var localization = require("lib/modemUI/localization");
  var ActivityHelper = require("app/lib/activity/ActivityHelper");
  var ModalHelper = require("lib/modemUI/modalHelper");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var formatHelper = require("lib/modemUI/formatHelper");
  var BandwidthUsageHelper = require("lib/architecture/bandwidthUsage/BandwidthUsageHelper");
  var BandwidthUsageErrors = require("lib/architecture/bandwidthUsage/BandwidthUsageErrors");
  var bandwidthUsageModel = require("lib/architecture/modemUI/models/bandwidthUsage");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var Template = require("lib/modemUI/template");
  var view = {
    path: "layout/popup/myusage/myusage",
    parent: "#right-content"
  };
  controller.registerView(view);
  var L10n = null;
  var monthLabelKeys = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
  var CUSTOM = "custom";
  var DATE_FORMAT_STD = "YYYY-MM-DD";
  var DATE_FORMAT_API = "YYYYMMDD";
  var DATE_FORMAT_HEADER = "MM/DD/YYYY";
  var DATE_BLOCK_FROM = "#fromDateBlock";
  var DATE_BLOCK_TO = "#toDateBlock";
  var FILTER_DATE_YEAR = ".yearList";
  var FILTER_DATE_MONTH = ".monthList";
  var FILTER_DATE_DAY = ".dayList";
  var appContext = null;
  var fromPicker;
  var toPicker;
  var resetMinDate;
  var resetMaxDate;
  view.activityHandler = ActivityHelper.pageActivityHandler();
  view.startActivity = function() {
    view.activityHandler.startActivity();
  };
  view.stopActivity = function() {
    view.activityHandler.stopActivity();
  };
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCloseButtonClick = function(event) {
    view.popupHelper.redirect();
  };
  view.getDeviceUsageRecords = function() {
    return $("#deviceUsageRecords");
  };
  view.getFromPickerDate = function() {
    return $("#fromPickerDate");
  };
  view.getToPickerDate = function() {
    return $("#toPickerDate");
  };
  view.getFromDateBlock = function() {
    return $("#fromDateBlock");
  };
  view.getToDateBlock = function() {
    return $("#toDateBlock");
  };
  view.getChoosePeriodProfile = function() {
    return $("#choosePeriodProfile");
  };
  view.getDeviceUsageStartDateHeader = function() {
    return $("#deviceUsage #startDate");
  };
  view.getDeviceUsageEndDateHeader = function() {
    return $("#deviceUsage #endDate");
  };
  view.getCustomPeriodSection = function() {
    return $("#customPeriodSection");
  };
  view.getPeriodContainer = function() {
    return $("#periodContainer");
  };
  view.getFromMonth = function() {
    return $("#fromMonth");
  };
  view.getToMonth = function() {
    return $("#toMonth");
  };
  view.getSubmitDateRange = function() {
    return $("#submitDateRange");
  };
  view.handleChoosePeriodProfileChange = function() {
    var selectValue = $(this).val();
    if (selectValue == CUSTOM && view.getCustomPeriodSection().is(":hidden")) {
      view.getCustomPeriodSection().slideDown(400, function() {
        view.getPeriodContainer().attr("profile", selectValue);
      });
    } else if (selectValue != CUSTOM && view.getCustomPeriodSection().is(":visible")) {
      view.getCustomPeriodSection().slideUp(400, function() {
        view.getPeriodContainer().attr("profile", selectValue);
      });
    }
    if (selectValue != CUSTOM) {
      triggerProfile(view.getChoosePeriodProfile().find(":selected"));
    }
  };
  function findAssociatedDateBlock(element) {
    return $(element).closest(".formBlock").addBack(".formBlock");
  }
  function findAssociatedDatePicker(element) {
    var $block = findAssociatedDateBlock(element);
    if ($block.is("#fromDateBlock"))
      return fromPicker;
    if ($block.is("#toDateBlock"))
      return toPicker;
    warningConsole.warn("No picker associated with element: %o", element);
  }
  function findAssociatedDateInputs(element, filter) {
    filter = filter || "*";
    return findAssociatedDateBlock(element).find("select").filter(filter);
  }
  function mapAssociatedDateInputs(element) {
    var $inputs = findAssociatedDateInputs(element);
    return {
      year: $inputs.filter(FILTER_DATE_YEAR),
      month: $inputs.filter(FILTER_DATE_MONTH),
      day: $inputs.filter(FILTER_DATE_DAY)
    };
  }
  function extractAssociatedDateInputValues(element) {
    var inputs = mapAssociatedDateInputs(element);
    return {
      year: Number(inputs.year.val()),
      month: Number(inputs.month.val()),
      day: Number(inputs.day.val())
    };
  }
  function extractAssociatedYearSelection(element) {
    return findAssociatedDateInputs(element, FILTER_DATE_YEAR).val();
  }
  function extractAssociatedMonthSelection(element) {
    return findAssociatedDateInputs(element, FILTER_DATE_MONTH).val();
  }
  function extractAssociatedDaySelection(element) {
    return findAssociatedDateInputs(element, FILTER_DATE_DAY).val();
  }
  function extractMomentFromAssociatedDateBlock(element) {
    var values = extractAssociatedDateInputValues(element);
    return moment(values);
  }
  function pushFormDateToPicker(element) {
    console.log(toPicker, fromPicker, element);
    var picker = findAssociatedDatePicker(element);
    if (picker) {
      var newMoment = extractMomentFromAssociatedDateBlock(element);
      if (newMoment) {
        picker.setMoment(newMoment);
        return ;
      }
    }
    warningConsole.warn("Unable to push form date associated with element: %o", element);
  }
  function deriveMonthLabel(month) {
    var key = monthLabelKeys[month];
    return L10n.myUsage.months[key];
  }
  function updateOptions($list, options, selectedValue) {
    if (selectedValue === void 0)
      selectedValue = $list.val();
    $list.empty();
    _.each(options, function(option) {
      $("<option />").val(option.value).text(option.label).appendTo($list);
    });
    $list.val(selectedValue);
  }
  function updateYearList($list, helper, selectedYear) {
    var options = helper.generateYearOptions();
    updateOptions($list, options, selectedYear);
  }
  function updateMonthList($list, helper, selectedYear, selectedMonth) {
    if (selectedYear === void 0)
      selectedYear = extractAssociatedYearSelection($list);
    var options = helper.generateMonthOptions(selectedYear, deriveMonthLabel);
    updateOptions($list, options, selectedMonth);
  }
  function updateDayList($list, helper, selectedYear, selectedMonth, selectedDay) {
    if (selectedYear === void 0)
      selectedYear = extractAssociatedYearSelection($list);
    if (selectedMonth === void 0)
      selectedMonth = extractAssociatedMonthSelection($list);
    var options = helper.generateDayOptions(selectedMonth, selectedYear);
    updateOptions($list, options, selectedDay);
  }
  function pushMomentToForm(newMoment, element) {
    var picker = findAssociatedDatePicker(element);
    var minDate = moment(picker._o.minDate);
    var maxDate = moment(picker._o.maxDate);
    var inputs = mapAssociatedDateInputs(element);
    var helper = new UsageDateDropdownHelper().initMinDate(minDate.toDate()).initMaxDate(maxDate.toDate());
    updateYearList(inputs.year, helper, newMoment.year());
    updateMonthList(inputs.month, helper, void 0, newMoment.month());
    updateDayList(inputs.day, helper, void 0, void 0, newMoment.date());
  }
  function syncFormToPicker(element) {
    console.log(toPicker, fromPicker, element);
    var picker = findAssociatedDatePicker(element);
    var minDate = moment(picker._o.minDate);
    var maxDate = moment(picker._o.maxDate);
    var newMoment = picker.getMoment();
    var inputs = mapAssociatedDateInputs(element);
    var helper = new UsageDateDropdownHelper().initMinDate(minDate.toDate()).initMaxDate(maxDate.toDate());
    updateYearList(inputs.year, helper, newMoment.year());
    updateMonthList(inputs.month, helper, void 0, newMoment.month());
    updateDayList(inputs.day, helper, void 0, void 0, newMoment.date());
  }
  function syncFormOnYearChange(element) {
    var picker = findAssociatedDatePicker(element);
    var minDate = moment(picker._o.minDate);
    var maxDate = moment(picker._o.maxDate);
    var inputs = mapAssociatedDateInputs(element);
    var helper = new UsageDateDropdownHelper().initMinDate(minDate.toDate()).initMaxDate(maxDate.toDate());
    updateMonthList(inputs.month, helper);
    updateDayList(inputs.day, helper);
  }
  function syncFormOnMonthChange(element) {
    var picker = findAssociatedDatePicker(element);
    var minDate = moment(picker._o.minDate);
    var maxDate = moment(picker._o.maxDate);
    var inputs = mapAssociatedDateInputs(element);
    var helper = new UsageDateDropdownHelper().initMinDate(minDate.toDate()).initMaxDate(maxDate.toDate());
    updateDayList(inputs.day, helper);
  }
  view.handleCustomMonthChange = function() {
    syncFormOnMonthChange(this);
    pushFormDateToPicker(this);
  };
  view.handleCustomYearChange = function() {
    syncFormOnYearChange(this);
    syncFormOnMonthChange(this);
    pushFormDateToPicker(this);
  };
  view.handleCustomPeriodChange = function() {
    pushFormDateToPicker(this);
  };
  view.handleSubmitDateRangeClick = function(event) {
    event.preventDefault();
    getUsageRecordsForCurrentRange();
  };
  view.getClearAllButton = function() {
    return $("#btn-clearBandwidthUsage");
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    var currDate = moment(data.contextData.modemTime);
    var maxDate = moment(currDate);
    var minDate = moment(maxDate).subtract(3, "month").startOf("month");
    L10n = localization.getTranslationsForLanguage();
    view.popupHelper = new PopupHelper(view, data);
    view.getCloseButton().unbind("click").click(view.handleCloseButtonClick);
    appContext = data.appContext;
    var i18n = {
      previousMonth: null,
      nextMonth: null,
      months: [L10n.myUsage.months.january, L10n.myUsage.months.february, L10n.myUsage.months.march, L10n.myUsage.months.april, L10n.myUsage.months.may, L10n.myUsage.months.june, L10n.myUsage.months.july, L10n.myUsage.months.august, L10n.myUsage.months.september, L10n.myUsage.months.october, L10n.myUsage.months.november, L10n.myUsage.months.december],
      weekdays: [L10n.myUsage.days.sunday, L10n.myUsage.days.monday, L10n.myUsage.days.tuesday, L10n.myUsage.days.wednesday, L10n.myUsage.days.thursday, L10n.myUsage.days.friday, L10n.myUsage.days.saturday],
      weekdaysShort: [formatHelper.formatShortDayName3Letters(L10n.myUsage.days.sunday), formatHelper.formatShortDayName3Letters(L10n.myUsage.days.monday), formatHelper.formatShortDayName3Letters(L10n.myUsage.days.tuesday), formatHelper.formatShortDayName3Letters(L10n.myUsage.days.wednesday), formatHelper.formatShortDayName3Letters(L10n.myUsage.days.thursday), formatHelper.formatShortDayName3Letters(L10n.myUsage.days.friday), formatHelper.formatShortDayName3Letters(L10n.myUsage.days.saturday)]
    };
    resetMinDate = minDate.toDate();
    resetMaxDate = maxDate.toDate();
    fromPicker = view.getFromPickerDate().pikaday({
      firstDay: 0,
      trigger: $("#fromDatePicker")[0],
      minDate: minDate.toDate(),
      maxDate: maxDate.toDate(),
      i18n: i18n,
      onSelect: function() {
        syncFormToPicker(DATE_BLOCK_FROM);
        toPicker.setMinDate(this.getDate());
        syncFormToPicker(DATE_BLOCK_TO);
      }
    }).data("pikaday");
    toPicker = view.getToPickerDate().pikaday({
      firstDay: 0,
      trigger: $("#toDatePicker")[0],
      minDate: minDate.toDate(),
      maxDate: maxDate.toDate(),
      i18n: i18n,
      onSelect: function() {
        syncFormToPicker(DATE_BLOCK_TO);
        fromPicker.setMaxDate(this.getDate());
        syncFormToPicker(DATE_BLOCK_FROM);
      }
    }).data("pikaday");
    view.getChoosePeriodProfile().change(view.handleChoosePeriodProfileChange);
    view.getCustomPeriodSection().find(".monthList").change(view.handleCustomMonthChange);
    view.getCustomPeriodSection().find(".yearList").change(view.handleCustomYearChange);
    view.getCustomPeriodSection().find(".dayList").change(view.handleCustomPeriodChange);
    view.getSubmitDateRange().click(view.handleSubmitDateRangeClick);
    var today = moment(currDate);
    var profileToDate = moment(today).format(DATE_FORMAT_STD);
    view.getChoosePeriodProfile().find("[value='today']").attr("toDate", profileToDate).attr("fromDate", profileToDate);
    var currentWeek = extractBeginEndWeek(moment(today));
    view.getChoosePeriodProfile().find("[value='this_week']").attr("toDate", profileToDate).attr("fromDate", currentWeek.sunday);
    var lastWeek = extractBeginEndWeek(moment(today).subtract(7, "days"));
    view.getChoosePeriodProfile().find("[value='last_week']").attr("toDate", lastWeek.saturday).attr("fromDate", lastWeek.sunday);
    var SevenDaysAgoFromDate = moment(today).subtract(6, "days").format(DATE_FORMAT_STD);
    view.getChoosePeriodProfile().find("[value='last_7']").attr("toDate", profileToDate).attr("fromDate", SevenDaysAgoFromDate);
    var thirtyDaysAgoFromDate = moment(today).subtract(29, "days").format(DATE_FORMAT_STD);
    view.getChoosePeriodProfile().find("[value='past_30_days']").attr("toDate", profileToDate).attr("fromDate", thirtyDaysAgoFromDate);
    var lastMonth = extractBegindEndMonth(moment(today).subtract(1, "month"));
    view.getChoosePeriodProfile().find("[value='1_month_ago']").attr("toDate", lastMonth.lastDay).attr("fromDate", lastMonth.firstDay);
    var twoMonthsAgo = extractBegindEndMonth(moment(today).subtract(2, "month"));
    view.getChoosePeriodProfile().find("[value='2_month_ago']").attr("toDate", twoMonthsAgo.lastDay).attr("fromDate", twoMonthsAgo.firstDay);
    var threeMonthsAgo = extractBegindEndMonth(moment(today).subtract(3, "month"));
    view.getChoosePeriodProfile().find("[value='3_month_ago']").attr("toDate", threeMonthsAgo.lastDay).attr("fromDate", threeMonthsAgo.firstDay);
    var past30DaysProfile = view.getChoosePeriodProfile().find("[value='past_30_days']");
    past30DaysProfile.prop("selected", true);
    triggerProfile(past30DaysProfile);
    view.getClearAllButton().click(function() {
      modalHelper.modalConfirm([L10n.myUsage.confirm_clear_bw], function() {
        view.startActivity();
        bandwidthUsageModel.rpcClearBandwidthUsage().then(function(data) {
          console.log("Bandwidth Usage RPC ran successfully. Response:");
          console.log(data);
          view.stopActivity();
          ModalHelper.modalSuccessError(L10n.myUsage.clear_success, ModalHelper.TYPES.SUCCESS);
        }).fail(function(err) {
          console.log("Clear bandwidth usage failed. Error:");
          console.log(err);
          view.stopActivity();
          ModalHelper.modalSuccessError(L10n.myUsage.clear_fail, ModalHelper.TYPES.ERROR);
        });
      }, function() {});
    });
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  function getAppContext() {
    return appContext;
  }
  function extractFromMoment() {
    return fromPicker.getMoment().startOf("day");
  }
  function extractToMoment() {
    return toPicker.getMoment().endOf("day");
  }
  function extractFromDate(format) {
    format = format || DATE_FORMAT_STD;
    return extractFromMoment().format(format);
  }
  function extractToDate(format) {
    format = format || DATE_FORMAT_STD;
    return extractToMoment().format(format);
  }
  function resetMinMax() {
    fromPicker.setMaxDate(resetMaxDate);
    toPicker.setMinDate(resetMinDate);
  }
  function pushFromDate(date) {
    var fromMoment = moment(date);
    return fromPicker.setMoment(fromMoment);
  }
  function pushToDate(date) {
    var toMoment = moment(date);
    return toPicker.setMoment(toMoment);
  }
  function checkFromAndToDates() {
    if (fromPicker && toPicker) {
      var fromMoment = extractFromMoment();
      var toMoment = extractToMoment();
      if (fromMoment > toMoment) {
        warningConsole.warn("Date range mismatch %s > %s... swapping the order", fromMoment.toString(), toMoment.toString());
        pushFromDate(toMoment);
        pushToDate(fromMoment);
      }
    } else {
      warningConsole.warn("Date pickers are ininitialized");
    }
  }
  function triggerProfile($option) {
    var profileFromDate = $option.attr("fromDate");
    var profileToDate = $option.attr("toDate");
    resetMinMax();
    pushToDate(profileToDate);
    pushFromDate(profileFromDate);
    checkFromAndToDates();
    getUsageRecordsForCurrentRange();
  }
  function getUsageRecordsForCurrentRange() {
    var newFromDate = extractFromDate(DATE_FORMAT_API);
    var newToDate = extractToDate(DATE_FORMAT_API);
    var newFromHeaderDate = extractFromDate(DATE_FORMAT_HEADER);
    var newToHeaderDate = extractToDate(DATE_FORMAT_HEADER);
    view.getDeviceUsageStartDateHeader().text(newFromHeaderDate);
    view.getDeviceUsageEndDateHeader().text(newToHeaderDate);
    view.startActivity();
    BandwidthUsageHelper.generateUsageData({
      startDate: newFromDate,
      endDate: newToDate
    }).then(function(data) {
      buildUsageRecords(data);
      view.stopActivity();
    }).fail(function(err) {
      var L10n = localization.getTranslationsForLanguage();
      view.stopActivity();
      switch (err.code) {
        case BandwidthUsageErrors.NO_LINES:
          modalHelper.modalSuccessError([L10n.validation.data_retrieve_failed], modalHelper.TYPES.ERROR);
          break;
        case BandwidthUsageErrors.RETRIEVE_DATA_ERROR:
          errorConsole.error("Data error:", err);
          modalHelper.modalSuccessError([L10n.validation.bw_usage_no_data], modalHelper.TYPES.ERROR);
          clearUsageRecords();
          break;
        case BandwidthUsageErrors.PARSE_FAILURE:
          modalHelper.modalSuccessError([L10n.validation.bw_usage_parse_failure], modalHelper.TYPES.ERROR);
          break;
        default:
          errorConsole.error("Unexpected error:", err);
      }
    });
  }
  function clearUsageRecords() {
    view.getDeviceUsageRecords().empty();
  }
  function buildUsageRecords(data) {
    clearUsageRecords();
    var totalUsage = data.totalUsage;
    var lineObjects = data.lines;
    var total = parseInt(totalUsage.upstream) + parseInt(totalUsage.downstream);
    $.each(lineObjects, function(i, line) {
      var totalPercentage = (parseInt(line.upstreamUsage) + parseInt(line.downstreamUsage)) / total * 100;
      var upstreamPercentage = parseInt(line.upstreamUsage) / parseInt(total) * 100;
      var downstreamPercentage = parseInt(line.downstreamUsage) / parseInt(total) * 100;
      if (isNaN(totalPercentage))
        totalPercentage = 0;
      if (isNaN(upstreamPercentage))
        upstreamPercentage = 0;
      if (isNaN(downstreamPercentage))
        downstreamPercentage = 0;
      totalPercentage = totalPercentage.toFixed(2);
      upstreamPercentage = upstreamPercentage.toFixed(2);
      downstreamPercentage = downstreamPercentage.toFixed(2);
      if (typeof line.icon === "undefined") {
        line.icon = "unknownDevice";
      }
      if (typeof line.uid === "undefined") {
        line.uid = "";
      }
      var $newRecord = $('<tr deviceId="' + line.uid + '">\
		<td class="colIcon">\
		<div class="deviceIconSolid ' + line.icon + '"></div>\
		</td>\
		<td class="colName" title="' + line.name + '">' + line.name + '</td>\
		<td class="colMeter">\
		<div class="meterContainer">\
		<div class="meterBG">\
		<div class="meterFG meterUploadFG"></div>\
		<div class="meterFG meterDownloadFG"></div>\
		</div>\
		<div class="usageInfo">\
		<span class="upload"><span class="uploadValue">' + formatHelper.formatDecimalsWithCommas(upstreamPercentage) + "</span>" + formatHelper.localizedPercentage() + "&#032;" + L10n.myUsage.upload + '</span> |\
		<span class="download"><span class="downloadValue">' + formatHelper.formatDecimalsWithCommas(downstreamPercentage) + "</span>" + formatHelper.localizedPercentage() + "&#032;" + L10n.myUsage.download + '</span>\
		</div>\
		</div>\
		</td>\
		<td class="colPercentage">\
		<span class="percentValue">' + formatHelper.formatDecimalsWithCommas(totalPercentage) + "</span>" + formatHelper.localizedPercentage() + "\
		</td>\
		</tr>");
      $newRecord.find(".meterUploadFG, .meterDownloadFG").css("width", "0%");
      $newRecord.find(".meterDownloadFG").css("left", upstreamPercentage + "%");
      $newRecord.data("transferAmount", {
        upload: upstreamPercentage,
        download: downstreamPercentage
      });
      view.getDeviceUsageRecords().append($newRecord);
    });
    view.getDeviceUsageRecords().find("tr").each(function() {
      var uploadValue = $(this).data("transferAmount").upload;
      var downloadValue = $(this).data("transferAmount").download;
      animateTransferLevels($(this), uploadValue, downloadValue);
    });
  }
  function animateTransferLevels($record, upload, download) {
    $record.find(".meterUploadFG").animate({width: upload + "%"}, 200, function() {
      $record.find(".meterDownloadFG").animate({width: download + "%"}, 200);
    });
  }
  function extractBeginEndWeek(date) {
    return {
      saturday: moment(date).day("Saturday").format(DATE_FORMAT_STD),
      sunday: moment(date).day("Sunday").format(DATE_FORMAT_STD)
    };
  }
  function extractBegindEndMonth(month) {
    return {
      firstDay: moment(month).startOf("month").format(DATE_FORMAT_STD),
      lastDay: moment(month).endOf("month").format(DATE_FORMAT_STD)
    };
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/modempreferences", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "lib/architecture/convert", "lib/architecture/dataHelper/XmoUserTest", "lib/modemUI/utilities", "app/lib/user/UserUiHelper", "lib/architecture/features", "lib/architecture/supportedFeaturesProvider", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/modempreferences/modempreferences", "lib/architecture/modemUI/models/gateway", "lib/architecture/modemUI/models/user", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var convert = require("lib/architecture/convert");
  var XmoUserTest = require("lib/architecture/dataHelper/XmoUserTest");
  var utilities = require("lib/modemUI/utilities");
  var UserUiHelper = require("app/lib/user/UserUiHelper");
  var userHelper = new UserUiHelper();
  var Features = require("lib/architecture/features");
  var supportedFeaturesProvider = require("lib/architecture/supportedFeaturesProvider").default;
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/modempreferences/modempreferences");
  var gatewayModel = require("lib/architecture/modemUI/models/gateway");
  var userModel = require("lib/architecture/modemUI/models/user");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var context = {
    path: "modempreferences",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/modempreferences/modempreferences"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "dashboard"
    },
    loadContextData: function(contextData) {
      var groupDeferredResults = new $.Deferred();
      var L10n = localization.getTranslationsForLanguage();
      var resultList = {
        gateway: {},
        user: {}
      };
      var promiseList = [];
      var p;
      p = convert.toJQueryPromise(gatewayModel.getSingle(gatewayModel.settingsPrototype)).done(function(settings) {
        resultList.gateway = settings;
      }).fail(function(e) {
        console.log("Unable to retrieve gateway info.");
      });
      promiseList.push(p);
      p = convert.toJQueryPromise(userModel.get(userModel.passwordUpdatePrototype, userModel.ADMIN_USER_ID)).done(function(data) {
        resultList.user = data;
      }).fail(function(e) {
        errorConsole.log(e);
        console.log("Unable to retrieve the user info");
      });
      promiseList.push(p);
      $.when.apply(this, promiseList).then(function() {
        groupDeferredResults.resolve($.extend({}, contextData, {
          gateway: resultList.gateway,
          user: resultList.user,
          title: L10n.modemPreferences.title,
          hasScreenDisplay: supportedFeaturesProvider.testFeatures(Features.DisplayScreen)
        }));
      });
      return groupDeferredResults.promise();
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.saveAdminCredentials = function(settings, adminCredential) {
    var d = utilities.genDeferred();
    save(settings, adminCredential).done(function() {
      gatewayModel.getSingle(gatewayModel.settingsPrototype).then(function(settings) {
        userModel.get(userModel.passwordUpdatePrototype, userModel.ADMIN_USER_ID).then(function(user) {
          d.resolve({
            gateway: settings,
            user: user
          });
        }).fail(function(err) {
          d.reject(err);
        });
      }).fail(function(err) {
        d.reject(err);
      });
    }).fail(function(err) {
      d.reject(err);
    });
    return d.promise();
  };
  function validate(settings, adminCredential) {
    var validationDeferred = utilities.genDeferred();
    var errors = [];
    var validatePromiseList = [];
    function treatValidationError(err) {
      errors.push($.extend({}, err, {code: utilities.errors.VALIDATION_ERROR}));
    }
    if (adminCredential) {
      var adminCredentialPromise = utilities.genDeferred();
      validatePromiseList.push(adminCredentialPromise.promise());
      userHelper.validateAdminCredentials(adminCredential).then(function() {
        adminCredentialPromise.resolve();
      }).fail(function(err) {
        treatValidationError(err);
        adminCredentialPromise.resolve();
      });
    }
    var settingsPromise = utilities.genDeferred();
    validatePromiseList.push(settingsPromise.promise());
    gatewayModel.validate(settings).then(function() {
      settingsPromise.resolve();
    }).fail(function(err) {
      treatValidationError(err);
      settingsPromise.resolve();
    });
    $.when.apply(undefined, validatePromiseList).then(function() {
      if (errors.length == 0) {
        validationDeferred.resolve();
      } else {
        validationDeferred.reject(errors);
      }
    });
    return validationDeferred.promise();
  }
  function save(settings, adminCredential) {
    var saveDeferred = utilities.genDeferred();
    function saveError(err) {
      errorConsole.log(err);
      saveDeferred.reject($.extend({}, err, {code: utilities.errors.SAVE_ERROR}));
    }
    validate(settings, adminCredential).done(function() {
      if (adminCredential == null) {
        gatewayModel.update(settings).then(function() {
          saveDeferred.resolve();
        }).fail(function(err) {
          errorConsole.error("Error %O", err);
          saveError(arguments);
        });
      } else {
        if (XmoUserTest.isGuestUser()) {
          adminCredential.uid = userModel.GUEST_USER_ID;
        } else {
          adminCredential.uid = userModel.ADMIN_USER_ID;
        }
        var savePromiseList = [];
        savePromiseList.push(convert.toJQueryPromise(userModel.update(adminCredential)));
        savePromiseList.push(convert.toJQueryPromise(gatewayModel.update(settings)));
        $.when(this, savePromiseList).done(function() {
          var newPassword = adminCredential.newPassword;
          var oldPassword = adminCredential.currentPassword;
          userModel.updatePassword(oldPassword, newPassword).then(function() {
            saveDeferred.resolve();
          }).fail(function(err) {
            errorConsole.error("Error %O", err);
            saveDeferred.reject($.extend({}, err, {code: utilities.errors.SAVE_INCOMPLETE}));
          });
        }).fail(saveError);
      }
    }).fail(function(err) {
      saveDeferred.reject(err);
    });
    return saveDeferred.promise();
  }
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/managewifi/bindGuestToggle", ["app/lib/ui/OnOffToggle", "app/lib/wifi/common/form/Overlay", "app/lib/wifi/desktop/managewifi/formState"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var OnOffToggle_1 = require("app/lib/ui/OnOffToggle");
  var Overlay_1 = require("app/lib/wifi/common/form/Overlay");
  var formState_1 = require("app/lib/wifi/desktop/managewifi/formState");
  var GuestToggleSelector = "#guest-toggle";
  var GuestSettingsSelector = "[data-tab='guest'] .wireless-panel-content";
  exports.bindGuestToggle = function(isGuestEnabled) {
    var guestToggle = initToggle(isGuestEnabled);
    guestToggle.on("toggle", handleGuestStateToggle);
    guestToggle.on("error", function(err) {
      return window.console.error("Plume Toggle Error:", err);
    });
  };
  var initToggle = function(isGuestEnabled) {
    var guestToggle = new OnOffToggle_1.OnOffToggle(GuestToggleSelector);
    guestToggle.setState(isGuestEnabled);
    return guestToggle;
  };
  var handleGuestStateToggle = function(newValue) {
    newValue ? enableGuest() : disableGuest();
  };
  var enableGuest = function() {
    formState_1.formState.guestEnabledState.setState(true);
    Overlay_1.removeOverlay(GuestSettingsSelector);
  };
  var disableGuest = function() {
    formState_1.formState.guestEnabledState.setState(false);
    Overlay_1.addOverlay(GuestSettingsSelector);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/managewifi/bindPlumeToggle", ["lib/architecture/localization/helper", "app/lib/ui/OnOffToggle", "app/lib/wifi/desktop/managewifi/formState", "lib/modemUI/modalHelper", "app/lib/localization/index"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var helper_1 = require("lib/architecture/localization/helper");
  var OnOffToggle_1 = require("app/lib/ui/OnOffToggle");
  var formState_1 = require("app/lib/wifi/desktop/managewifi/formState");
  var modalHelper = require("lib/modemUI/modalHelper");
  var index_1 = require("app/lib/localization/index");
  var PlumeToggleSelector = "#plume-toggle";
  var plumeToggle;
  exports.bindPlumeToggle = function() {
    plumeToggle = new OnOffToggle_1.OnOffToggle(PlumeToggleSelector).on("toggle", handlePlumeStateToggle).on("error", function(err) {
      return window.console.error("Plume Toggle Error:", err);
    });
  };
  var handlePlumeStateToggle = function(newValue) {
    newValue ? handlePlumeEnabled() : handlePlumeDisabled();
  };
  var handlePlumeEnabled = function() {
    var enableState = getEnableState();
    var messages = generateEnableMessages(enableState);
    var enable = function() {
      return enablePlume(enableState);
    };
    if (messages.length) {
      confirm(messages, enable, cancelPlumeEnable);
    } else {
      enable();
    }
  };
  var getEnableState = function() {
    return ({
      isSecurityModeUpdate: isSecurityModeUpdate(),
      isMerge: isMerge(),
      isEmptyPassword: isEmptyPassword()
    });
  };
  var isSecurityModeUpdate = function() {
    return false;
  };
  var isMerge = function() {
    return false;
  };
  var isEmptyPassword = function() {
    return false;
  };
  var generateEnableMessages = function(_enableState) {
    return [];
  };
  var enablePlume = function(enableState) {
    updateNetworkSettingsOnPlumeEnable(enableState);
    formState_1.formState.plumeEnabledState.setState(true);
  };
  var updateNetworkSettingsOnPlumeEnable = function(_enableState) {};
  var cancelPlumeEnable = function() {
    plumeToggle.syncState(false);
  };
  var handlePlumeDisabled = function() {
    confirm(generateDisableMessages(), disablePlume, cancelPlumeDisable);
  };
  var generateDisableMessages = function() {
    return ([index_1.injectModemName(helper_1.translate("manageWiFi.plume.disable_messages.general")), helper_1.translate("manageWiFi.plume.disable_messages.postamble")]);
  };
  var disablePlume = function() {
    restoreNetworkSettingsOnPlumeDisable();
    formState_1.formState.plumeEnabledState.setState(false);
  };
  var restoreNetworkSettingsOnPlumeDisable = function() {};
  var cancelPlumeDisable = function() {
    plumeToggle.syncState(true);
  };
  var modalOptions = {
    extraClass: "plume-confirm",
    preventHtmlEscaping: true
  };
  var confirm = function(messages, handleConfirm, handleCancel) {
    modalHelper.modalConfirm(messages, handleConfirm, handleCancel, modalOptions);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/form-new/groupNetworkUpdates", ["app/lib/wifi/settings/primaryFilterFactory", "app/lib/wifi/settings/guestFilterFactory"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var primaryFilterFactory_1 = require("app/lib/wifi/settings/primaryFilterFactory");
  var guestFilterFactory_1 = require("app/lib/wifi/settings/guestFilterFactory");
  exports.groupNetworkUpdates = function(list) {
    return {
      primaryList: list.filter(primaryFilterFactory_1.primaryFilterFactory()),
      guestList: list.filter(guestFilterFactory_1.guestFilterFactory())
    };
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/settings/AdvancedNetworkSettings", ["app/lib/wifi/form/ChannelBandwidthOptions", "app/lib/wifi/settings/BasicNetworkSettings", "app/lib/wifi/settings/getOptionsForChannel"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __assign = (this && this.__assign) || Object.assign || function(t) {
    for (var s,
        i = 1,
        n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s)
        if (Object.prototype.hasOwnProperty.call(s, p))
          t[p] = s[p];
    }
    return t;
  };
  exports.__esModule = true;
  var ChannelBandwidthOptions_1 = require("app/lib/wifi/form/ChannelBandwidthOptions");
  var BasicNetworkSettings_1 = require("app/lib/wifi/settings/BasicNetworkSettings");
  var getOptionsForChannel_1 = require("app/lib/wifi/settings/getOptionsForChannel");
  exports.NetworkChannelAuto = "AUTO";
  exports.advancedSettingsPrototype = __assign({}, BasicNetworkSettings_1.basicSettingsPrototype, {
    networkChannel: null,
    networkChannelAuto: null,
    availableChannels: null,
    networkChannelBandwidth: null,
    transmitPower: null
  });
  exports.advancedSettingsFromNetworkDetails = function(details, capability) {
    var uid = details.uid,
        _a = details.networkChannel,
        networkChannel = _a === void 0 ? "" : _a,
        _b = details.networkChannelAuto,
        networkChannelAuto = _b === void 0 ? false : _b,
        _c = details.availableChannels,
        availableChannels = _c === void 0 ? "" : _c,
        _d = details.networkChannelBandwidth,
        networkChannelBandwidth = _d === void 0 ? "" : _d,
        _e = details.transmitPower,
        transmitPower = _e === void 0 ? "" : _e;
    return __assign({}, BasicNetworkSettings_1.basicSettingsFromNetworkDetails(details), {
      currentChannel: networkChannelAuto ? networkChannel : "",
      selectedChannel: networkChannelAuto ? exports.NetworkChannelAuto : networkChannel,
      channelOptions: getOptionsForChannel_1.getOptionsForChannel(availableChannels),
      availableChannels: availableChannels,
      channelBandwidth: networkChannelBandwidth,
      channelBandwidthOptions: ChannelBandwidthOptions_1.getOptionsForNetworkId(uid),
      transmitPower: "" + transmitPower,
      capability: capability
    });
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/advancedsettings/bindCommonSsidCheckbox", ["app/lib/wifi/common/form/bindFormInputs", "app/lib/wifi/settings/enforcedClone/getManageablePrimarySsids", "app/lib/wifi/desktop/advancedsettings/bindAuthenticationInputs", "app/lib/wifi/desktop/advancedsettings/mergePrimarySsid", "app/lib/wifi/desktop/advancedsettings/SettingsPanel"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var bindFormInputs_1 = require("app/lib/wifi/common/form/bindFormInputs");
  var getManageablePrimarySsids_1 = require("app/lib/wifi/settings/enforcedClone/getManageablePrimarySsids");
  var bindAuthenticationInputs_1 = require("app/lib/wifi/desktop/advancedsettings/bindAuthenticationInputs");
  var mergePrimarySsid_1 = require("app/lib/wifi/desktop/advancedsettings/mergePrimarySsid");
  var SettingsPanel_1 = require("app/lib/wifi/desktop/advancedsettings/SettingsPanel");
  var CommonSsidCheckboxSelector = "#keep-common-ssid";
  exports.bindCommonSsidCheckbox = function() {
    var selector = CommonSsidCheckboxSelector;
    var $checkbox = useJQueryCheckbox(selector);
    var inputHandler = useCommonSsidToggleHandler(selector);
    inputHandler();
    $checkbox.on("input", inputHandler);
  };
  exports.isCommonSsidEnabled = function() {
    return isCheckboxEnabled(CommonSsidCheckboxSelector);
  };
  exports.triggerCommonSsidSync = function() {
    useJQueryCheckbox(CommonSsidCheckboxSelector).trigger("input");
  };
  var useCommonSsidToggleHandler = function(selector) {
    var managedNetworkIds = getManageablePrimarySsids_1.getManageablePrimarySsids();
    var enableHandler = useEnableHandler(managedNetworkIds);
    var disableHandler = useDisableHandler(managedNetworkIds);
    return function() {
      isCheckboxEnabled(selector) ? enableHandler() : disableHandler();
    };
  };
  var useEnableHandler = function(managedNetworkIds) {
    var $inputs = bindAuthenticationInputs_1.getAuthenticationInputs();
    var merge = mergePrimarySsid_1.mergePrimarySsid(managedNetworkIds);
    var syncToMain = useSyncToMain($inputs);
    return function() {
      var _a = merge(),
          main = _a.main,
          clones = _a.clones;
      removeAuthenticationOverlay(main);
      clones.forEach(exports.addAuthenticationOverlay);
      syncToMain(main);
    };
  };
  var useSyncToMain = function($inputs) {
    var push = bindAuthenticationInputs_1.usePushToCommonSsid($inputs);
    return function(main) {
      getAuthenticationInputsForUid(main).each(function(_index, target) {
        return push(target);
      });
    };
  };
  var getAuthenticationInputsForUid = function(uid) {
    return bindFormInputs_1.getFormInputs(getAuthenticationPanel(uid));
  };
  var useDisableHandler = function(managedNetworkIds) {
    return function() {
      managedNetworkIds.forEach(removeAuthenticationOverlay);
    };
  };
  var isCheckboxEnabled = function(selector) {
    return useJQueryCheckbox(selector).is(":checked");
  };
  var useJQueryCheckbox = function(selector) {
    return $(selector);
  };
  var getAuthenticationPanel = function(uid) {
    return $(SettingsPanel_1.getPanelSelector({
      uid: uid,
      panel: SettingsPanel_1.SettingsPanel.Authentication
    }));
  };
  exports.addAuthenticationOverlay = function(uid) {
    return SettingsPanel_1.addPanelOverlay({
      uid: uid,
      panel: SettingsPanel_1.SettingsPanel.Authentication
    });
  };
  var removeAuthenticationOverlay = function(uid) {
    return SettingsPanel_1.removePanelOverlay({
      uid: uid,
      panel: SettingsPanel_1.SettingsPanel.Authentication
    });
  };
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/networking/portforwarding", ["lib/wrapper/jquery", "js/bundled/q", "npm:underscore@1.8.3", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/oneOfHelper", "lib/modemUI/utilities", "lib/architecture/modemUI/models/portForwarding", "lib/architecture/modemUI/models/device", "lib/architecture/modemUI/models/deviceCustom", "lib/architecture/modemUI/models/accessDenied", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/networking/portforwarding", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var _ = require("npm:underscore@1.8.3");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var oneOfHelper = require("lib/modemUI/oneOfHelper");
  var utilities = require("lib/modemUI/utilities");
  var portForwardingModel = require("lib/architecture/modemUI/models/portForwarding");
  var deviceModel = require("lib/architecture/modemUI/models/device");
  var deviceCustomModel = require("lib/architecture/modemUI/models/deviceCustom");
  var accessDeniedModel = require("lib/architecture/modemUI/models/accessDenied");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/networking/portforwarding");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  function localizeCreator(rule) {
    const newCreator = localization.language.toLowerCase() === "fr" && rule.creator.toUpperCase() === "USER" ? "UTILISATEUR" : rule.creator;
    rule["creator"] = newCreator;
    return rule;
  }
  function createCreatorDisplayName(rule) {
    const creator = rule.creator.toUpperCase();
    let creatorLabel = creator;
    if (creator === "UPNP") {
      creatorLabel = "UPnP";
    } else if (creator === "USER") {
      creatorLabel = "User";
    } else if (creator === "UTILISATEUR") {
      creatorLabel = "Utilisateur";
    } else if (creator === "HIDDEN") {
      creatorLabel = "Hidden";
    }
    rule["creatorLabel"] = creatorLabel;
    return rule;
  }
  var context = {
    path: "advancedtools/portforwarding",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/advancedtools/networking/portforwarding"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "advancedtools"
    },
    loadContextData: function(contextData) {
      var L10n = localization.getTranslationsForLanguage();
      var groupDeferredResults = new $.Deferred();
      var portForwarding = {};
      var resultList = {
        protocols: null,
        modemLANIP: null
      };
      var promiseList = [];
      var p;
      p = portForwardingModel.find(portForwardingModel.advancedPrototype).then(function(data) {
        var cleanRules = portForwardingModel.filterOutDefaultDMZRule(data);
        var localizedRules = cleanRules.map(localizeCreator);
        var transformedRules = localizedRules.map(createCreatorDisplayName);
        portForwarding.rules = transformedRules;
      }).fail(function(err) {
        console.log("Unable to retrieve port forwarding rules: %o", err);
      });
      promiseList.push(p);
      p = deviceCustomModel.getCachedDeviceListing().then(function(data) {
        portForwarding.devices = _.filter(data.devices, function(device) {
          return device.interfaceType != deviceModel.HOST_INTERFACETYPE_USB && !device.isFibeTVReceiver;
        });
      }).fail(function(err) {
        console.log("Unable to retrieve devices: %o", err);
      });
      promiseList.push(p);
      p = portForwardingModel.getCapabilities({
        uid: 1,
        _protocol: null
      }, 1).then(function(data) {
        var processedProtocols = oneOfHelper.getFilteredValueListWithUIStrings(data._protocol["enum-values"], "portForwarding", "protocol");
        resultList.protocols = processedProtocols;
      }).fail(function(err) {
        console.log("Unable to retrieve capabilities for port forwarding: %o", err);
      });
      promiseList.push(p);
      p = accessDeniedModel.getSingle(accessDeniedModel.fullPrototype).then(function(data) {
        resultList.modemLANIP = data.modemIPAddress;
      }).fail(function(err) {
        console.log("Unable to retrieve accessDenied data: %o", err);
      });
      promiseList.push(p);
      Q.all(promiseList).then(function() {
        groupDeferredResults.resolve($.extend({}, contextData, {
          portForwarding: portForwardingModel.replaceDeviceName(portForwarding),
          modemLANIP: resultList.modemLANIP,
          protocols: resultList.protocols,
          title: L10n.networkSettings.portForwarding.title
        }));
      });
      return groupDeferredResults.promise();
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.validateRule = function(rule) {
    var d = utilities.genDeferred();
    portForwardingModel.validate(rule).then(function() {
      d.resolve();
    }).fail(function(err) {
      d.reject(err);
    });
    return d.promise();
  };
  context.saveRules = function(portForwarding) {
    var saveDeferred = utilities.genDeferred();
    var promiseList = [];
    var errors = [];
    if (portForwarding.editedRules.length == 0 && portForwarding.newRules.length == 0 && portForwarding.removedRules.length == 0) {
      saveDeferred.resolve();
    } else {
      if (portForwarding.editedRules.length > 0) {
        $.each(portForwarding.editedRules, function(index, rule) {
          var d = utilities.genDeferred();
          promiseList.push(d.promise());
          portForwardingModel.update(rule).then(function() {
            d.resolve();
          }).fail(function(err) {
            errorConsole.error("Update failed: %o, for rule %o", err, rule);
            errors.push(err);
            d.resolve();
          });
        });
      }
      if (portForwarding.newRules.length > 0) {
        $.each(portForwarding.newRules, function(index, rule) {
          var d = utilities.genDeferred();
          promiseList.push(d.promise());
          portForwardingModel.create(rule).then(function() {
            d.resolve();
          }).fail(function(err) {
            errorConsole.error("Create failed: %o, for rule %o", err, rule);
            errors.push(err);
            d.resolve();
          });
        });
      }
      if (portForwarding.removedRules.length > 0) {
        $.each(portForwarding.removedRules, function(index, rule) {
          var d = utilities.genDeferred();
          promiseList.push(d.promise());
          portForwardingModel.remove(rule.uid).then(function() {
            d.resolve();
          }).fail(function(err) {
            errorConsole.error("Remove failed: %o, for rule %o", err, rule);
            errors.push(err);
            d.resolve();
          });
        });
      }
      $.when.apply(undefined, promiseList).then(function() {
        if (errors.length > 0) {
          saveDeferred.reject(errors);
        } else {
          saveDeferred.resolve();
        }
      });
    }
    return saveDeferred.promise();
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/networking/ddns", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/utilities", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/networking/ddns", "lib/architecture/modemUI/models/dyndns", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var utilities = require("lib/modemUI/utilities");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/networking/ddns");
  var dyndnsModel = require("lib/architecture/modemUI/models/dyndns");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var context = {
    path: "advancedtools/ddns",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/advancedtools/networking/ddns"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "advancedtools"
    },
    loadContextData: function(contextData) {
      var deferred = new $.Deferred();
      var L10n = localization.getTranslationsForLanguage();
      dyndnsModel.getSingle(dyndnsModel.advancedPrototype).then(function(data) {
        data.provider = data.provider.match(/\'(.*?)\'/)[1];
        deferred.resolve($.extend({}, contextData, {
          title: L10n.networkSettings.ddns.title,
          ddns: data
        }));
      }).fail(function(err) {
        errorConsole.error(err);
        console.log("Unable to retrieve DDNS data.");
      });
      return deferred.promise();
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.saveDdns = function(ddns) {
    var saveDeferred = utilities.genDeferred();
    dyndnsModel.validate(ddns).then(function() {
      dyndnsModel.update(ddns).then(function() {
        dyndnsModel.getSingle(dyndnsModel.advancedPrototype).then(function(data) {
          data.provider = data.provider.match(/\'(.*?)\'/)[1];
          saveDeferred.resolve(data);
        });
      }).fail(function(err) {
        errorConsole.error("Save error %O", err);
        saveDeferred.reject({code: utilities.errors.SAVE_ERROR});
      });
    }).fail(function(err) {
      errorConsole.error("Validation error %O", err);
      saveDeferred.reject($.extend({}, err, {code: utilities.errors.VALIDATION_ERROR}));
    });
    return saveDeferred.promise();
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/ethernet/helper", ["lib/architecture/ethernet/consoles", "lib/architecture/features", "lib/architecture/modemUI/models/statsEthernet", "lib/architecture/supportedFeaturesProvider", "lib/architecture/ethernet/InterfaceIds", "app/lib/ethernet/CapabilitiesHelper", "js/bundled/q", "lib/architecture/wan/helper", "lib/architecture/wan/WanMode"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __assign = (this && this.__assign) || Object.assign || function(t) {
    for (var s,
        i = 1,
        n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s)
        if (Object.prototype.hasOwnProperty.call(s, p))
          t[p] = s[p];
    }
    return t;
  };
  var __rest = (this && this.__rest) || function(s, e) {
    var t = {};
    for (var p in s)
      if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
      for (var i = 0,
          p = Object.getOwnPropertySymbols(s); i < p.length; i++)
        if (e.indexOf(p[i]) < 0)
          t[p[i]] = s[p[i]];
    return t;
  };
  exports.__esModule = true;
  var consoles_1 = require("lib/architecture/ethernet/consoles");
  var Features = require("lib/architecture/features");
  var repo = require("lib/architecture/modemUI/models/statsEthernet");
  var supportedFeaturesProvider_1 = require("lib/architecture/supportedFeaturesProvider");
  var InterfaceIds_1 = require("lib/architecture/ethernet/InterfaceIds");
  var capabilitiesHelper = require("app/lib/ethernet/CapabilitiesHelper");
  var Q = require("js/bundled/q");
  var helper_1 = require("lib/architecture/wan/helper");
  var WanMode_1 = require("lib/architecture/wan/WanMode");
  exports.supportsEthernet10G = function() {
    return supportedFeaturesProvider_1["default"].testFeatures(Features.Ethernet10G);
  };
  exports.isInterfaceFor10G = function(uid) {
    return exports.supportsEthernet10G() && (uid === InterfaceIds_1.ETHERNETLAN10G || uid === InterfaceIds_1.ETHERNETWAN10G);
  };
  exports.isInterfaceFor2500 = function(uid) {
    return uid === 3 || uid === 4;
  };
  exports.fetchEthernetInterfaceDetails = function(uid) {
    return repo.get(repo.advancedPrototype, uid)["catch"](function(err) {
      consoles_1.errorConsole.error("Get interface stats failed:", {
        uid: uid,
        err: err
      });
      throw err;
    });
  };
  exports.fetchEthernetInterfaceCapabilities = function(uid) {
    return repo.getCapabilities(repo.advancedPrototype, uid)["catch"](function(err) {
      consoles_1.errorConsole.error("Get interface capabilities failed:", {
        uid: uid,
        err: err
      });
      throw err;
    });
  };
  exports.duplexOptionList = function(duplexCapabilities) {
    return capabilitiesHelper.duplexToOptionsList(duplexCapabilities);
  };
  exports.speedOptionList = function(uid) {
    if (exports.isInterfaceFor10G(uid))
      return capabilitiesHelper.speedOptionsList10G();
    if (supportedFeaturesProvider_1["default"].testFeatures(Features.Model5697) && exports.isInterfaceFor2500(uid))
      return capabilitiesHelper.speedOptionsList2500();
    return capabilitiesHelper.speedOptionsList();
  };
  exports.fetchInterfaceForEthernetForm = function(uid) {
    return Q.all([exports.fetchEthernetInterfaceDetails(uid), exports.fetchEthernetInterfaceCapabilities(uid)]).spread(function(data, capability) {
      var duplexCapabilities = exports.duplexOptionList(capability.duplex);
      var speedOptions = exports.speedOptionList(uid);
      return __assign({}, data, {
        duplexCapabilities: duplexCapabilities,
        speedOptions: speedOptions
      });
    });
  };
  exports.saveEthernetInterfaceDetails = function(data) {
    return repo.update(data)["catch"](function(err) {
      consoles_1.errorConsole.error("Save interface updates failed:", {
        data: data,
        err: err
      });
      throw err;
    });
  };
  exports.saveDetailsForInterface10G = function(details) {
    return Q.all([exports.saveEthernetInterfaceDetails(__assign({uid: InterfaceIds_1.ETHERNETLAN10G}, details)), exports.saveEthernetInterfaceDetails(__assign({uid: InterfaceIds_1.ETHERNETWAN10G}, details))]);
  };
  exports.saveInterfaceForEthernetForm = function(data) {
    var uid = data.uid,
        details = __rest(data, ["uid"]);
    return (exports.isInterfaceFor10G(uid) ? exports.saveDetailsForInterface10G(details) : exports.saveEthernetInterfaceDetails(data));
  };
  exports.fetchInterfaceStatisticsFor10G = function() {
    return Q.all([exports.fetchEthernetInterfaceDetails(InterfaceIds_1.ETHERNETLAN10G), exports.fetchEthernetInterfaceDetails(InterfaceIds_1.ETHERNETWAN10G), helper_1.fetchCurrentWanMode()]).spread(function(lan10G, wan10G, wanMode) {
      return wanMode === WanMode_1.WanMode.FTTH ? wan10G : lan10G;
    });
  };
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/wifi/statistics/NetworkStatistics", ["lib/architecture/modemUI/models/network", "lib/architecture/wifi/consoles", "lib/architecture/wifi/statistics/parseWirelessStatistics"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __assign = (this && this.__assign) || Object.assign || function(t) {
    for (var s,
        i = 1,
        n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s)
        if (Object.prototype.hasOwnProperty.call(s, p))
          t[p] = s[p];
    }
    return t;
  };
  exports.__esModule = true;
  var networkModel = require("lib/architecture/modemUI/models/network");
  var consoles_1 = require("lib/architecture/wifi/consoles");
  var parseWirelessStatistics_1 = require("lib/architecture/wifi/statistics/parseWirelessStatistics");
  var statsPrototype = networkModel.statsPrototype;
  exports.fetchNetworkStatistics = function(networkId) {
    return networkModel.get(statsPrototype, networkId).then(function(networkStats) {
      return __assign({}, networkStats, {processed: parseWirelessStatistics_1.parseWirelessStatistics(networkStats)});
    })["catch"](function(err) {
      consoles_1.errorConsole.error("Unable to fetch wireless stats for network " + networkId + ":", err);
    });
  };
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/tools/utilities", ["lib/wrapper/jquery", "js/bundled/q", "lib/modemUI/controller", "lib/modemUI/localization", "lib/architecture/services/ServiceManager", "lib/architecture/services/valueHelpers/ServiceStateHelper", "lib/modemUI/utilities", "lib/architecture/features", "lib/architecture/supportedFeaturesProvider", "lib/modemUI/dateTimeHelper", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/tools/utilities", "lib/architecture/modemUI/models/utilsNetper", "lib/architecture/modemUI/models/deviceCustom", "lib/architecture/modemUI/models/utilsNslookup", "lib/architecture/modemUI/models/utilsTraceroute", "lib/architecture/modemUI/models/utilsPing", "lib/architecture/modemUI/models/utilsNetinf", "lib/architecture/modemUI/models/ipv6", "lib/architecture/modemUI/models/statsHPNA", "lib/architecture/modemUI/models/fibeVoiceService", "lib/architecture/modemUI/models/fibeVoiceServiceTest", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var ServiceManager = require("lib/architecture/services/ServiceManager");
  var ServiceStateHelper = require("lib/architecture/services/valueHelpers/ServiceStateHelper");
  var utilities = require("lib/modemUI/utilities");
  var Features = require("lib/architecture/features");
  var supportedFeaturesProvider = require("lib/architecture/supportedFeaturesProvider").default;
  var dateTimeHelper = require("lib/modemUI/dateTimeHelper");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/tools/utilities");
  var utilsNetperModel = require("lib/architecture/modemUI/models/utilsNetper");
  var deviceCustomModel = require("lib/architecture/modemUI/models/deviceCustom");
  var utilsNslookupModel = require("lib/architecture/modemUI/models/utilsNslookup");
  var utilsTracerouteModel = require("lib/architecture/modemUI/models/utilsTraceroute");
  var utilsPingModel = require("lib/architecture/modemUI/models/utilsPing");
  var utilsNetinfModel = require("lib/architecture/modemUI/models/utilsNetinf");
  var ipv6Model = require("lib/architecture/modemUI/models/ipv6");
  var statsHPNAModel = require("lib/architecture/modemUI/models/statsHPNA");
  var fibeVoiceServiceModel = require("lib/architecture/modemUI/models/fibeVoiceService");
  var fibeVoiceServiceTestModel = require("lib/architecture/modemUI/models/fibeVoiceServiceTest");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var devicesByMAC = {};
  var VOIP_LINE_1 = fibeVoiceServiceTestModel.Line1;
  var VOIP_LINE_2 = fibeVoiceServiceTestModel.Line2;
  var context = {
    path: "advancedtools/utilities",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/advancedtools/tools/utilities"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "advancedtools"
    },
    loadContextData: function(contextData) {
      var groupDeferredResults = new $.Deferred();
      var L10n = localization.getTranslationsForLanguage();
      var resultList = {
        netper: {
          general: {},
          curNode: {},
          prevNodes: [],
          totals: {previous: {}},
          ip: null,
          localDevice: null
        },
        phones: {
          firstLine: {
            number: null,
            isStatusRequested: null
          },
          secondLine: {
            number: null,
            isStatusRequested: null
          }
        },
        netinf: {
          current: {},
          ip: null,
          localDevice: null
        },
        devices: {},
        isIPv6Enabled: false
      };
      var promiseList = [];
      var p;
      var supportedFeatures = supportedFeaturesProvider.instance();
      var serviceManager = ServiceManager.getInstance();
      var tvService = serviceManager.getTvService();
      var voiceService = serviceManager.getVoiceService();
      var tvStateHelper = new ServiceStateHelper(tvService.getState());
      var voiceStateHelper = new ServiceStateHelper(voiceService.getState());
      var isSubscribedToFibeTV = tvStateHelper.isEffectivelySubscribed();
      var isSubscribedToFibeVoice = voiceStateHelper.isEffectivelySubscribed();
      var hasHPNA = isSubscribedToFibeTV && supportedFeatures[Features.HPNA];
      if (hasHPNA) {
        p = statsHPNAModel.getSingleMacAddress(statsHPNAModel.macPrototype).then(function(data) {
          resultList.netper.localDevice = data.mac;
          resultList.netinf.localDevice = data.mac;
        }).fail(function() {
          console.log("Unable to retrieve MAC Addresss data.");
        });
        promiseList.push(p);
        p = utilsNetperModel.get(utilsNetperModel.advancedPrototype, 1).then(function(data) {
          resultList.netper.ip = data.localIP;
          resultList.netinf.ip = data.localIP;
        }).fail(function() {
          console.log("Unable to retrieve DHCP data.");
        });
        promiseList.push(p);
        p = utilsNetperModel.get(utilsNetperModel.advancedPrototype, 1).then(function(data) {
          resultList.netper.general = data;
        }).fail(function(err) {
          errorConsole.error("Unable to retrieve NETPER general data: %o", err);
        });
        promiseList.push(p);
        p = utilsNetperModel.findAssociatedDevices(utilsNetperModel.associatedDevicePrototype).then(function(data) {
          resultList.netper.aDevices = data;
        }).fail(function(err) {
          errorConsole.error("Unable to retrieve Associated Devices: %o", err);
        });
        promiseList.push(p);
        p = utilsNetinfModel.findPreviousTests(utilsNetinfModel.advancedPrototype).then(function(data) {
          resultList.netinf.previous = data;
        }).fail(function(e) {
          console.log("Unable to retrieve NETINF previous result: %o", e);
        });
        promiseList.push(p);
        p = utilsNetinfModel.getReferences().then(function() {}).fail(function(e) {
          console.log("Unable to retrieve NETINF References result: %o", e);
        });
        p = deviceCustomModel.hasHPNADevices().then(function(data) {
          resultList.hasConnectedHPNADevices = data;
        }).fail(function(e) {
          console.log("Unable to retrieve HPNA devices result: %o", e);
        });
        promiseList.push(p);
      }
      p = deviceCustomModel.getCachedDeviceListing().then(function(data) {
        resultList.devices = data.devices;
      }).fail(function() {
        console.log("Unable to retrieve devices.");
      });
      promiseList.push(p);
      p = ipv6Model.getSingle(ipv6Model.fullPrototype).then(function(data) {
        resultList.isIPv6Enabled = ipv6Model.isFullyEnabled(data);
      }).fail(function(err) {
        errorConsole.error("Failed to get IPv6 status %O", err);
      });
      promiseList.push(p);
      if (isSubscribedToFibeVoice) {
        p = fibeVoiceServiceModel.getLine1().then(function(line) {
          resultList.phones.firstLine.number = line.line1Number;
        }).fail(function() {
          console.log("Unable to retrieve VoIP line 1.");
        });
        promiseList.push(p);
        p = fibeVoiceServiceModel.getLine2().then(function(line) {
          resultList.phones.secondLine.number = line.line2Number;
        }).fail(function() {
          console.log("Unable to retrieve VoIP line 2.");
        });
        promiseList.push(p);
        p = fibeVoiceServiceTestModel.find().then(function(stateData) {
          resultList.phones.firstLine.isStatusRequested = fibeVoiceServiceTestModel.checkTestStateForLine(stateData, VOIP_LINE_1);
          resultList.phones.secondLine.isStatusRequested = fibeVoiceServiceTestModel.checkTestStateForLine(stateData, VOIP_LINE_2);
          resultList.phones.resetStatusRequested = stateData.reset;
        }).fail(function() {
          console.log("Unable to retrieve VoIP lines status.");
        });
        promiseList.push(p);
      }
      Q.all(promiseList).then(function() {
        groupDeferredResults.resolve($.extend({}, contextData, {
          isSubscribedToFibeTV: isSubscribedToFibeTV,
          isSubscribedToFibeVoice: isSubscribedToFibeVoice,
          hasHPNA: hasHPNA,
          hasConnectedHPNADevices: resultList.hasConnectedHPNADevices,
          netper: resultList.netper,
          netinf: resultList.netinf,
          devices: resultList.devices,
          phones: resultList.phones,
          title: L10n.utilities.utilities.title,
          isIPv6Enabled: resultList.isIPv6Enabled
        }));
      });
      return groupDeferredResults.promise();
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
    if (data.contextData.devices) {
      $.each(data.contextData.devices, function(i, device) {
        devicesByMAC[device.mac.toLowerCase()] = device;
      });
    }
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.getNetperResults = function(filterMac) {
    var d = new $.Deferred();
    if (filterMac == "all")
      filterMac = "";
    var netperResults = {
      hpnaDevices: {},
      current: {rows: []},
      previous: {
        rows: [],
        totals: {}
      }
    };
    var rowTemplate = {
      time: null,
      tx: 0,
      rx: 0,
      crc: 0,
      dropped: 0,
      loss: 0
    };
    $.extend(netperResults.previous.totals, rowTemplate);
    var currNodes,
        prevNodes,
        currTime,
        prevTimes,
        errCount = 0;
    function getCurrentNodes() {
      return utilsNetperModel.findCurrentNodes(utilsNetperModel.nodePrototype).then(function(data) {
        currNodes = data;
      }).fail(function(err) {
        errCount++;
        errorConsole.error("Unable to retrieve current NETPER nodes: %o", err);
      });
    }
    function getCurrentTime() {
      return utilsNetperModel.getCurrTime(utilsNetperModel.timePrototype).then(function(data) {
        currTime = data.time;
      }).fail(function(err) {
        errCount++;
        errorConsole.error("Unable to retrieve current NETPER time: %o", err);
      });
    }
    function getPreviousNodes() {
      return utilsNetperModel.findPreviousNodes(utilsNetperModel.prevNodePrototype).then(function(data) {
        prevNodes = data;
      }).fail(function(err) {
        errCount++;
        errorConsole.error("Unable to retrieve previous NETPER nodes: %o", err);
      });
    }
    function getPrevousTimes() {
      return utilsNetperModel.getPrevTime(utilsNetperModel.timePrototype).then(function(data) {
        prevTimes = data.time;
      }).fail(function(err) {
        errCount++;
        errorConsole.error("Unable to retrieve previous tests NETPER time: %o", err);
      });
    }
    function filterNodes(list) {
      return $.map(list, function(node, i) {
        return filterMac && filterMac != node.mac ? null : node;
      });
    }
    function addHpnaDevice(mac) {
      var testMAC = mac.toLowerCase();
      var hpnaDevices = netperResults.hpnaDevices;
      if (!hpnaDevices[testMAC]) {
        var device = devicesByMAC[testMAC];
        var label = device && device.displayName ? device.displayName : testMAC;
        hpnaDevices[testMAC] = label;
      }
    }
    function findHpnaDevices() {
      $.each(currNodes, function(i, node) {
        addHpnaDevice(node.mac);
      });
      $.each(prevNodes, function(i, node) {
        addHpnaDevice(node.mac);
      });
    }
    function processCurrentResults(nodes) {
      var row = $.extend({}, rowTemplate);
      row.time = dateTimeHelper.parseStandardDateTime(currTime);
      $.each(nodes, function(i, node) {
        row.tx += node.tx;
        row.rx += node.rx;
        row.crc += node.crc;
        row.dropped += node.dropped;
        row.loss += node.loss;
      });
      netperResults.current.rows.push(row);
    }
    function processPreviousResults(nodes) {
      var timeIntervals,
          maxIntervals,
          minIntervals;
      timeIntervals = maxIntervals = minIntervals = prevTimes.length;
      $.each(nodes, function(i, node) {
        var intervalCount = node.intervals.length;
        if (intervalCount > timeIntervals)
          warningConsole.warn(node.mac, "intervals:", intervalCount, "greater than time intervals:", timeIntervals);
        if (intervalCount < minIntervals) {
          warningConsole.warn(node.mac, "intervals:", intervalCount, "less than current min intervals:", minIntervals, "... adjusting");
          minIntervals = timeIntervals;
        }
        if (intervalCount > maxIntervals) {
          warningConsole.warn(node.mac, "intervals:", intervalCount, "greater than current max intervals:", maxIntervals, "... adjusting");
          maxIntervals = intervalCount;
        }
      });
      var totals = netperResults.previous.totals;
      for (var i = 0; i < minIntervals; i++) {
        var row = $.extend({}, rowTemplate);
        row.time = new Date();
        row.time.setTime(prevTimes[i] * 1000);
        $.each(nodes, function(j, node) {
          var interval = node.intervals[i];
          row.tx += interval.tx;
          row.rx += interval.rx;
          row.crc += interval.crc;
          row.dropped += interval.dropped;
          row.loss += interval.loss;
        });
        totals.tx += row.tx;
        totals.rx += row.rx;
        totals.crc += row.crc;
        totals.dropped += row.dropped;
        totals.loss += row.loss;
        netperResults.previous.rows.push(row);
      }
    }
    function processNetperResults() {
      if (errCount) {
        d.reject("Unable to retrieve Netper results");
      } else {
        findHpnaDevices();
        processCurrentResults(filterNodes(currNodes));
        processPreviousResults(filterNodes(prevNodes));
        d.resolve(netperResults);
      }
    }
    getCurrentNodes().fin(function() {
      getCurrentTime().fin(function() {
        getPreviousNodes().fin(function() {
          getPrevousTimes().fin(function() {
            processNetperResults();
          });
        });
      });
    });
    return d.promise();
  };
  context.resetAllVoipLines = function() {
    fibeVoiceServiceTestModel.reset();
  };
  context.runVoiceTest = function(modelLineId) {
    fibeVoiceServiceTestModel.runRingTestForLine(modelLineId);
  };
  context.findVoipLineState = function(modelLineId) {
    var d = new $.Deferred();
    fibeVoiceServiceTestModel.find().then(function(stateData) {
      var requested = fibeVoiceServiceTestModel.checkTestStateForLine(stateData, modelLineId);
      d.resolve(requested);
    }).fail(function(error) {
      errorConsole.error(error);
      d.reject();
    });
    return d.promise();
  };
  context.runNSLookupTest = function(host) {
    var d = new $.Deferred();
    validate(utilsNslookupModel.validate(host)).then(function(data) {
      utilsNslookupModel.doNslookup(host).then(function(data) {
        if (data.diagnosticsState === utilsNslookupModel.COMPLETE) {
          utilsNslookupModel.findResults(utilsNslookupModel.resultsPrototype).then(function(resultsdata) {
            d.resolve(resultsdata[0]);
          }).fail(function(err) {
            d.reject();
          });
        } else {
          d.reject($.extend({}, data, {code: utilities.errors.TEST_RUNNING_ERROR}));
        }
      }).fail(function(err) {
        d.reject($.extend({}, err, {code: utilities.errors.TEST_RUNNING_GENERIC_ERROR}));
      });
    }).fail(function(err) {
      d.reject($.extend({}, err, {code: utilities.errors.VALIDATION_ERROR}));
    });
    return d.promise();
  };
  context.runTracerouteTest = function(host) {
    var d = new $.Deferred();
    validate(utilsTracerouteModel.validate(host)).then(function(data) {
      utilsTracerouteModel.doTraceroute(host).then(function(data) {
        if (data.diagnosticsState == utilsTracerouteModel.NON_REQUESTED_STATES.COMPLETE) {
          utilsTracerouteModel.findHops(utilsTracerouteModel.hopsPrototype).then(function(hopsdata) {
            var result = {
              host: data.host,
              maxHopCount: data.maxHopCount,
              hopsdata: hopsdata
            };
            d.resolve(result);
          }).fail(function(err) {
            d.reject($.extend({}, err, {code: utilities.errors.TEST_RUNNING_GENERIC_ERROR}));
          });
        } else {
          d.reject({
            code: utilities.errors.TEST_RUNNING_ERROR,
            msg: data.diagnosticsState
          });
        }
      }).fail(function(err) {
        d.reject($.extend({}, err, {code: utilities.errors.TEST_RUNNING_GENERIC_ERROR}));
      });
    }).fail(function(err) {
      d.reject($.extend({}, err, {code: utilities.errors.VALIDATION_ERROR}));
    });
    return d.promise();
  };
  context.runPingTest = function(ping) {
    var d = new $.Deferred();
    validate(utilsPingModel.validate(ping)).then(function(data) {
      utilsPingModel.doPing(ping).then(function(data) {
        d.resolve(data);
      }).fail(function(err) {
        d.reject($.extend({}, err, {code: utilities.errors.TEST_RUNNING_GENERIC_ERROR}));
      });
    }).fail(function(err) {
      d.reject($.extend({}, err, {code: utilities.errors.VALIDATION_ERROR}));
    });
    return d.promise();
  };
  context.getNetinfResults = function() {
    var d = new $.Deferred();
    utilsNetinfModel.getTestResults().then(function(results) {
      warningConsole.warn(results);
      d.resolve(results);
    }).fail(function(e) {
      d.reject();
    });
    return d.promise();
  };
  context.getNetinfPreviousTestResults = function(selectedDate) {
    var d = new $.Deferred();
    validate(utilsNetinfModel.validate(selectedDate)).then(function(data) {
      utilsNetinfModel.getPreviousTestResults(selectedDate).then(function(data) {
        d.resolve(data);
      }).fail(function(err) {
        d.reject($.extend({}, err, {code: utilities.errors.TEST_RUNNING_GENERIC_ERROR}));
      });
    }).fail(function(err) {
      d.reject($.extend({}, err, {code: utilities.errors.VALIDATION_ERROR}));
    });
    return d.promise();
  };
  context.runNetinfTest = function(netinf) {
    var d = new $.Deferred();
    validate(utilsNetinfModel.validate(netinf)).then(function(data) {
      utilsNetinfModel.doNetInf(netinf).then(function(data) {
        if (data.diagnosticsState == utilsNetinfModel.DIAGNOSTICS_STATES.COMPLETE) {
          d.resolve(data.results);
        } else {
          d.reject({
            code: utilities.errors.TEST_RUNNING_ERROR,
            msg: data.diagnosticsState
          });
        }
      }).fail(function(err) {
        d.reject($.extend({}, err, {code: utilities.errors.TEST_RUNNING_GENERIC_ERROR}));
      });
    }).fail(function(err) {
      d.reject($.extend({}, err, {code: utilities.errors.VALIDATION_ERROR}));
    });
    return d.promise();
  };
  context.reloadPreviousTests = function() {
    var d = new $.Deferred();
    utilsNetinfModel.findPreviousTests(utilsNetinfModel.advancedPrototype).then(function(data) {
      d.resolve(data);
    }).fail(function(e) {
      errorConsole.error("Unable to retrieve NETINF previous result: %o", e);
      d.reject();
    });
    return d.promise();
  };
  function validate(promise) {
    var d = Q.defer();
    var validationErrors = [];
    promise.then(function() {
      d.resolve(undefined);
    }).fail(function(err) {
      errorConsole.error("Validation error");
      validationErrors = validationErrors.concat(err.validationErrors);
      d.reject({validationErrors: validationErrors});
    });
    return d.promise;
  }
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/tools/monitoring", ["lib/wrapper/jquery", "npm:underscore@1.8.3", "js/bundled/q", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/monitoringHelper", "app/lib/activity/ActivityHelper", "app/lib/popup/PopupHelper", "lib/modemUI/modalHelper", "app/lib/form/FormValidationState", "app/lib/form/FormValidation", "npm:sprintf-js@1.0.3", "lib/architecture/dataHelper/client", "lib/architecture/modemUI/models/wanSsh", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var _ = require("npm:underscore@1.8.3");
  var Q = require("js/bundled/q");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var monitoringHelper = require("lib/modemUI/monitoringHelper");
  var ActivityHelper = require("app/lib/activity/ActivityHelper");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var modalHelper = require("lib/modemUI/modalHelper");
  var FormValidationState = require("app/lib/form/FormValidationState");
  var FormValidation = require("app/lib/form/FormValidation");
  var sprintf = require("npm:sprintf-js@1.0.3").sprintf;
  var client = require("lib/architecture/dataHelper/client");
  var wanSshRepository = require("lib/architecture/modemUI/models/wanSsh");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/advancedtools/tools/monitoring",
    parent: "#content"
  };
  controller.registerView(view);
  var MONITORING_TEMPLATES = {
    COMMON_RESULTS: "partials/popup/advancedtools/tools/monitoring-common",
    PROCESS_TABLE: "partials/popup/advancedtools/tools/monitoring-process",
    CRASH_HISTORY: "partials/popup/advancedtools/tools/monitoring-crashHistory",
    REMOTE_MANAGEMENT: "partials/popup/advancedtools/tools/monitoring-remote",
    CPU_RESULTS: "partials/popup/advancedtools/tools/monitoring-cpu"
  };
  var L10n = null;
  view.activityHandler = ActivityHelper.pageActivityHandler();
  view.startActivity = function() {
    view.activityHandler.startActivity();
  };
  view.stopActivity = function() {
    view.activityHandler.stopActivity();
  };
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCloseButtonClick = function(event) {
    view.popupHelper.redirect();
  };
  view.getMonitoringCommonResultsContainer = function() {
    return $("#monitoring-common-results");
  };
  view.getMonitoringProcessContainer = function() {
    return $("#monitoring-process-table");
  };
  view.getMonitoringCrashHistoryContainer = function() {
    return $("#monitoring-crash-history");
  };
  view.getMonitoringCPUContainer = function() {
    return $("#monitoring-cpu-results");
  };
  view.getMonitoringRemoteManagementContainer = function() {
    return $("#monitoring-remote-management");
  };
  view.getMonitoringStartButton = function() {
    return $("#startMonitoring");
  };
  view.getMonitoringStopButton = function() {
    return $("#stopMonitoring");
  };
  view.getSshConfirmationKeyInput = function() {
    return $("#confirmKey");
  };
  view.getSshConfirmationKeyStatus = function() {
    return $("#confirmKeyStatus");
  };
  view.getSshEnablementContainer = function() {
    return $("#sshEnabledBlock");
  };
  view.getSshEnabledStateInput = function() {
    return $("#sshEnabled");
  };
  var confirmationValue = null;
  view.setSshEnablementDisabledState = function(isDisabled) {
    isDisabled = !!isDisabled;
    view.getSshEnablementContainer().toggleClass("disabled", isDisabled).find("input").prop("disabled", isDisabled);
  };
  view.confirmKey = function(key) {
    key = "" + key;
    return key.match(confirmationValue) || (client.isVirtualForSupport() && key.length >= 15);
  };
  view.handleSshConfirmationKeyInput = function() {
    var $this = $(this);
    if (view.confirmKey($this.val())) {
      view.getSshConfirmationKeyStatus().addClass("visible");
      view.setSshEnablementDisabledState(false);
    } else {
      view.getSshConfirmationKeyStatus().removeClass("visible");
      view.setSshEnablementDisabledState(true);
    }
  };
  view.saveSshEnabledState = function(state) {
    return Q(void 0).then(function() {
      return wanSshRepository.update({sshEnable: state});
    });
  };
  view.handleFormSubmissionEvent = function() {
    var stateInput = view.getSshEnabledStateInput();
    var newState = stateInput.prop("checked");
    var key = view.getSshConfirmationKeyInput().val();
    var validator = new FormValidation();
    var legacyHandler = FormValidation.generateLegacyValidationHandler();
    var validationHandler = function(validationState, formErrors) {
      if (validationState !== FormValidationState.Success) {
        stateInput.prop("checked", !stateInput.prop("checked"));
      }
      legacyHandler(validationState, formErrors);
    };
    Q(void 0).then(function() {
      view.startActivity();
    }).then(function() {
      if (view.confirmKey) {
        return view.saveSshEnabledState(newState).fail(function(err) {
          errorConsole.error("Update WAN ssh failed:", err);
          validator.indicateOtherError();
        });
      } else {
        errorConsole.error("Invalid key");
        validator.indicateOtherError();
      }
    }).fin(function() {
      view.stopActivity();
      validator.finalizeValidation(validationHandler);
    });
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    L10n = localization.getTranslationsForLanguage();
    view.popupHelper = new PopupHelper(view, data);
    view.getCloseButton().unbind("click").click(view.handleCloseButtonClick);
    syncMonitoringButtons();
    view.getMonitoringStartButton().click(function() {
      monitoringUiHelper.startMonitoring();
    });
    view.getMonitoringStopButton().click(function() {
      monitoringUiHelper.stopMonitoring();
    });
    monitoringUiHelper.loadInformation();
    var wanSsh = data.contextData.wanSsh;
    confirmationValue = wanSsh.confirmationKey;
    view.getSshEnabledStateInput().prop("checked", wanSsh.sshEnable).on("click", view.handleFormSubmissionEvent);
    view.getSshConfirmationKeyInput().on("input propertychange", view.handleSshConfirmationKeyInput).trigger("input");
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
    monitoringUiHelper.stopMonitoring();
  };
  function syncMonitoringButtons() {
    if (monitoringUiHelper.isMonitoring()) {
      view.getMonitoringStartButton().hide();
      view.getMonitoringStopButton().show();
    } else {
      view.getMonitoringStartButton().show();
      view.getMonitoringStopButton().hide();
    }
  }
  var monitoringUiHelper = {
    INTERVAL_TIME: 1000 * 20,
    monitoringInterval: null,
    automaticMonitoring: false,
    loadInformation: function() {
      var scope = this;
      monitoringHelper.getStaticData().done(function(data) {
        scope.loadResultsView(data, {
          htmlElementReplace: view.getMonitoringCrashHistoryContainer(),
          name: MONITORING_TEMPLATES.CRASH_HISTORY
        });
        scope.loadResultsView(data, {
          htmlElementReplace: view.getMonitoringRemoteManagementContainer(),
          name: MONITORING_TEMPLATES.REMOTE_MANAGEMENT
        });
      }).fail(function(e) {
        modalHelper.modalSuccessError([L10n.validation.generic_failure], modalHelper.TYPES.ERROR);
      });
      scope.refreshMonitoringResults();
      if (this.automaticMonitoring) {
        scope.startMonitoring(true);
      }
    },
    refreshMonitoringResults: function() {
      var self = this;
      monitoringHelper.runDiagnostics().done(function(data) {
        var processStatus = data.processStatus;
        delete data.processStatus;
        _.each(data.average.entries, function(entry) {
          entry.value = sprintf("%0.02f", entry.value);
          if (localization.language == localization.LANGUAGE_FR) {
            entry.value = entry.value.replace(".", ",");
          }
        });
        var commonResultsTemplate = {
          htmlElementReplace: view.getMonitoringCommonResultsContainer(),
          name: MONITORING_TEMPLATES.COMMON_RESULTS
        };
        var cpuResultsTemplate = {
          htmlElementReplace: view.getMonitoringCPUContainer(),
          name: MONITORING_TEMPLATES.CPU_RESULTS
        };
        var processTableTemplate = {
          htmlElementReplace: view.getMonitoringProcessContainer(),
          name: MONITORING_TEMPLATES.PROCESS_TABLE
        };
        var result = monitoringHelper.localizeTitles(data, L10n);
        var cpuData = result.cpu;
        delete result.cpu;
        var mappedData = _remapDataForView(result);
        monitoringUiHelper.loadResultsView(mappedData, commonResultsTemplate);
        monitoringUiHelper.loadResultsView(cpuData, cpuResultsTemplate);
        monitoringUiHelper.loadResultsView(monitoringHelper.makeArray(processStatus.entries), processTableTemplate);
      }).fail(function(e) {
        if (self.isMonitoring()) {
          modalHelper.modalSuccessError([L10n.diagnostics.monitoring.generic_error_monitoring], modalHelper.TYPES.ERROR);
          monitoringUiHelper.stopMonitoring();
        } else {
          modalHelper.modalSuccessError([L10n.diagnostics.monitoring.generic_error], modalHelper.TYPES.ERROR);
        }
      });
    },
    loadResultsView: function(data, template) {
      var scope = this;
      var contextData = controller.getApplicationContextData();
      $.extend(contextData, {
        results: data,
        L10n: L10n
      });
      $(template.htmlElementReplace).modemUI_loadTemplate(template.name, contextData);
    },
    startMonitoring: function(skipRefresh) {
      if (!skipRefresh) {
        this.refreshMonitoringResults();
      }
      this.monitoringInterval = setInterval(this.refreshMonitoringResults, this.INTERVAL_TIME);
      syncMonitoringButtons();
    },
    stopMonitoring: function() {
      clearInterval(this.monitoringInterval);
      this.monitoringInterval = null;
      syncMonitoringButtons();
    },
    isMonitoring: function() {
      return this.monitoringInterval ? true : false;
    }
  };
  function _remapDataForView(data, isTestStatuses) {
    var remappedData = monitoringHelper.makeArray($.extend(1, {}, data));
    $.each(remappedData, function() {
      this.entries = monitoringHelper.makeArray(this.entries);
      if (isTestStatuses) {
        $.each(this.entries, function() {
          this.statusClass = monitoringHelper.testStatusToCssClass(this.status);
        });
        this.statusClass = monitoringHelper.testStatusToCssClass(this.status);
        this.groupNameClass = monitoringHelper.groupNameToCssClass(this.id);
      } else {
        $.each(this.entries, function() {
          if (this.values != undefined) {
            this.values = monitoringHelper.makeArray(this.values);
          }
        });
        this.groupNameClass = monitoringHelper.groupNameToCssClass(this.id);
      }
    });
    return remappedData;
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/tools/diagnostics", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/interfaceDiagnosticHelper", "lib/modemUI/uiHelper", "lib/modemUI/localization", "lib/modemUI/monitoringHelper", "app/lib/popup/PopupHelper", "app/lib/currentApplication", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var interfaceDiagnosticHelper = require("lib/modemUI/interfaceDiagnosticHelper");
  var uiHelper = require("lib/modemUI/uiHelper");
  var localization = require("lib/modemUI/localization");
  var monitoringHelper = require("lib/modemUI/monitoringHelper");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var currentApplication = require("app/lib/currentApplication");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/advancedtools/tools/diagnostics",
    parent: "#content"
  };
  var INTERFACE_RESULTS_TEMPLATE = "partials/popup/advancedtools/tools/diagnostics-interface-results";
  var CURRENT_URL = "advancedtools/diagnostics";
  var RESETS_URL = "advancedtools/resets";
  var L10n;
  controller.registerView(view);
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCloseButtonClick = function(event) {
    view.popupHelper.redirect();
  };
  view.getInterfaceResultsContainer = function() {
    return $("#interface-results");
  };
  view.getInterfaceRefreshButton = function() {
    return $("#refresh");
  };
  view.handleResetFactoryLinkClick = function() {
    currentApplication().goToPage(RESETS_URL, {previousUrl: CURRENT_URL});
  };
  view.handleInterfaceRefreshButtonClick = function() {
    interfaceDiagnosticsUiHelper.refresh();
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.popupHelper = new PopupHelper(view, data);
    view.getCloseButton().unbind("click").click(view.handleCloseButtonClick);
    L10n = localization.getTranslationsForLanguage();
    interfaceDiagnosticsUiHelper.refresh();
    view.getInterfaceRefreshButton().click(view.handleInterfaceRefreshButtonClick);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  var interfaceDiagnosticsUiHelper = {
    loadResultsView: function(data) {
      const scope = this;
      const contextData = controller.getApplicationContextData();
      const map = scope._removeInvisibleEntries(data);
      $.extend(contextData, {
        L10n: L10n,
        diagnostics: _remapInterfaceDiagnosticsDataForView(map)
      });
      view.getInterfaceResultsContainer().modemUI_loadTemplate(INTERFACE_RESULTS_TEMPLATE, contextData);
      view.getInterfaceResultsContainer().on("click", "a.resetFactory", view.handleResetFactoryLinkClick);
    },
    _removeInvisibleEntries: function(data) {
      const map = {};
      $.each(data, function() {
        if (this.visible) {
          map[this.id] = this;
        }
      });
      return map;
    },
    refresh: function() {
      var scope = this;
      var jqRefresh = view.getInterfaceRefreshButton();
      if (jqRefresh.is("disabled")) {
        return ;
      }
      jqRefresh.prop("disabled", true);
      interfaceDiagnosticHelper.getStatuses().done(function(statusMap) {
        interfaceDiagnosticHelper.localizeStatusMap(statusMap, L10n);
        scope.loadResultsView(statusMap);
      }).fail(function(e) {
        errorConsole.error("Unable to retrieve status: %o", e);
      }).always(function() {
        jqRefresh.prop("disabled", false);
      });
    }
  };
  function _remapInterfaceDiagnosticsDataForView(data) {
    var remappedData = {
      results: [],
      issues: [],
      final_status: null
    };
    var results = [];
    var issues = [];
    $.each(data, function(i, group) {
      if (group.id != "final_status") {
        group.entries = monitoringHelper.makeArray(group.entries);
        $.each(group.entries, function(j, entry) {
          entry.statusClass = monitoringHelper.testStatusToCssClass(entry.status);
          if (entry.visible && entry.message) {
            issues.push(entry);
          }
        });
        group.statusClass = monitoringHelper.testStatusToCssClass(group.status);
        group.groupNameClass = monitoringHelper.groupNameToCssClass(group.id);
        results.push(group);
      } else {
        remappedData.final_status = group.entries.final_status.status;
      }
    });
    remappedData.results = results;
    remappedData.issues = issues;
    return remappedData;
  }
  $.fn.modemUI_diagnostics_setStatusClass = uiHelper.generateCssStateToggle(interfaceDiagnosticHelper.Status, monitoringHelper.testStatusToCssClass);
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/tools/resets", ["lib/wrapper/jquery", "js/bundled/q", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/gatewayInfo", "lib/modemUI/utilities", "lib/architecture/convert", "lib/architecture/services/ServiceManager", "lib/architecture/modemUI/models/clear", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/tools/resets", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var gatewayInfo = require("lib/modemUI/gatewayInfo");
  var utilities = require("lib/modemUI/utilities");
  var convert = require("lib/architecture/convert");
  var ServiceManager = require("lib/architecture/services/ServiceManager");
  var clearModel = require("lib/architecture/modemUI/models/clear");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/tools/resets");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var context = {
    path: "advancedtools/resets",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/advancedtools/tools/resets"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "advancedtools"
    },
    loadContextData: function(contextData) {
      var result = Q.all([fetchPageTitle(), fetchModemName(), checkCanResetServiceSettings()]).spread(function(pageTitle, modemName, canResetSettings) {
        return $.extend({}, contextData, {
          title: pageTitle,
          t_mname: modemName,
          canResetSettings: canResetSettings,
          showBeforeProceedingTextForReset: gatewayInfo.isBRS() || gatewayInfo.isBBM(),
          showNoteForReset: gatewayInfo.isBRS() || gatewayInfo.isVirgin()
        });
      });
      return convert.toJQueryPromise(result);
    }
  };
  controller.registerAppContext(context);
  function fetchPageTitle(L10n) {
    L10n = L10n || localization.getTranslationsForLanguage();
    return L10n.myModem.resets.title;
  }
  function fetchModemName() {
    return localization.translate("general_settings." + gatewayInfo.getL10nKey());
  }
  function checkCanResetServiceSettings() {
    return ServiceManager.getInstance().canResetServiceSettings();
  }
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.restartModem = function() {
    clearModel.rpcReboot();
  };
  context.resetModemSettings = function() {
    var d = utilities.genDeferred();
    clearModel.resetServiceSettings().then(function() {
      d.resolve();
    }).fail(function(err) {
      errorConsole.error("Unable to reset service settings: %o", err);
      d.reject($.extend({}, err, {code: utilities.errors.VALIDATION_ERROR}));
    });
    return d.promise();
  };
  context.factoryResetModemSettings = function() {
    clearModel.rpcReinitialize();
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/advancedtools/modem/wan", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/oneOfHelper", "lib/modemUI/modalHelper", "lib/modemUI/localization", "lib/modemUI/utilities", "app/lib/popup/PopupHelper", "lib/architecture/services/WanModeValues", "app/lib/services/WanModeUiHelper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var oneOfHelper = require("lib/modemUI/oneOfHelper");
  var modalHelper = require("lib/modemUI/modalHelper");
  var localization = require("lib/modemUI/localization");
  var utilities = require("lib/modemUI/utilities");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var WanModeValues = require("lib/architecture/services/WanModeValues");
  var WanModeUiHelper = require("app/lib/services/WanModeUiHelper");
  var wanModeUiHelper = new WanModeUiHelper();
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var sensingType = null;
  var appContext;
  var view = {
    path: "layout/popup/advancedtools/modem/wan",
    parent: "#content",
    loadContextData: function(contextData) {
      var d = utilities.genDeferred();
      var interfaceType = contextData.wan.interfaceType;
      var sensingType = contextData.wan.sensingType;
      var modeHint = null;
      var L10n = contextData.L10n;
      if (WanModeValues.isInterfaceTypeAll(sensingType) && !WanModeValues.isInterfaceTypeAll(interfaceType) && !WanModeValues.isInterfaceTypeNone(interfaceType)) {
        modeHint = wanModeUiHelper.getInterfaceTypeDescription(interfaceType, L10n);
      }
      wanModeUiHelper.getFilteredSensingTypeEnumValuesForOneOfHelper(L10n).then(function(processedWanModes) {
        d.resolve($.extend({}, contextData, {
          modeHint: modeHint,
          wanModes: processedWanModes
        }));
      }).fail(function(err) {
        d.reject(err);
        console.log("Unable to retrieve capabilities for WAN mapping.");
      });
      return d.promise();
    }
  };
  controller.registerView(view);
  view.getWanModeSelect = function() {
    return $("select#wanMode");
  };
  view.getHint = function() {
    return $("#WAN-Settings .hint");
  };
  view.getSaveButton = function() {
    return $("#save");
  };
  view.getCancelButton = function() {
    return $("#cancel");
  };
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.hideHint = function() {
    view.getHint().hide();
  };
  view.showHint = function() {
    view.getHint().show();
  };
  view.clearHint = function() {
    view.getHint().empty();
  };
  view.syncHintToSensingType = function(sensingType) {
    if (WanModeValues.isInterfaceTypeAll(sensingType)) {
      view.showHint();
    } else {
      view.hideHint();
    }
  };
  view.syncHintToSelectedSensingType = function() {
    view.syncHintToSensingType(view.getWanModeSelect().val());
  };
  view.handleSensingTypeChanged = function() {
    view.syncHintToSensingType($(this).val());
  };
  view.handleCancelButtonClick = function(event) {
    event.preventDefault();
    view.popupHelper.close();
  };
  view.handleSaveButtonClick = function(event) {
    event.preventDefault();
    var updatedSensingType = view.getWanModeSelect().val();
    if (sensingType != updatedSensingType) {
      var L10n = localization.getTranslationsForLanguage();
      getAppContext().saveWAN({sensingType: updatedSensingType}).then(function() {
        sensingType = updatedSensingType;
        modalHelper.modalSuccessError([L10n.validation.save_success], modalHelper.TYPES.SUCCESS);
        view.clearHint();
        view.updateSaveState();
      }).fail(function(err) {
        modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
      });
    }
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.popupHelper = new PopupHelper(view, data);
    appContext = data.appContext;
    oneOfHelper.updateTranslations();
    oneOfHelper.populateSelectFromOptionsArray(data.contextData.wanModes, "select#wanMode");
    oneOfHelper.arrangeAutoAsFirstOption(view.getWanModeSelect());
    sensingType = data.contextData.wan.sensingType;
    view.getWanModeSelect().val(sensingType);
    view.getWanModeSelect().change(view.handleSensingTypeChanged);
    view.getSaveButton().click(view.handleSaveButtonClick);
    view.getCancelButton().click(view.handleCancelButtonClick);
    view.getCloseButton().unbind("click").click(view.handleCancelButtonClick);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  function getAppContext() {
    return appContext;
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/modem/dns", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/utilities", "app/lib/dns/DnsStateHelper", "lib/architecture/features", "lib/architecture/supportedFeaturesProvider", "lib/architecture/modemUI/models/dns", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/modem/dns", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var utilities = require("lib/modemUI/utilities");
  var DnsStateHelper = require("app/lib/dns/DnsStateHelper");
  var Features = require("lib/architecture/features");
  var supportedFeaturesProvider = require("lib/architecture/supportedFeaturesProvider").default;
  var dnsModel = require("lib/architecture/modemUI/models/dns");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/modem/dns");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var PRIMARY_IP_ERROR = 10;
  var SECONDARY_IP_ERROR = 11;
  var dnsStateHelper = null;
  var context = {
    path: "advancedtools/dns",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/advancedtools/modem/dns"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "advancedtools"
    },
    loadContextData: function(contextData) {
      var L10n = localization.getTranslationsForLanguage();
      var groupDeferredResults = utilities.genDeferred();
      dnsStateHelper = new DnsStateHelper();
      dnsStateHelper.loadState().then(function(dns) {
        groupDeferredResults.resolve($.extend({}, contextData, {
          dns: dns,
          isIPv6Supported: supportedFeaturesProvider.testFeatures(Features.IPv6Supported),
          title: L10n.myModem.dns.settings_title
        }));
      });
      return groupDeferredResults.promise();
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.saveDNS = function(dns) {
    var saveDeferred = utilities.genDeferred();
    dnsStateHelper.isManual = dns.isManual;
    if (dnsStateHelper.isManual) {
      dnsStateHelper.primaryManualServer = dns.primaryManualServer;
      dnsStateHelper.secondaryManualServer = dns.secondaryManualServer;
      dnsStateHelper.hostNames = dns.hostNames;
    }
    dnsStateHelper.saveState().then(function() {
      saveDeferred.resolve();
    }).catch(function(err) {
      if (err.errorCode == "failedValidation") {
        if (err.uid == dnsStateHelper.getDnsIdHelper().getPrimaryManualId()) {
          saveDeferred.reject($.extend({}, err, {code: PRIMARY_IP_ERROR}));
        } else {
          saveDeferred.reject($.extend({}, err, {code: SECONDARY_IP_ERROR}));
        }
      } else {
        saveDeferred.reject({code: utilities.errors.SAVE_ERROR});
      }
    });
    return saveDeferred.promise();
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/myservices/internet", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/utilities", "lib/modemUI/uiHelper", "lib/modemUI/modalHelper", "lib/architecture/services/ServiceType", "app/lib/activity/ActivityHelper", "lib/architecture/dataHelper/client", "app/lib/services/PppoeInternetConnector", "app/lib/services/DhcpConnector", "app/lib/services/InternetConnectorErrorCode", "js/bundled/q", "app/lib/popup/PopupHelper", "lib/architecture/troubleshooting/service", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var utilities = require("lib/modemUI/utilities");
  var uiHelper = require("lib/modemUI/uiHelper");
  var formHelper = uiHelper.form;
  var modalHelper = require("lib/modemUI/modalHelper");
  var ServiceType = require("lib/architecture/services/ServiceType");
  var ActivityHelper = require("app/lib/activity/ActivityHelper");
  var client = require("lib/architecture/dataHelper/client");
  var PppoeInternetConnector = require("app/lib/services/PppoeInternetConnector");
  var DhcpConnector = require("app/lib/services/DhcpConnector");
  var ErrorCode = require("app/lib/services/InternetConnectorErrorCode");
  var Q = require("js/bundled/q");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var serviceTroubleshooting = require("lib/architecture/troubleshooting/service");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/myservices/internet",
    parent: "#left-content-myservice"
  };
  controller.registerView(view);
  var pppoeConnector = null;
  var dhcpConnector = null;
  var appContext = null;
  var servicesHelper = null;
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCloseButtonClick = function(event) {
    view.popupHelper.close();
  };
  view.getInternetMessageBox = function() {
    return servicesHelper.getServiceMessageContainers(servicesHelper.getInternetService()).parent();
  };
  view.getChangeLoginInfoButton = function() {
    return $("#changeLoginInfoButton");
  };
  view.getInternetLoginForm = function() {
    return $("#internetLoginForm");
  };
  view.getInternetLoginFields = function() {
    return $("#internetLoginFields");
  };
  view.getSaveButton = function() {
    return servicesHelper.getInternetConnectButton();
  };
  view.getCancelButton = function() {
    return $("#cancelConnectInternetButton");
  };
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getDhcpReleaseButton = function() {
    return $("#dhcpReleaseButton");
  };
  view.getDhcpRenewButton = function() {
    return $("#dhcpRenewButton");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleCloseButtonClick = function(event) {
    view.popupHelper.close();
  };
  var cachedUserid = "";
  var cachedPassword = "";
  function isLowerLayerUp() {
    return servicesHelper.isLowerLayerUp();
  }
  view.isCredentialsFormEnabled = function() {
    return view.getInternetLoginForm().hasClass("changing");
  };
  view.enableCredentialsForm = function() {
    view.getInternetMessageBox().addClass("instructions");
    view.getInternetLoginFields().removeClass("disabled");
    view.getInternetLoginForm().addClass("changing");
    cachedUserid = view.getInternetLoginFields().find("#userid").val();
    cachedPassword = view.getInternetLoginFields().find("#password").val();
  };
  view.disableCredentialsForm = function(hardStatusRefresh) {
    view.clearValidationErrors();
    view.getInternetLoginForm().removeClass("changing");
    view.getInternetLoginFields().addClass("disabled");
    view.getInternetMessageBox().removeClass("instructions");
  };
  view.cancelCredentialsForm = function() {
    view.clearValidationErrors();
    view.getInternetLoginFields().find("#userid").val(cachedUserid);
    view.getInternetLoginFields().find("#password").val(cachedPassword);
    view.disableCredentialsForm();
  };
  view.handleChangeLoginInfoButtonClick = function(event) {
    event.preventDefault();
    view.enableCredentialsForm();
  };
  view.handleCancelConnectInternetButtonClick = function(event) {
    event.preventDefault();
    if (view.formState.isChanged()) {
      var L10n = localization.getTranslationsForLanguage();
      modalHelper.modalConfirm([L10n.dashboard.confirm_cancel], function() {
        view.cancelCredentialsForm();
      }, function() {});
    } else {
      view.cancelCredentialsForm();
    }
  };
  view.activityHandler = ActivityHelper.pageActivityHandler();
  view.startActivity = function() {
    view.activityHandler.startActivity();
  };
  view.stopActivity = function() {
    view.activityHandler.stopActivity();
  };
  view.getCredentialsFromForm = function() {
    return {
      userid: view.getInternetLoginForm().find("#userid").val(),
      password: view.getInternetLoginForm().find("#password").val()
    };
  };
  view.showSaveSuccessMessage = function() {
    var L10n = localization.getTranslationsForLanguage();
    modalHelper.modalSuccessError([L10n.validation.save_success], modalHelper.TYPES.SUCCESS);
  };
  view.showConnectionSuccessMessage = function() {
    var L10n = localization.getTranslationsForLanguage();
    modalHelper.modalSuccessError([L10n.validation.connect_success], modalHelper.TYPES.SUCCESS);
  };
  view.showUpdateFailedMessage = function() {
    var L10n = localization.getTranslationsForLanguage();
    modalHelper.modalSuccessError([L10n.validation.save_failed], modalHelper.TYPES.ERROR);
  };
  view.showConnectionFailedMessage = function() {
    var L10n = localization.getTranslationsForLanguage();
    modalHelper.modalSuccessError([L10n.validation.so_failed_to_connect], modalHelper.TYPES.ERROR);
  };
  view.clearValidationErrors = function() {
    formHelper.clearAllFieldFormMessages();
  };
  view.onValidationError = function(err) {
    var L10n = localization.getTranslationsForLanguage();
    if (err.validationErrors) {
      var validationMap = formHelper.generateValidationFieldMap(err.validationErrors, {
        userid: "userid",
        password: "password"
      }, {messageOverrides: {userid: {
            "reg-exp": L10n.validation.format_alphaNumLow,
            virginEmail: L10n.validation.format_virginEmail,
            nonVirginEmail: L10n.validation.format_nonVirginEmail
          }}});
      formHelper.pushMappedFieldFormErrors(validationMap.mappedMessages);
    }
  };
  function temporaryRefreshService() {
    servicesHelper.refreshServiceByType(ServiceType.Internet);
  }
  view.doSaveOrConnect = function(isSaveOnly) {
    if (pppoeConnector.isProcessing()) {
      return Q.reject("Already busy");
    } else {
      view.clearValidationErrors();
      return Q(void 0).then(function() {
        serviceTroubleshooting.console.log("Service View: Adding overlay");
        view.startActivity();
      }).then(function() {
        serviceTroubleshooting.console.log("Service View: Getting credentials");
        return view.getCredentialsFromForm();
      }).then(function(credentials) {
        if (isSaveOnly) {
          serviceTroubleshooting.console.log("Service View: Saving credentials...");
          return pppoeConnector.save(credentials);
        } else {
          serviceTroubleshooting.console.log("Service View: Connecting...");
          return pppoeConnector.connect(credentials);
        }
      }).then(function() {
        serviceTroubleshooting.console.log("Service View: %s successful", isSaveOnly ? "Save" : "Connect");
        view.disableCredentialsForm();
        if (isSaveOnly)
          view.showSaveSuccessMessage();
        else
          view.showConnectionSuccessMessage();
        view.getInternetLoginFields().find("#password").attr("readonly", true);
        view.updateSaveState();
        temporaryRefreshService();
      }).fail(function(err) {
        errorConsole.error("Service View: %s failed -- %o", isSaveOnly ? "Save" : "Connect", err);
        if (err && err.code === ErrorCode.ValidationFailed) {
          view.onValidationError(err);
        } else {
          view.disableCredentialsForm();
          if (isSaveOnly || err.code === ErrorCode.UpdateFailed)
            view.showUpdateFailedMessage();
          else
            view.showConnectionFailedMessage();
        }
      }).fin(function() {
        serviceTroubleshooting.console.log("Service View: Removing overlay");
        view.stopActivity();
      });
    }
  };
  view.handleConnectInternetButtonClick = function(event) {
    event.preventDefault();
    var isSaveOnly = view.isSaveButton();
    view.doSaveOrConnect(isSaveOnly);
  };
  view.syncDhcpButtonState = function() {
    var releaseEnabled = dhcpConnector ? dhcpConnector.isReleaseEnabled() : false;
    var renewEnabled = dhcpConnector ? dhcpConnector.isRenewEnabled() : false;
    view.getDhcpReleaseButton().prop("disabled", !releaseEnabled);
    view.getDhcpRenewButton().prop("disabled", !renewEnabled);
  };
  view.releaseDhcpLease = function() {
    if (dhcpConnector) {
      view.startActivity();
      dhcpConnector.release().then(function() {
        view.showSaveSuccessMessage();
      }).fail(function() {
        view.showUpdateFailedMessage();
      }).fin(function() {
        view.stopActivity();
      });
    }
  };
  view.renewDhcpLease = function() {
    if (dhcpConnector) {
      view.startActivity();
      dhcpConnector.renew().then(function() {
        view.showSaveSuccessMessage();
      }).fail(function() {
        view.showUpdateFailedMessage();
      }).fin(function() {
        view.stopActivity();
      });
    }
  };
  view.handleViewDidLoad = function(e, data) {
    if (pppoeConnector === null) {
      pppoeConnector = new PppoeInternetConnector();
      pppoeConnector.init();
    }
    if (dhcpConnector === null) {
      dhcpConnector = new DhcpConnector();
      dhcpConnector.init();
    }
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.popupHelper = new PopupHelper(view, data);
    appContext = data.appContext;
    servicesHelper = data.appContext.servicesHelper;
    view.popupHelper = new PopupHelper(view, data);
    view.getCloseButton().unbind("click").click(view.handleCloseButtonClick);
    view.getChangeLoginInfoButton().click(view.handleChangeLoginInfoButtonClick);
    view.getSaveButton().click(view.handleConnectInternetButtonClick);
    view.getCancelButton().click(view.handleCancelConnectInternetButtonClick);
    view.getCloseButton().unbind("click").click(view.handleCloseButtonClick);
    dhcpConnector.on(DhcpConnector.EVENTS.STATE_UPDATED, view.syncDhcpButtonState);
    view.syncDhcpButtonState();
    view.getDhcpReleaseButton().on("click", view.releaseDhcpLease);
    view.getDhcpRenewButton().on("click", view.renewDhcpLease);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
    dhcpConnector.removeListener(DhcpConnector.EVENTS.STATE_UPDATED, view.syncDhcpButtonState);
  };
  view.isSaveButton = function() {
    return !isLowerLayerUp();
  };
  function getAppContext() {
    return appContext;
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/sitemap", ["lib/wrapper/jquery", "js/bundled/q", "lib/modemUI/controller", "lib/modemUI/localization", "lib/architecture/services/ServiceManager", "lib/architecture/convert", "lib/architecture/features", "lib/architecture/supportedFeaturesProvider", "lib/architecture/plume/PlumeHelper", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/sitemap", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var ServiceManager = require("lib/architecture/services/ServiceManager");
  var convert = require("lib/architecture/convert");
  var Features = require("lib/architecture/features");
  var supportedFeaturesProvider = require("lib/architecture/supportedFeaturesProvider").default;
  var PlumeHelper = require("lib/architecture/plume/PlumeHelper");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/sitemap");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var context = {
    path: "sitemap",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/sitemap"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "dashboard"
    },
    loadContextData: function(contextData) {
      var L10n = localization.getTranslationsForLanguage();
      var serviceManager = ServiceManager.getInstance();
      var tvService = serviceManager.getTvService();
      var voiceService = serviceManager.getVoiceService();
      var result = Q(checkWholeHomeWifiEnabled()).then(function(isWholeHomeWifiEnabled) {
        return $.extend({}, contextData, {
          title: L10n.sitemap.title,
          isWholeHomeWifiEnabled: isWholeHomeWifiEnabled,
          isFibeTvVisible: tvService.isVisible(),
          isFibeVoiceVisible: voiceService.isVisible(),
          isIPv6Allowed: supportedFeaturesProvider.testFeatures(Features.IPv6Supported)
        });
      }).fail(function(e) {
        errorConsole.error("Unexpected error:", e);
      });
      return convert.toJQueryPromise(result);
    }
  };
  function checkWholeHomeWifiEnabled() {
    return PlumeHelper.checkPlumeEnabled().fail(function(err) {
      console.error("Unable to fetch Plume/Whole Home Wifi info - error: " + err);
    });
  }
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/speedtest", ["lib/wrapper/jquery", "js/bundled/q", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/utilities", "lib/architecture/services/ServiceManager", "lib/architecture/services/valueHelpers/ServiceStateHelper", "lib/modemUI/dateTimeHelper", "lib/modemUI/speedTestHelper", "lib/architecture/modemUI/models/speedTest", "lib/architecture/modemUI/models/speedTestHistory", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/speedtest/speedtest", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var utilities = require("lib/modemUI/utilities");
  var ServiceManager = require("lib/architecture/services/ServiceManager");
  var ServiceStateHelper = require("lib/architecture/services/valueHelpers/ServiceStateHelper");
  var dateTimeHelper = require("lib/modemUI/dateTimeHelper");
  var speedTestHelper = require("lib/modemUI/speedTestHelper");
  var speedTestModel = require("lib/architecture/modemUI/models/speedTest");
  var speedTestHistoryModel = require("lib/architecture/modemUI/models/speedTestHistory");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/speedtest/speedtest");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var context = {
    path: "speedtest",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/speedtest/speedtest"}]
      }]},
    loadContextData: function(contextData) {
      var groupDeferredResults = $.Deferred();
      var resultList = {
        speedTestStatus: null,
        isInternetUp: null,
        history: []
      };
      var L10n = localization.getTranslationsForLanguage();
      var promiseList = [];
      var p;
      p = speedTestModel.find().then(function(data) {
        resultList.speedTest = data;
      }).fail(function(e) {
        console.log("Unable to retrieve Speed Test: %o", e);
      });
      promiseList.push(p);
      p = speedTestHistoryModel.find().then(function(data) {
        data.sort(speedTestHelper.sortByRecent);
        var rows = speedTestHelper.formatSpeedTestHistory(data, L10n);
        resultList.history = rows;
      }).fail(function(e) {
        console.log("Unable to retrieve history from speed test", e);
      });
      promiseList.push(p);
      var serviceManager = ServiceManager.getInstance();
      var tvService = serviceManager.getTvService();
      var tvStateHelper = new ServiceStateHelper(tvService.getState());
      Q.all(promiseList).then(function() {
        var internetService = ServiceManager.getInstance().getInternetService();
        var internetStateHelper = new ServiceStateHelper(internetService.getState());
        groupDeferredResults.resolve($.extend({}, contextData, {
          isInternetUp: internetStateHelper.isEffectivelyUp(),
          speedTestStatus: resultList.speedTest.diagnosticsStatus,
          isSubscribedToFibeTV: tvStateHelper.isEffectivelySubscribed(),
          history: resultList.history,
          title: L10n.speedTest.title
        }));
      });
      return groupDeferredResults.promise();
    },
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "dashboard"
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.findSpeedTest = function() {
    var d = $.Deferred();
    speedTestModel.find().then(function(data) {
      d.resolve(data);
    }).fail(function(err) {
      errorConsole.error("Unable to retrieve history from speed test: %o", err);
      d.reject(err);
    });
    return d.promise();
  };
  context.removeHistory = function(timestamp) {
    var d = $.Deferred();
    speedTestHistoryModel.removeEntry(timestamp).then(function(data) {
      d.resolve(data);
    }).fail(function(err) {
      errorConsole.error("Unable to remove history from speed test: %o", err);
      d.reject();
    });
    return d.promise();
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/myusage", ["lib/wrapper/jquery", "js/bundled/q", "lib/modemUI/controller", "lib/modemUI/localization", "lib/architecture/dataHelper/client", "lib/modemUI/gatewayInfo", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/myusage/myusage", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var client = require("lib/architecture/dataHelper/client");
  var gatewayInfo = require("lib/modemUI/gatewayInfo");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/myusage/myusage");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var context = {
    path: "myusage",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/myusage/myusage"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "dashboard"
    },
    loadContextData: function(contextData) {
      var deferred = new $.Deferred();
      var L10n = localization.getTranslationsForLanguage();
      client.getModemTime().then(function(modemTime) {
        deferred.resolve($.extend({}, contextData, {
          title: L10n.myUsage.title,
          modemTime: modemTime,
          displayUsageDetails: gatewayInfo.isBRS() || gatewayInfo.isVirgin()
        }));
      });
      return deferred.promise();
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/wirelessinternetbackup", ["lib/wrapper/jquery", "js/bundled/q", "lib/modemUI/controller", "lib/modemUI/localization", "lib/architecture/modemUI/models/wirelessInternetBackup", "lib/architecture/modemUI/models/wirelessInternetBackupHotspot", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/myservices/wirelessinternetbackup", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var wibModel = require("lib/architecture/modemUI/models/wirelessInternetBackup");
  var wibHotspotModel = require("lib/architecture/modemUI/models/wirelessInternetBackupHotspot");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/myservices/wirelessinternetbackup");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var context = {
    path: "wirelessinternetbackup",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/myservices/wirelessinternetbackup"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "dashboard"
    },
    loadContextData: function(contextData) {
      var deferred = new $.Deferred();
      var L10n = localization.getTranslationsForLanguage();
      infoConsole.log("=== WIB Controller: Loading context data ===");
      Q.all([
        wibModel.getStatus(),
        wibHotspotModel.find()
      ]).spread(function(wibStatus, hotspots) {
        infoConsole.log("=== WIB Controller: Data loaded successfully ===");
        infoConsole.log("WIB Status:", wibStatus);
        infoConsole.log("Hotspots:", hotspots);
        deferred.resolve($.extend({}, contextData, {
          title: L10n.myServices.wirelessInternetBackup.title,
          wibStatus: wibStatus,
          hotspots: hotspots || []
        }));
      }).fail(function(err) {
        errorConsole.error("=== WIB Controller: Failed to load data ===", err);
        deferred.resolve($.extend({}, contextData, {
          title: L10n.myServices.wirelessInternetBackup.title,
          wibStatus: {},
          hotspots: []
        }));
      });
      return deferred.promise();
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/mynetwork/mynetwork", ["lib/wrapper/jquery", "npm:underscore@1.8.3", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/utilities", "lib/modemUI/classifyDevicesHelper", "lib/architecture/convert", "lib/architecture/wifi/spec/wifiHelper", "js/bundled/q", "app/lib/currentApplication", "lib/architecture/plume/PlumeHelper", "lib/architecture/supportedFeaturesProvider", "lib/architecture/features", "app/lib/myNetwork/shouldShowIptvCategory", "lib/architecture/modemUI/models/device", "lib/architecture/modemUI/models/deviceCustom", "lib/architecture/modemUI/models/ipv6", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/mynetwork/mynetwork", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var _ = require("npm:underscore@1.8.3");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var utilities = require("lib/modemUI/utilities");
  var classifyDevicesHelper = require("lib/modemUI/classifyDevicesHelper");
  var convert = require("lib/architecture/convert");
  var wifiHelper = require("lib/architecture/wifi/spec/wifiHelper").wifiHelper;
  var Q = require("js/bundled/q");
  var currentApplication = require("app/lib/currentApplication");
  var PlumeHelper = require("lib/architecture/plume/PlumeHelper");
  var supportedFeaturesProvider = require("lib/architecture/supportedFeaturesProvider").default;
  var Features = require("lib/architecture/features");
  var iptvCategoryHelper = require("app/lib/myNetwork/shouldShowIptvCategory");
  var deviceModel = require("lib/architecture/modemUI/models/device");
  var deviceCustomModel = require("lib/architecture/modemUI/models/deviceCustom");
  var ipv6Model = require("lib/architecture/modemUI/models/ipv6");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/mynetwork/mynetwork");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var shouldShowIptvCategory = iptvCategoryHelper.shouldShowIptvCategory;
  var DEVICEEDIT_URL = "mynetwork/device";
  var context = {
    path: "mynetwork",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/mynetwork/mynetwork"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "dashboard"
    },
    loadContextData: function(contextData) {
      var L10n = localization.getTranslationsForLanguage();
      wifiHelper.listen();
      var promiseList = [deviceCustomModel.find().then(function(data) {
        return data.devices;
      }).then(function(devices) {
        return classifyDevicesHelper.classifyDevicesByNetwork(devices, L10n);
      }).fail(function(err) {
        errorConsole.error("Failed to get device listing %O", err);
      }), PlumeHelper.checkPlumeHasPods(), ipv6Model.getSingle(ipv6Model.fullPrototype).then(function(data) {
        return ipv6Model.isFullyEnabled(data);
      }).fail(function(err) {
        errorConsole.error("Failed to get IPv6 status %O", err);
      })];
      var disableLegend = supportedFeaturesProvider.testFeatures(Features.DisablePodLegend);
      var result = Q.all(promiseList).spread(function(classifiedDevices, hasPods, isIPv6Enabled) {
        var iptv_devices = classifiedDevices.iptv_devices.concat(classifiedDevices.iptv_wifi_devices);
        return $.extend({}, contextData, {
          showPlumeLengend: hasPods && !disableLegend,
          wifi_devices: classifiedDevices.wifi_devices,
          guest_devices: classifiedDevices.guest_devices,
          iptv_devices: iptv_devices,
          ethernet_devices: classifiedDevices.ethernet_devices,
          usb_devices: classifiedDevices.usb_devices,
          masterEnabled: wifiHelper.masterToggleState(),
          guestEnabled: wifiHelper.guestToggleState(),
          showIptvDevices: shouldShowIptvCategory(),
          isIPv6Enabled: isIPv6Enabled,
          title: L10n.myNetwork.title
        });
      }).fail(function(err) {
        errorConsole.error("Failed to generate context data", err);
      });
      return convert.toJQueryPromise(result);
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.redirectToSettingsPage = function(deviceId, currentDeviceTypeSelected) {
    $.cookie("modemUI-deviceSettings", deviceId);
    $.cookie("modemUI-myNetwork", currentDeviceTypeSelected);
    var contextData = {device: {uid: deviceId}};
    currentApplication().goToPage(DEVICEEDIT_URL, contextData);
  };
  context.forgetDevice = function(deviceId) {
    var saveDeferred = utilities.genDeferred();
    deviceCustomModel.getCachedDevice(deviceId).then(function(device) {
      context.removeDHCPAddresses(device.mac).then(function(promises) {
        promises.push(deviceModel.remove(deviceId));
        Q.all(promises).then(function() {
          saveDeferred.resolve();
        });
      });
    }).fail(function(err) {
      errorConsole.error(err);
      saveDeferred.reject({code: utilities.errors.SAVE_ERROR});
    });
    return saveDeferred.promise();
  };
  context.removeDHCPAddresses = function(macAddresses) {
    macAddresses = _.isArray(macAddresses) ? macAddresses : [macAddresses];
    macAddresses = _.map(macAddresses, function(m) {
      return m.toUpperCase();
    });
    return deviceModel.findDHCPAddresses({pid: 1}).then(function(data) {
      var promises = [];
      var addressesToBeRemoved = _.filter(data, function(d) {
        return _.contains(macAddresses, d.hardwareAddress.toUpperCase());
      });
      _.each(addressesToBeRemoved, function(a) {
        promises.push(deviceModel.removeDHCPAddress(a.uid, 1));
      });
      return promises;
    });
  };
  context.forgetAllDevices = function() {
    var saveDeferred = utilities.genDeferred();
    deviceCustomModel.removeDisconnectedDevices().then(function(result) {
      var macAddresses = result.successes.map(function(s) {
        return s.mac;
      });
      Q.all(context.removeDHCPAddresses(macAddresses)).then(function() {
        saveDeferred.resolve();
      });
    }).fail(function(err) {
      saveDeferred.reject({code: utilities.errors.SAVE_ERROR});
    });
    return saveDeferred.promise();
  };
  context.ejectUSBDevice = function(devicePID, deviceUID) {
    var saveDeferred = utilities.genDeferred();
    deviceModel.rpcUSBEject(devicePID, deviceUID).then(function() {
      saveDeferred.resolve();
    }).fail(function(e) {
      saveDeferred.reject({code: utilities.errors.SAVE_ERROR});
    });
    return saveDeferred.promise();
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/mynetwork/managedevice", ["lib/wrapper/jquery", "npm:underscore@1.8.3", "lib/modemUI/controller", "lib/modemUI/utilities", "js/bundled/q", "lib/modemUI/deviceDetailsHelper", "app/lib/currentApplication", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/mynetwork/managedevice", "lib/architecture/modemUI/models/device", "lib/architecture/modemUI/models/ipv6", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var _ = require("npm:underscore@1.8.3");
  var controller = require("lib/modemUI/controller");
  var IpSubnetCalculator = window.IpSubnetCalculator;
  var utilities = require("lib/modemUI/utilities");
  var Q = require("js/bundled/q");
  var deviceDetailsHelper = require("lib/modemUI/deviceDetailsHelper");
  var currentApplication = require("app/lib/currentApplication");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/mynetwork/managedevice");
  var deviceModel = require("lib/architecture/modemUI/models/device");
  var ipv6Model = require("lib/architecture/modemUI/models/ipv6");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var caseInsensitiveCompareStrings = function(a, b) {
    return a.toLowerCase() === b.toLocaleLowerCase();
  };
  var PREVIOUS_PAGE = "mynetwork";
  var UNSAVED_DEVICE_DETAILS = "manage-device-unsaved-details";
  var dhcpRanges = null;
  var originalContextData = null;
  var context = {
    path: "mynetwork/device",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/mynetwork/managedevice"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "mynetwork"
    },
    loadContextData: function(contextData) {
      var d = new $.Deferred();
      originalContextData = contextData;
      var cookieDeviceId = $.cookie("modemUI-deviceSettings");
      var currentUID = cookieDeviceId || (contextData.device && contextData.device.uid);
      if (currentUID) {
        Q.all([Q(deviceDetailsHelper.getDevice(currentUID)).then(function(data) {
          return deviceModel.fetchDHCPReservation(data.device).then(function(dhcpReservation) {
            return {
              data: data,
              dhcpReservation: dhcpReservation
            };
          });
        }), ipv6Model.getSingle(ipv6Model.fullPrototype).then(function(data) {
          return ipv6Model.isFullyEnabled(data);
        })]).spread(function(deviceData, isIPv6Enabled) {
          var data = deviceData.data,
              dhcpReservation = deviceData.dhcpReservation;
          if (dhcpReservation) {
            data.device.hasDHCPReservation = true;
            if (dhcpReservation.ip != data.device.ip) {
              data.device.ip = dhcpReservation.ip;
              data.device.isIpReserved = true;
            }
          } else {
            data.device.hasDHCPReservation = false;
            data.device.isIpReserved = false;
          }
          if ($.cookie(UNSAVED_DEVICE_DETAILS)) {
            var unsaved = JSON.parse($.cookie(UNSAVED_DEVICE_DETAILS));
            _.extend(data.device, unsaved);
          }
          d.resolve($.extend({}, contextData, {
            device: data.device,
            isUSB: data.device.isUSB,
            usbStorage: data.usbStorage,
            dhcpRanges: data.dhcpRanges,
            title: data.device.displayName,
            isIPv6Enabled: isIPv6Enabled,
            originalContext: contextData
          }));
        });
      } else {
        context.goToPreviousPage();
      }
      return d.promise();
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
    dhcpRanges = data.contextData.dhcpRanges;
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.goToPreviousPage = function() {
    $.cookie("modemUI-deviceSettings", null);
    currentApplication().goToPage(PREVIOUS_PAGE);
  };
  context.save = function(device) {
    var saveDeferred = Q.defer();
    var savePromises = [];
    var curMAC = device.mac;
    var deviceIP = {
      uid: device.uid,
      ip: device.ip,
      ipType: device.ipType
    };
    delete device.ip;
    delete device.ipType;
    delete device.mac;
    function deviceFail(err) {
      saveDeferred.reject($.extend({}, err, {code: utilities.errors.VALIDATION_ERROR}));
    }
    var deviceValidationPromise = deviceModel.validate(device).fail(deviceFail);
    var ipInRangeValidationPromise = (function() {
      var def = new Q.defer();
      if (!device.isGuest && deviceIP.ip && deviceIP.ipType && deviceIP.ipType.toLowerCase() == "dynamic") {
        var newIp_int = IpSubnetCalculator.toDecimal(deviceIP.ip);
        var rangeStart_int = IpSubnetCalculator.toDecimal(dhcpRanges.rangeStart);
        var rangeEnd_int = IpSubnetCalculator.toDecimal(dhcpRanges.rangeEnd);
        if (newIp_int < rangeStart_int || newIp_int > rangeEnd_int) {
          def.reject({validationErrors: [{
              fieldName: "ip",
              validationType: "invalid_dhcp_reservation"
            }]});
          def.promise.fail(deviceFail);
        } else {
          def.resolve();
        }
      } else {
        def.resolve();
      }
      return def.promise;
    })();
    var ipCollisionValidationPromise = (function() {
      var def = new Q.defer();
      if (!device.isGuest && deviceIP.ip && deviceIP.ipType && deviceIP.ipType.toLowerCase() == "dynamic") {
        var pidToSearchForStaticAddressMatch = 1;
        deviceModel.findDHCPAddresses({pid: pidToSearchForStaticAddressMatch}).then(function(data) {
          var collision = _.find(data, function(d) {
            return (d.ip && d.hardwareAddress && d.ip === deviceIP.ip && d.hardwareAddress.toUpperCase() !== curMAC.toUpperCase());
          });
          if (collision) {
            def.reject({validationErrors: [{
                fieldName: "ip",
                validationType: "inuse_dhcp_reservation"
              }]});
            def.promise.fail(deviceFail);
          } else {
            def.resolve();
          }
        });
      } else {
        def.resolve();
      }
      return def.promise;
    })();
    Q.all([deviceValidationPromise, ipInRangeValidationPromise, ipCollisionValidationPromise]).then(function() {
      var updateDevice = Q.defer();
      savePromises.push(updateDevice.promise);
      deviceModel.update(device).then(function() {
        updateDevice.resolve(void 0);
      }).fail(function(err) {
        errorConsole.error("Error to save device: %o", err);
        updateDevice.reject(err);
      });
      var updateDHCP = Q.defer();
      var dhcpPromises = [];
      var inuse_dhcp_reservation = false;
      savePromises.push(updateDHCP.promise);
      if (device.isIpChanged && !device.isGuest) {
        var matchingDHCPAddressUID;
        var addressPromise = Q.defer();
        dhcpPromises.push(addressPromise.promise);
        if (device.hasDHCPReservation) {
          var pidToSearchForStaticAddressMatch = device.isGuest ? 2 : 1;
          deviceModel.findDHCPAddresses({pid: pidToSearchForStaticAddressMatch}).then(function(data) {
            _.each(data, function(obj) {
              if (caseInsensitiveCompareStrings(obj.hardwareAddress, curMAC)) {
                matchingDHCPAddressUID = obj.uid;
              }
            });
            if (matchingDHCPAddressUID) {
              deviceModel.updateDHCPAddress({
                uid: matchingDHCPAddressUID,
                ip: deviceIP.ip
              }, pidToSearchForStaticAddressMatch).then(function() {
                reservedIP = deviceIP.ip;
                addressPromise.resolve(void 0);
              }).fail(function(err) {
                errorConsole.error("Could not update static DHCP address: %o", err);
                addressPromise.reject(err);
                inuse_dhcp_reservation = true;
              });
            } else {
              deviceModel.createDHCPAddress({
                ip: deviceIP.ip,
                hardwareAddress: curMAC,
                enable: true
              }, pidToSearchForStaticAddressMatch).then(function() {
                reservedIP = deviceIP.ip;
                addressPromise.resolve(void 0);
              }).fail(function(err) {
                errorConsole.error("Could not create static DHCP address entry: %o", err);
                addressPromise.reject(err);
                inuse_dhcp_reservation = true;
              });
            }
          }).fail(function(e) {
            errorConsole.error("Unable to retrieve DHCP static addresses from default pool: %s", e);
            addressPromise.reject(e);
          });
        } else {
          var matchingDHCPAddressPID;
          var subPromises = [];
          var d1 = Q.defer();
          deviceModel.findDHCPAddresses({pid: 1}).then(function(data) {
            _.each(data, function(obj) {
              if (caseInsensitiveCompareStrings(obj.hardwareAddress, curMAC)) {
                matchingDHCPAddressUID = obj.uid;
                matchingDHCPAddressPID = 1;
              }
            });
            d1.resolve(void 0);
          }).fail(function(err) {
            errorConsole.error("Could not find dhcp addresses on pid 1: %o", err);
          });
          subPromises.push(d1.promise);
          var d2 = Q.defer();
          deviceModel.findDHCPAddresses({pid: 2}).then(function(data) {
            _.each(data, function(obj) {
              if (caseInsensitiveCompareStrings(obj.hardwareAddress, curMAC)) {
                matchingDHCPAddressUID = obj.uid;
                matchingDHCPAddressPID = 2;
              }
            });
            d2.resolve(void 0);
          }).fail(function(err) {
            errorConsole.error("Could not find dhcp addresses on pid 2: %o", err);
          });
          subPromises.push(d2.promise);
          Q.all(subPromises).then(function() {
            if (matchingDHCPAddressUID) {
              deviceModel.removeDHCPAddress(matchingDHCPAddressUID, matchingDHCPAddressPID).then(function() {
                addressPromise.resolve(addressPromise);
              }).fail(function(err) {
                errorConsole.error("Could not delete static DHCP address entry with uid: %s: %o", matchingDHCPAddressUID, err);
                addressPromise.reject(err);
              });
            } else {
              addressPromise.resolve(addressPromise);
            }
          });
        }
        Q.all(dhcpPromises).then(function() {
          updateDHCP.resolve(void 0);
        }).fail(function(err) {
          updateDHCP.reject(err);
        });
      } else {
        updateDHCP.resolve(void 0);
      }
      Q.allSettled(savePromises).then(function(results) {
        var unfulfilled = results.filter(function(result) {
          return result.state !== "fulfilled";
        });
        if (unfulfilled.length == 0) {
          deviceDetailsHelper.getDevice(device.uid).then(function(data) {
            saveDeferred.resolve({device: data.device});
          }).fail(function(err) {
            saveDeferred.resolve({});
          });
        } else if (unfulfilled.length == results.length) {
          errorConsole.error("Save failed completely");
          saveDeferred.reject({code: utilities.errors.SAVE_ERROR});
        } else {
          var error = {code: utilities.errors.SAVE_INCOMPLETE};
          if (inuse_dhcp_reservation) {
            _.extend(error, {validationErrors: [{
                fieldName: "ip",
                validationType: "inuse_dhcp_reservation"
              }]});
          }
          errorConsole.error("Save failed partially");
          saveDeferred.reject(error);
        }
      });
    }).fail(function() {
      errorConsole.error("Save failed completely");
      saveDeferred.reject({code: utilities.errors.SAVE_ERROR});
    });
    return saveDeferred.promise;
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/settings/fetchAdvancedNetworkSettings", ["lib/architecture/modemUI/models/network", "lib/architecture/wifi/consoles", "js/bundled/q", "app/lib/wifi/settings/AdvancedNetworkSettings", "lib/architecture/wifi/helpers/networkIds"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var networkRepository = require("lib/architecture/modemUI/models/network");
  var consoles_1 = require("lib/architecture/wifi/consoles");
  var Q = require("js/bundled/q");
  var AdvancedNetworkSettings_1 = require("app/lib/wifi/settings/AdvancedNetworkSettings");
  var networkIds_1 = require("lib/architecture/wifi/helpers/networkIds");
  exports.fetchAllAdvancedNetworkSettings = function() {
    return Q.all([exports.fetchAllPrimaryAdvancedNetworkSettings(), exports.fetchAllGuestAdvancedNetworkSettings()]).then(function(_a) {
      var primaryList = _a[0],
          guestList = _a[1];
      return ({
        primaryList: primaryList,
        guestList: guestList
      });
    });
  };
  exports.fetchAllPrimaryAdvancedNetworkSettings = function() {
    return Q.all(networkIds_1.getPrimaryNetworkIds().sort((a, b) => a - b).map(function(networkId) {
      return exports.fetchAdvancedNetworkSettings(networkId);
    }));
  };
  exports.fetchAllGuestAdvancedNetworkSettings = function() {
    return Q.all(networkIds_1.getGuestNetworkIds().sort((a, b) => a - b).map(function(networkId) {
      return exports.fetchAdvancedNetworkSettings(networkId);
    }));
  };
  exports.fetchAdvancedNetworkSettings = function(networkId) {
    return networkRepository.getWithCapability(AdvancedNetworkSettings_1.advancedSettingsPrototype, networkId).then(function(_a) {
      var networkDetails = _a.networkDetails,
          capability = _a.capability;
      return AdvancedNetworkSettings_1.advancedSettingsFromNetworkDetails(networkDetails, capability);
    })["catch"](function(err) {
      consoles_1.errorConsole.error("Unable to fetch advanced wireless settings for network " + networkId + ":", err);
    });
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/advancedsettings/bindToggles", ["app/lib/ui/OnOffToggle", "lib/wrapper/jquery", "npm:underscore@1.8.3", "app/lib/wifi/common/form/ArrayFieldParser", "app/lib/wifi/desktop/advancedsettings/SettingsPanel", "app/lib/wifi/desktop/advancedsettings/bindCommonSsidCheckbox"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var OnOffToggle_1 = require("app/lib/ui/OnOffToggle");
  var $ = require("lib/wrapper/jquery");
  var underscore_1 = require("npm:underscore@1.8.3");
  var ArrayFieldParser_1 = require("app/lib/wifi/common/form/ArrayFieldParser");
  var SettingsPanel_1 = require("app/lib/wifi/desktop/advancedsettings/SettingsPanel");
  var bindCommonSsidCheckbox_1 = require("app/lib/wifi/desktop/advancedsettings/bindCommonSsidCheckbox");
  var ToggleSelector = ".wireless-panel .onOffToggle";
  var ToggleInputSelector = "input";
  exports.bindToggles = function() {
    $(ToggleSelector).each(function(_idx, target) {
      var toggle = initToggle(target);
      toggle.on("toggle", useToggleHandler(toggle));
      toggle.on("error", useErrorHandler(toggle));
    });
  };
  var initToggle = function(target) {
    var toggle = new OnOffToggle_1.OnOffToggle(target);
    var isEnabled = getToggleInputState(toggle);
    toggle.setState(isEnabled);
    setPanelOverlayState(toggle, !isEnabled);
    return toggle;
  };
  var useToggleHandler = function(toggle) {
    return function(isEnabled) {
      setToggleInputState(toggle, isEnabled);
      setPanelOverlayState(toggle, !isEnabled);
      bindCommonSsidCheckbox_1.triggerCommonSsidSync();
    };
  };
  var useErrorHandler = function(toggle) {
    return function(err) {
      window.console.error("Wifi Toggle Error:", {
        err: err,
        toggle: toggle
      });
    };
  };
  var getToggleInputState = function(toggle) {
    return !underscore_1.isEmpty(getToggleInput(toggle).val());
  };
  var setToggleInputState = function(toggle, isEnabled) {
    if (isEnabled === void 0) {
      isEnabled = toggle.getState();
    }
    var $input = getToggleInput(toggle);
    $input.val(isEnabled ? "true" : "");
    $input.trigger("input");
  };
  var getToggleUid = function(toggle) {
    var fieldName = getToggleInput(toggle).attr("name");
    var uid = ArrayFieldParser_1.parseArrayFieldName(fieldName).uid;
    return uid;
  };
  var getToggleInput = function(toggle) {
    return $(toggle.getToggle()).find(ToggleInputSelector);
  };
  var setPanelOverlayState = function(toggle, isVisible) {
    if (isVisible === void 0) {
      isVisible = toggle.isOff();
    }
    var uid = getToggleUid(toggle);
    SettingsPanel_1.setPanelOverlay(getTogglePanelId(uid), isVisible);
  };
  var getTogglePanelId = function(uid) {
    return ({
      uid: uid,
      panel: SettingsPanel_1.SettingsPanel.All
    });
  };
  global.define = __define;
  return module.exports;
});

System.register("lib/architecture/wifi/statistics/helper", ["js/bundled/q", "lib/architecture/wifi/helpers/networkIds", "lib/architecture/wifi/statistics/calculateGuestStatTotals", "lib/architecture/wifi/statistics/NetworkStatistics"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var Q = require("js/bundled/q");
  var networkIds_1 = require("lib/architecture/wifi/helpers/networkIds");
  var calculateGuestStatTotals_1 = require("lib/architecture/wifi/statistics/calculateGuestStatTotals");
  var NetworkStatistics_1 = require("lib/architecture/wifi/statistics/NetworkStatistics");
  var fetchAllPrimaryStatistics = function() {
    return Q.all(networkIds_1.getPrimaryNetworkIds().sort((a, b) => a - b).map(function(networkId) {
      return NetworkStatistics_1.fetchNetworkStatistics(networkId);
    }));
  };
  var fetchAllGuestStatistics = function() {
    return Q.all(networkIds_1.getGuestNetworkIds().sort((a, b) => a - b).map(function(networkId) {
      return NetworkStatistics_1.fetchNetworkStatistics(networkId);
    }));
  };
  exports.fetchWirelessStatistics = function() {
    return Q.all([fetchAllPrimaryStatistics(), fetchAllGuestStatistics()]).then(function(_a) {
      var primaryList = _a[0],
          guestList = _a[1];
      return ({
        primaryList: primaryList,
        guestList: guestList,
        guestTotals: calculateGuestStatTotals_1.calculateGuestStatTotals(guestList)
      });
    });
  };
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/tools/monitoring", ["lib/wrapper/jquery", "js/bundled/q", "lib/modemUI/controller", "lib/modemUI/localization", "lib/architecture/modemUI/models/wanSsh", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/tools/monitoring", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var wanSshRepository = require("lib/architecture/modemUI/models/wanSsh");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/tools/monitoring");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var devicesByMAC = {};
  var context = {
    path: "advancedtools/monitoring",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/advancedtools/tools/monitoring"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "advancedtools"
    },
    loadContextData: function(contextData) {
      var groupDeferredResults = new $.Deferred();
      var L10n = localization.getTranslationsForLanguage();
      var isRemoteUser = contextData.application.user.isRemoteUser;
      var showRemoteDiagnostics = contextData.application.debug.featureDebugging.showRemoteDiagnostics;
      var wanSsh = null;
      Q.allSettled([wanSshRepository.getSingle(wanSshRepository.fullPrototype).then(function(data) {
        wanSsh = data;
      }).fail(function(err) {
        errorConsole.log("Unable to get WAN ssh details");
        return Q.reject(err);
      })]).then(function() {
        groupDeferredResults.resolve($.extend({}, contextData, {
          showRemoteDiagnostics: isRemoteUser || showRemoteDiagnostics,
          title: L10n.advancedTools.tools.monitoring,
          wanSsh: wanSsh
        }));
      });
      return groupDeferredResults.promise();
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/tools/diagnostics", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/tools/diagnostics", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/tools/diagnostics");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var context = {
    path: "advancedtools/diagnostics",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/advancedtools/tools/diagnostics"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "advancedtools"
    },
    loadContextData: function(contextData) {
      var deferred = new $.Deferred();
      var L10n = localization.getTranslationsForLanguage();
      deferred.resolve($.extend({}, contextData, {title: L10n.utilities.diagnostics.title}));
      return deferred.promise();
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/modem/wan", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/utilities", "lib/architecture/convert", "js/bundled/q", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/modem/wan", "lib/architecture/modemUI/models/wan", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var utilities = require("lib/modemUI/utilities");
  var convert = require("lib/architecture/convert");
  var Q = require("js/bundled/q");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/modem/wan");
  var wanModel = require("lib/architecture/modemUI/models/wan");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var context = {
    path: "advancedtools/wan",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/advancedtools/modem/wan"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "advancedtools"
    },
    loadContextData: function(contextData) {
      var L10n = localization.getTranslationsForLanguage();
      var groupDeferredResults = utilities.genDeferred();
      var promiseList = [];
      var p;
      var resultList = {wan: null};
      p = convert.toJQueryPromise(wanModel.getSingle(wanModel.advancedPrototype)).done(function(data) {
        resultList.wan = data;
      }).fail(function(err) {
        errorConsole.error("Unable to retrieve WAN info: %o", err);
        groupDeferredResults.reject(["Unable to retrieve WAN info."]);
      });
      promiseList.push(p);
      $.when.apply(this, promiseList).then(function() {
        groupDeferredResults.resolve($.extend({}, contextData, {
          wan: resultList.wan,
          title: L10n.myModem.wan.title
        }));
      });
      return groupDeferredResults.promise();
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.saveWAN = function(wan) {
    return Q(void 0).then(function() {
      return wanModel.update(wan);
    }).fail(function() {
      return Q.reject({code: utilities.errors.SAVE_ERROR});
    });
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/myservices/fibeTV", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "lib/architecture/services/ServiceManager", "app/lib/services/shopUri", "app/lib/services/serviceDetailFactoryG4", "lib/architecture/services/ServiceType", "app/lib/services/ServiceUiHelper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var ServiceManager = require("lib/architecture/services/ServiceManager");
  var shopUri = require("app/lib/services/shopUri");
  var detailFactory = require("app/lib/services/serviceDetailFactoryG4");
  var ServiceType = require("lib/architecture/services/ServiceType");
  var ServiceUiHelper = require("app/lib/services/ServiceUiHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/myservices/fibeTV",
    parent: "#center-content-myservice"
  };
  controller.registerView(view);
  var appContext = null;
  var servicesHelper = null;
  view.getInfoButton = function() {
    return $("#iptvInfo");
  };
  view.handleInfoButtonClick = function() {
    window.location.href = shopUri(ServiceType.IPTV);
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.getInfoButton().click(view.handleInfoButtonClick);
    appContext = data.appContext;
    servicesHelper = data.appContext.servicesHelper;
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  function getAppContext() {
    return appContext;
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/popup/myservices/wirelessinternetbackup", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/localization", "lib/architecture/modemUI/models/wirelessInternetBackup", "app/lib/popup/PopupHelper", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var wibModel = require("lib/architecture/modemUI/models/wirelessInternetBackup");
  var PopupHelper = require("app/lib/popup/PopupHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/popup/myservices/wirelessinternetbackup",
    parent: "#left-content"
  };
  controller.registerView(view);
  var appContext = null;
  var currentWibStatus = null;
  var currentHotspots = [];
  var statusListener = null;
  var L10n = localization.getTranslationsForLanguage();
  view.getCloseButton = function() {
    return $("#closePopup");
  };
  view.getMainContainer = function() {
    return $("#popup-container");
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.popupHelper = new PopupHelper(view, data);
    appContext = data.appContext;
    currentWibStatus = data.contextData.wibStatus || {};
    var hotspots = data.contextData.hotspots || [];
    currentHotspots = hotspots;
    
    // Bind close button handlers immediately so the popup can always be closed
    bindEventHandlers();
    // Use setTimeout to ensure DOM is fully loaded before manipulating non-critical UI
    setTimeout(function() {
      updateWibUI(currentWibStatus, hotspots);
      updateSpeedTestTileState(currentWibStatus);
      startStatusListener();
    }, 0);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
    if (currentWibStatus) {
      updateSpeedTestTileState(currentWibStatus);
    }
    stopStatusListener();
    unbindEventHandlers();
  };
  function updateWibUI(wibStatus, hotspots) {
    try {
      var container = $("#wirelessInternetBackup");
      var toggle = $("#wibHeaderToggle");
      var noDevicesMsg = $("#wibNoDevices");
      var devicesTableContainer = $("#wibDevicesTableContainer");
      var devicesTableBody = $("#wibDevicesTableBody");
      var performanceWarning = $("#wibPerformanceWarning");
      
      var isEnabled = wibStatus.Enable === true;
      toggle.attr("state", isEnabled ? "on" : "off");
      
    if (hotspots && Array.isArray(hotspots) && hotspots.length > 0) {
      noDevicesMsg.hide();
      devicesTableContainer.show();
      devicesTableBody.empty();
      hotspots.forEach(function(hotspot, index) {
        var row = $("<tr>");
        var deviceName = hotspot.Nickname || hotspot.nickname || hotspot.Name || hotspot.name || "Unknown Device";
        row.append($("<td>").css("padding", "12px").text(deviceName));
        
        // Device is connected only when BOTH hotspot.Status is true AND BackupWanStatus is true AND SSID matches SSID_in_use
        var isHotspotActive = hotspot.Status === true || hotspot.Status === "true";
        var isBackupWanActive = wibStatus.BackupWanStatus === true || wibStatus.BackupWanStatus === "true";
        var isConnected = isHotspotActive && isBackupWanActive && (hotspot.SSID === wibStatus.SSID_in_use);
        
        // Get localized status text with fallback
        var statusText;
        if (isConnected) {
          statusText = (L10n && L10n.myServices && L10n.myServices.wirelessInternetBackup && L10n.myServices.wirelessInternetBackup.connected) 
            ? L10n.myServices.wirelessInternetBackup.connected 
            : "Connected";
        } else {
          statusText = (L10n && L10n.myServices && L10n.myServices.wirelessInternetBackup && L10n.myServices.wirelessInternetBackup.configured) 
            ? L10n.myServices.wirelessInternetBackup.configured 
            : "Configured";
        }
        
        row.append($("<td>").css("padding", "12px").text(statusText));
        var ssid = hotspot.SSID || "N/A";
        row.append($("<td>").css("padding", "12px").text(ssid));
        devicesTableBody.append(row);
      });
    } else {
      devicesTableContainer.hide();
      noDevicesMsg.show();
    }
    // Show performance warning when WIB is enabled AND backup WAN is active
    var isBackupWanActive = wibStatus.BackupWanStatus === true || wibStatus.BackupWanStatus === "true";
    if (isEnabled && isBackupWanActive) {
      performanceWarning.show();
    } else {
      performanceWarning.hide();
    }
    } catch (error) {
      errorConsole.error("WIB UI Update: Error occurred", error);
    }
  }
  function bindEventHandlers() {
    $("#wibHeaderToggle").on("click", handleToggleClick);
    $("#wibCloseButton").on("click", handleCloseClick);
    $("#closePopup").unbind("click").on("click", handleCloseClick);
  }
  function unbindEventHandlers() {
    $("#wibHeaderToggle").off("click", handleToggleClick);
    $("#wibCloseButton").off("click", handleCloseClick);
    $("#closePopup").off("click", handleCloseClick);
  }
  function handleToggleClick(e) {
    e.preventDefault();
    var toggle = $("#wibHeaderToggle");
    var currentState = toggle.attr("state");
    var newEnableValue = currentState === "on" ? false : true;
    
    toggle.attr("state", "disabled");
    wibModel.update({Enable: newEnableValue}).then(function() {
      var newState = newEnableValue === true ? "on" : "off";
      toggle.attr("state", newState);
      currentWibStatus.Enable = newEnableValue;
      // Re-fetch status to get updated BackupWanStatus
      return wibModel.getStatus();
    }).then(function(updatedStatus) {
      if (updatedStatus) {
        currentWibStatus = updatedStatus;
        updateSpeedTestTileState(updatedStatus);
      }
    }).fail(function(err) {
      errorConsole.error("WIB Toggle: Update failed", err);
      toggle.attr("state", currentState);
      alert("Failed to update Wireless Internet Backup setting. Please try again.");
    });
  }
  function updateSpeedTestTileState(wibStatus) {
    var speedTestTile = $("#speedTestContainer");
    var speedTestLink = $('a[href="speedtest"]');
    var fibeTvTile = $("#fibeTvContainer");
    var fibeTvLink = $('a[href="myservices"]').has("#fibeTvContainer");
    var fibeVoiceTile = $("#fibeVoiceContainer");
    var fibeVoiceLink = $('a[href="myservices"]').has("#fibeVoiceContainer");
    var backupWanActive = wibStatus.BackupWanStatus === true || wibStatus.BackupWanStatus === "true";
    
    if (backupWanActive) {
      speedTestTile.addClass("disabled").css({
        "opacity": "0.5",
        "filter": "grayscale(100%)",
        "pointer-events": "none"
      });
      speedTestLink.css("pointer-events", "none");
      
      // Grey out TV tile and set status to "unavailable"
      fibeTvTile.addClass("disabled").css({
        "opacity": "0.5",
        "filter": "grayscale(100%)",
        "pointer-events": "none"
      });
      fibeTvLink.css("pointer-events", "none");
      fibeTvTile.attr("status", "UNAVAILABLE");
      fibeTvTile.find(".statusLine").text("Unavailable").css("background-color", "#999999");
      
      // Grey out Voice tile and set status to "unavailable"
      fibeVoiceTile.addClass("disabled").css({
        "opacity": "0.5",
        "filter": "grayscale(100%)",
        "pointer-events": "none"
      });
      fibeVoiceLink.css("pointer-events", "none");
      fibeVoiceTile.attr("status", "UNAVAILABLE");
      fibeVoiceTile.find(".statusLine").text("Unavailable").css("background-color", "#999999");

    } else {
      speedTestTile.removeClass("disabled").css({
        "opacity": "1",
        "filter": "none",
        "pointer-events": "auto"
      });
      speedTestLink.css("pointer-events", "auto");
   
      // Re-enable TV tile
      fibeTvTile.removeClass("disabled").css({
        "opacity": "1",
        "filter": "none",
        "pointer-events": "auto"
      });
      fibeTvLink.css("pointer-events", "auto");
      
      // Re-enable Voice tile
      fibeVoiceTile.removeClass("disabled").css({
        "opacity": "1",
        "filter": "none",
        "pointer-events": "auto"
      });
      fibeVoiceLink.css("pointer-events", "auto");
    }
  }
  function handleCloseClick(e) {
    e.preventDefault();
    if (view.popupHelper) {
      view.popupHelper.redirect();
    } else {
      // Fallback: navigate back to dashboard if popupHelper is not yet initialized
      errorConsole.error("WIB: popupHelper not initialized on close, falling back to dashboard navigation");
      var currentApp = null;
      try {
        currentApp = require("app/lib/currentApplication")();
        currentApp.goToPage("dashboard");
      } catch (err) {
        window.location.hash = "#dashboard";
      }
    }
  }
  function startStatusListener() {
    try {
      statusListener = wibModel.listenToSingle(null, function(updatedStatus) {
        // Check if BackupWanStatus or Enable changed
        var backupWanChanged = currentWibStatus.BackupWanStatus !== updatedStatus.BackupWanStatus;
        var enableChanged = currentWibStatus.Enable !== updatedStatus.Enable;
        
        if (backupWanChanged || enableChanged) {
          currentWibStatus = updatedStatus;
          updateWibUI(currentWibStatus, currentHotspots);
          updateSpeedTestTileState(currentWibStatus);
        }
      });
    } catch (err) {
      errorConsole.error("WIB: Failed to start status listener", err);
    }
  }
  function stopStatusListener() {
    if (statusListener) {
      try {
        statusListener.close();
        statusListener = null;
      } catch (err) {
        errorConsole.error("WIB: Error stopping status listener", err);
      }
    }
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/managewifi/bindSaveButton", ["app/lib/wifi/desktop/managewifi/formState", "lib/wrapper/jquery", "app/lib/wifi/settings/BasicNetworkUpdateSettings", "app/lib/wifi/common/form/extractStateArrays", "app/lib/wifi/form-new/groupNetworkUpdates", "lib/architecture/wifi/helpers/networkIds", "js/bundled/q", "app/lib/wifi/common/form/formActivityOverlay", "app/lib/wifi/form-new/propagateSettings", "lib/architecture/wifi/helpers/cleanUndefined", "lib/architecture/wifi/networkRepository", "lib/architecture/plume/plumeRepository", "app/lib/wifi/common/form/handleSaveSuccess", "app/lib/wifi/common/form/handleSaveFailure", "app/lib/wifi/common/form/clearFieldValidationMessages", "app/lib/wifi/settings/uniqueSsidValidator", "app/lib/wifi/form-new/throwRejected", "app/lib/wifi/desktop/managewifi/applySecurityModeSettings", "app/lib/wifi/settings/enforcedClone/isEnforcedClone", "app/lib/wifi/settings/enforcedClone/getEnforcedMain", "app/lib/wifi/common/form/WithUid"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __assign = (this && this.__assign) || Object.assign || function(t) {
    for (var s,
        i = 1,
        n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s)
        if (Object.prototype.hasOwnProperty.call(s, p))
          t[p] = s[p];
    }
    return t;
  };
  exports.__esModule = true;
  var formState_1 = require("app/lib/wifi/desktop/managewifi/formState");
  var $ = require("lib/wrapper/jquery");
  var BasicNetworkUpdateSettings_1 = require("app/lib/wifi/settings/BasicNetworkUpdateSettings");
  var extractStateArrays_1 = require("app/lib/wifi/common/form/extractStateArrays");
  var groupNetworkUpdates_1 = require("app/lib/wifi/form-new/groupNetworkUpdates");
  var networkIds_1 = require("lib/architecture/wifi/helpers/networkIds");
  var Q = require("js/bundled/q");
  var formActivityOverlay_1 = require("app/lib/wifi/common/form/formActivityOverlay");
  var propagateSettings_1 = require("app/lib/wifi/form-new/propagateSettings");
  var cleanUndefined_1 = require("lib/architecture/wifi/helpers/cleanUndefined");
  var networkRepository_1 = require("lib/architecture/wifi/networkRepository");
  var plumeRepository_1 = require("lib/architecture/plume/plumeRepository");
  var handleSaveSuccess_1 = require("app/lib/wifi/common/form/handleSaveSuccess");
  var handleSaveFailure_1 = require("app/lib/wifi/common/form/handleSaveFailure");
  var clearFieldValidationMessages_1 = require("app/lib/wifi/common/form/clearFieldValidationMessages");
  var uniqueSsidValidator_1 = require("app/lib/wifi/settings/uniqueSsidValidator");
  var throwRejected_1 = require("app/lib/wifi/form-new/throwRejected");
  var applySecurityModeSettings_1 = require("app/lib/wifi/desktop/managewifi/applySecurityModeSettings");
  var isEnforcedClone_1 = require("app/lib/wifi/settings/enforcedClone/isEnforcedClone");
  var getEnforcedMain_1 = require("app/lib/wifi/settings/enforcedClone/getEnforcedMain");
  var WithUid_1 = require("app/lib/wifi/common/form/WithUid");
  var SaveButtonSelector = "#form-save";
  exports.bindSaveButton = function() {
    $(SaveButtonSelector).on("click", function(e) {
      e.preventDefault();
      handleSaveClicked();
    });
    var handleFormChanged = function() {
      $(SaveButtonSelector).prop("disabled", !formState_1.isFormStateChanged());
    };
    handleFormChanged();
    formState_1.bindFormStateChangeHandler(handleFormChanged);
  };
  var handleSaveClicked = function() {
    return Q(undefined).then(clearFieldValidationMessages_1.clearFieldValidationMessages).then(formActivityOverlay_1.showActivityOverlay).then(getFormState).tap(function(data) {
      return logData("form state", data);
    }).then(processFormUpdates).tap(function(data) {
      return logData("form updates", data);
    }).tap(validateFormUpdates).then(saveFormUpdates).tap(function(data) {
      return logData("form success", data);
    }).then(handleSaveSuccess_1.handleSaveSuccess)["catch"](handleSaveFailure_1.handleSaveFailure)["finally"](formActivityOverlay_1.hideActivityOverlay).done();
  };
  var logData = function(message, data) {};
  var getFormState = function() {
    return __assign({
      isPlumeStateChanged: formState_1.formState.plumeEnabledState.isStateChanged(),
      isPlumeEnabled: formState_1.formState.plumeEnabledState.getState(),
      isGuestStateChanged: formState_1.formState.guestEnabledState.isStateChanged(),
      isGuestEnabled: formState_1.formState.guestEnabledState.getState()
    }, getWirelessNetworkSettings(formState_1.formState.formInputState.getState()));
  };
  var processFormUpdates = function(_a) {
    var isPlumeStateChanged = _a.isPlumeStateChanged,
        isPlumeEnabled = _a.isPlumeEnabled,
        isGuestStateChanged = _a.isGuestStateChanged,
        isGuestEnabled = _a.isGuestEnabled,
        primaryList = _a.primaryList,
        guestList = _a.guestList;
    return {
      networkUpdates: getPrimaryUpdates(primaryList, isPlumeEnabled).concat(getGuestUpdates(guestList, isGuestStateChanged ? isGuestEnabled : undefined)),
      plumeUpdates: getPlumeUpdates(isPlumeEnabled, isPlumeStateChanged)
    };
  };
  var getWirelessNetworkSettings = function(formInputData) {
    return groupNetworkUpdates_1.groupNetworkUpdates(extractStateArrays_1.extractStateArrays(formInputData));
  };
  var getPrimaryUpdates = function(list, isPlumeEnabled) {
    var mainPrimary = list[0];
    var updatedList = isPlumeEnabled || list.length === 1 ? propagatePrimary(mainPrimary) : propagateToEnforcedClones(list);
    return updatedList.map(applySecurityModeSettings_1.applySecurityModeSettings).map(BasicNetworkUpdateSettings_1.basicUpdateToNetworkPrototype);
  };
  var propagatePrimary = function(update) {
    return propagateSettings_1.propagateBasicNetworkSettings(update, networkIds_1.getPrimaryNetworkIds());
  };
  var propagateToEnforcedClones = function(list) {
    var cloneUpdates = networkIds_1.getPrimaryNetworkIds().filter(isEnforcedClone_1.isEnforcedClone).map(cloneFromMain(list)).filter(function(clone) {
      return !!clone;
    });
    return list.concat(cloneUpdates);
  };
  var cloneFromMain = function(list) {
    return function(uid) {
      var mainId = getEnforcedMain_1.getEnforcedMain(uid);
      var main = list.filter(WithUid_1.includeByUid([mainId]))[0];
      if (main) {
        var clone = propagateSettings_1.propagateBasicNetworkSettings(main, [uid])[0];
        if (clone) {
          return clone;
        }
      }
      window.console.error("Unable to find priamry settings for:", mainId);
    };
  };
  var getGuestUpdates = function(list, isGuestEnabled) {
    var mainGuest = list[0];
    if (list.length > 1) {
      window.console.warn("Unexpected multiple guest network settings");
    }
    return propagateGuest(setEnabledState(mainGuest, isGuestEnabled)).map(applySecurityModeSettings_1.applySecurityModeSettings).map(BasicNetworkUpdateSettings_1.basicUpdateToNetworkPrototype);
  };
  var propagateGuest = function(update) {
    return propagateSettings_1.propagateBasicNetworkSettings(update, networkIds_1.getGuestNetworkIds());
  };
  var setEnabledState = function(update, isEnabled) {
    return cleanUndefined_1.cleanUndefined(__assign({}, update, {isEnabled: isEnabled}));
  };
  var getPlumeUpdates = function(isEnabled, isChanged) {
    return isChanged ? [{isEnabled: isEnabled}] : [];
  };
  var validateFormUpdates = function(updates) {
    var networkUpdates = updates.networkUpdates;
    return Q.allSettled(networkUpdates.map(uniqueSsidValidator_1.uniqueSsidValidator(networkUpdates)).concat(networkUpdates.map(networkRepository_1.validateNetworkData))).then(throwRejected_1.throwRejected);
  };
  var saveFormUpdates = function(updates) {
    var networkUpdates = updates.networkUpdates,
        plumeUpdates = updates.plumeUpdates;
    return Q.allSettled(networkUpdates.map(networkRepository_1.saveNetworkData).concat(plumeUpdates.map(plumeRepository_1.savePlumeData))).then(throwRejected_1.throwRejected);
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/advancedsettings/load", ["js/bundled/q", "lib/architecture/localization/helper", "app/lib/wifi/settings/fetchAdvancedNetworkSettings", "app/lib/wifi/settings/haveCommonSettings", "lib/architecture/wifi/fetchIsCommonPrimarySsid", "app/lib/wifi/settings/getMainSettings"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __assign = (this && this.__assign) || Object.assign || function(t) {
    for (var s,
        i = 1,
        n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s)
        if (Object.prototype.hasOwnProperty.call(s, p))
          t[p] = s[p];
    }
    return t;
  };
  exports.__esModule = true;
  var Q = require("js/bundled/q");
  var helper_1 = require("lib/architecture/localization/helper");
  var fetchAdvancedNetworkSettings_1 = require("app/lib/wifi/settings/fetchAdvancedNetworkSettings");
  var haveCommonSettings_1 = require("app/lib/wifi/settings/haveCommonSettings");
  var fetchIsCommonPrimarySsid_1 = require("lib/architecture/wifi/fetchIsCommonPrimarySsid");
  var getMainSettings_1 = require("app/lib/wifi/settings/getMainSettings");
  exports.load = function(baseContextData) {
    return Q.all([fetchAdvancedNetworkSettings_1.fetchAllAdvancedNetworkSettings(), fetchIsCommonPrimarySsid_1.fetchIsCommonPrimarySsid()]).then(function(_a) {
      var networkSettings = _a[0],
          isCommonPrimary = _a[1];
      var mainGuest = getMainSettings_1.getMainSettings(networkSettings.guestList);
      var isCommonSettings = haveCommonSettings_1.haveCommonSettings(networkSettings.primaryList);
      return __assign({}, baseContextData, {
        primaryList: networkSettings.primaryList,
        guestList: [mainGuest],
        isCommonPrimary: isCommonPrimary && isCommonSettings,
        title: exports.getTitle()
      });
    });
  };
  exports.getTitle = function() {
    return helper_1.translate('manageWiFi.wireless.network_settings.title');
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/advancedsettings/handlePageLoaded", ["app/lib/popup/closePopup", "app/lib/popup/confirmNavigation", "app/lib/popup/popupPageHelper", "app/lib/wifi/common/flexTabs/bindFlexTabs", "app/lib/wifi/common/form/bindFormInputs", "app/lib/wifi/desktop/advancedsettings/formState", "app/lib/wifi/desktop/advancedsettings/bindCancelButton", "app/lib/wifi/desktop/advancedsettings/bindSaveButton", "app/lib/wifi/desktop/advancedsettings/formState", "app/lib/wifi/desktop/advancedsettings/pageBaseDef", "app/lib/wifi/form-new/bindSliderHandlers", "app/lib/wifi/desktop/advancedsettings/bindSecurityModeSelect", "app/lib/wifi/desktop/advancedsettings/bindToggles", "app/lib/wifi/desktop/advancedsettings/bindCommonSsidCheckbox", "app/lib/wifi/desktop/advancedsettings/bindAuthenticationInputs", "app/lib/wifi/desktop/advancedsettings/addEnforcedCloneOverlays"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var closePopup_1 = require("app/lib/popup/closePopup");
  var confirmNavigation_1 = require("app/lib/popup/confirmNavigation");
  var popupPageHelper_1 = require("app/lib/popup/popupPageHelper");
  var bindFlexTabs_1 = require("app/lib/wifi/common/flexTabs/bindFlexTabs");
  var bindFormInputs_1 = require("app/lib/wifi/common/form/bindFormInputs");
  var formState_1 = require("app/lib/wifi/desktop/advancedsettings/formState");
  var bindCancelButton_1 = require("app/lib/wifi/desktop/advancedsettings/bindCancelButton");
  var bindSaveButton_1 = require("app/lib/wifi/desktop/advancedsettings/bindSaveButton");
  var formState_2 = require("app/lib/wifi/desktop/advancedsettings/formState");
  var pageBaseDef_1 = require("app/lib/wifi/desktop/advancedsettings/pageBaseDef");
  var bindSliderHandlers_1 = require("app/lib/wifi/form-new/bindSliderHandlers");
  var bindSecurityModeSelect_1 = require("app/lib/wifi/desktop/advancedsettings/bindSecurityModeSelect");
  var bindToggles_1 = require("app/lib/wifi/desktop/advancedsettings/bindToggles");
  var bindCommonSsidCheckbox_1 = require("app/lib/wifi/desktop/advancedsettings/bindCommonSsidCheckbox");
  var bindAuthenticationInputs_1 = require("app/lib/wifi/desktop/advancedsettings/bindAuthenticationInputs");
  var addEnforcedCloneOverlays_1 = require("app/lib/wifi/desktop/advancedsettings/addEnforcedCloneOverlays");
  exports.handlePageLoaded = function(data) {
    formState_2.resetFormStateChangeHandlers();
    formState_2.initializeState(bindFormInputs_1.getFormData(), data.contextData);
    bindFlexTabs_1.bindFlexTabs();
    popupPageHelper_1.bindCloseButtonHandler(closeHandler);
    bindCancelButton_1.bindCancelButton(closeHandler);
    bindSaveButton_1.bindSaveButton();
    bindFormInputs_1.bindFormInputs(formState_1.formState.formInputState);
    bindAuthenticationInputs_1.bindAuthenticationInputs(formState_1.formState.formInputState);
    bindToggles_1.bindToggles();
    bindSliderHandlers_1.bindSliderHandlers();
    bindSecurityModeSelect_1.bindSecurityModeSelect();
    bindCommonSsidCheckbox_1.bindCommonSsidCheckbox();
    addEnforcedCloneOverlays_1.addEnforcedCloneOverlays();
  };
  var closeHandler = function() {
    return confirmNavigation_1.confirmNavigation(function() {
      return closePopup_1.closePopup(pageBaseDef_1.pageBaseDef.parent.backUrl);
    }, function() {
      return formState_1.isFormStateChanged();
    });
  };
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/tools/statistics", ["lib/wrapper/jquery", "js/bundled/q", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/dateTimeHelper", "lib/architecture/features", "lib/architecture/supportedFeaturesProvider", "lib/architecture/ethernet/helper", "lib/architecture/wifi/statistics/helper", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/tools/statistics", "lib/architecture/modemUI/models/network", "lib/architecture/modemUI/models/statsEthernet", "lib/architecture/modemUI/models/statsSFP", "lib/architecture/modemUI/models/statsFibre", "lib/architecture/modemUI/models/statsIGMP", "lib/architecture/modemUI/models/statsHPNA", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var dateTimeHelper = require("lib/modemUI/dateTimeHelper");
  var Features = require("lib/architecture/features");
  var supportedFeaturesProvider = require("lib/architecture/supportedFeaturesProvider").default;
  var ethernetHelper = require("lib/architecture/ethernet/helper");
  var fetchWirelessStatistics = require("lib/architecture/wifi/statistics/helper").fetchWirelessStatistics;
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/tools/statistics");
  var networkModel = require("lib/architecture/modemUI/models/network");
  var statsEthernetModel = require("lib/architecture/modemUI/models/statsEthernet");
  var statsSFPModel = require("lib/architecture/modemUI/models/statsSFP");
  var statsFibreModel = require("lib/architecture/modemUI/models/statsFibre");
  var statsIGMPModel = require("lib/architecture/modemUI/models/statsIGMP");
  var statsHPNAModel = require("lib/architecture/modemUI/models/statsHPNA");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var context = {
    path: "advancedtools/statistics",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/advancedtools/tools/statistics"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "advancedtools"
    },
    loadContextData: function(contextData) {
      var L10n = localization.getTranslationsForLanguage();
      var supportedFeatures = supportedFeaturesProvider.instance();
      var resultList = {
        ethernet: {},
        wireless: null,
        igmp: {},
        hpna: {}
      };
      var promiseList = [];
      var p;
      p = statsEthernetModel.getLANStats(statsEthernetModel.advancedPrototype).then(function(data) {
        resultList.ethernet.lan1 = data[0];
        resultList.ethernet.lan2 = data[1];
        resultList.ethernet.lan3 = data[2];
        resultList.ethernet.lan4 = data[3];
      }).catch(function(e) {
        errorConsole.error("Unable to retrieve ethernet stats data for LAN:", e);
      });
      promiseList.push(p);
      if (supportedFeatures[Features.WAN]) {
        p = statsEthernetModel.getWANStats(statsEthernetModel.advancedPrototype).then(function(data) {
          resultList.ethernet.wan = data[0];
        }).catch(function(e) {
          errorConsole.error("Unable to retrieve ethernet stats data for WAN:", e);
        });
        promiseList.push(p);
      }
      resultList.ethernet.sfpEnabled = supportedFeatures[Features.SFP];
      if (resultList.ethernet.sfpEnabled) {
        p = statsSFPModel.getFirst(statsEthernetModel.advancedPrototype).then(function(data) {
          resultList.ethernet.sfp = data;
        }).catch(function(e) {
          errorConsole.error("Unable to retrieve ethernet stats data for SFP:", e);
        });
        promiseList.push(p);
      }
      if (ethernetHelper.supportsEthernet10G()) {
        p = ethernetHelper.fetchInterfaceStatisticsFor10G().then(function(data) {
          resultList.ethernet.tenG = data;
        }).catch(function(e) {
          errorConsole.error("Unable to retrieve ethernet stats data for 10G LAN:", e);
        });
        promiseList.push(p);
      }
      if (supportedFeatures[Features.ONT]) {
        p = statsFibreModel.getFibreStats(statsFibreModel.advancedPrototype).then(function(data) {
          resultList.ethernet.fibre = data;
        }).catch(function(e) {
          errorConsole.error("Unable to retrieve ethernet stats data for Fibre:", e);
        });
        promiseList.push(p);
      }
      promiseList.push(fetchWirelessStatistics().then(function(wirelessStats) {
        resultList.wireless = wirelessStats;
      }));
      var isIGMPSupported = supportedFeatures[Features.IGMP];
      if (isIGMPSupported) {
        p = statsIGMPModel.getSingle(statsIGMPModel.generalPrototype).then(function(data) {
          resultList.igmp.general = data;
        }).catch(function(e) {
          errorConsole.error("Unable to retrieve IGMP stats  - general data: %o", e);
        });
        promiseList.push(p);
        p = statsIGMPModel.findStreams(statsIGMPModel.streamPrototype).then(function(data) {
          for (var i = 0; i < data.length; i++) {
            data[i].dateTimeFirstAccess = formatDateString(data[i].dateTimeFirstAccess);
            data[i].dateTimeLastReportMsg = formatDateString(data[i].dateTimeLastReportMsg);
          }
          resultList.igmp.streams = data;
        }).catch(function(e) {
          errorConsole.error("Unable to retrieve IGMP stats  - streams data: %o", e);
        });
        promiseList.push(p);
      }
      if (supportedFeatures[Features.SBIG] && supportedFeatures[Features.HPNA]) {
        p = statsHPNAModel.getSingle(statsHPNAModel.advancedPrototype).then(function(data) {
          resultList.hpna = data;
        }).catch(function(e) {
          errorConsole.error("Unable to retrieve hpna stats data: %o", e);
        });
        promiseList.push(p);
      }
      const dataPromise = Q.all(promiseList).then(function() {
        return resultList;
      });
      return $.Deferred(function(def) {
        def.resolve($.extend(contextData, {
          title: L10n.utilities.statistics.title,
          isIGMPSupported: isIGMPSupported,
          Features: supportedFeatures,
          dataPromise: dataPromise
        }));
      }).promise();
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.reloadPage = function(tab) {
    var contextData = {currentTab: tab};
    controller.reloadCurrentAppContext(contextData);
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  function formatDateString(str) {
    return dateTimeHelper.formatDateTime(str);
  }
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/myservices", ["lib/wrapper/jquery", "npm:underscore@1.8.3", "js/bundled/q", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/utilities", "lib/architecture/services/ServiceManager", "app/lib/services/gui4/MyServicesHelper", "lib/architecture/convert", "lib/architecture/features", "lib/architecture/supportedFeaturesProvider", "lib/architecture/modemUI/models/fibeInternetService", "lib/architecture/modemUI/models/fibeTVService", "lib/architecture/modemUI/models/serviceStatus", "lib/architecture/modemUI/models/fibeVoiceService", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/myservices/myservices", "app/desktop/views/layout/popup/myservices/internet", "app/desktop/views/layout/popup/myservices/fibeTV", "app/desktop/views/layout/popup/myservices/fibeVoice", "app/desktop/views/layout/popup/myservices/wirelessinternetbackup", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var _ = require("npm:underscore@1.8.3");
  var Q = require("js/bundled/q");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var utilities = require("lib/modemUI/utilities");
  var ServiceManager = require("lib/architecture/services/ServiceManager");
  var MyServicesHelper = require("app/lib/services/gui4/MyServicesHelper");
  var convert = require("lib/architecture/convert");
  var Features = require("lib/architecture/features");
  var supportedFeaturesProvider = require("lib/architecture/supportedFeaturesProvider").default;
  var fibeInternetServiceModel = require("lib/architecture/modemUI/models/fibeInternetService");
  var fibeTvServiceModel = require("lib/architecture/modemUI/models/fibeTVService");
  var serviceStatusModel = require("lib/architecture/modemUI/models/serviceStatus");
  var fibeVoiceServiceModel = require("lib/architecture/modemUI/models/fibeVoiceService");
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/myservices/myservices");
  require("app/desktop/views/layout/popup/myservices/internet");
  require("app/desktop/views/layout/popup/myservices/fibeTV");
  require("app/desktop/views/layout/popup/myservices/fibeVoice");
  require("app/desktop/views/layout/popup/myservices/wirelessinternetbackup");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var context = {
    path: "myservices",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{
          path: "layout/popup/myservices/myservices",
          children: [{path: "layout/popup/myservices/internet"}, {path: "layout/popup/myservices/fibeTV"}, {path: "layout/popup/myservices/fibeVoice"}]
        }]
      }]},
    loadContextData: function(contextData) {
      var groupDeferredResults = $.Deferred();
      var L10n = localization.getTranslationsForLanguage();
      var promiseList = [];
      var p;
      var resultList = {
        internet: null,
        tv: null,
        voip: {
          voipService: null,
          voipLine1Enabled: null,
          voipLine2Enabled: null
        }
      };
      var internetService = ServiceManager.getInstance().getInternetService();
      var showInternetCredentialsForm = internetService.usesPpp();
      p = convert.toJQueryPromise(fibeInternetServiceModel.getSingle(fibeInternetServiceModel.advancedPrototype)).done(function(data) {
        resultList.internet = data;
      }).fail(function(jqXHR, textStatus, errorThrown) {
        infoConsole.log("Unable to retrieve Internet service data.");
      });
      promiseList.push(p);
      if (servicesHelper.isTvSupported()) {
        p = convert.toJQueryPromise(fibeTvServiceModel.getSingle(fibeTvServiceModel.advancedPrototype)).done(function(data) {
          resultList.tv = data;
        }).fail(function(err) {
          errorConsole.error("Unable to retrieve TV service data: %o", err);
        });
        promiseList.push(p);
      }
      if (servicesHelper.isVoiceSupported()) {
        p = getVoipDetails().done(function(data) {
          resultList.voip.voipService = data.voipService;
          resultList.voip.voipLine1Enabled = data.voipLine1Enabled;
          resultList.voip.voipLine2Enabled = data.voipLine2Enabled;
        }).fail(function(err) {
          errorConsole.error("Unable to retrieve Voice service data: %o", err);
        });
        promiseList.push(p);
      }
      $.when.apply(this, promiseList).then(function() {
        var serviceManager = ServiceManager.getInstance();
        var tvService = serviceManager.getTvService();
        var voiceService = serviceManager.getVoiceService();
        groupDeferredResults.resolve($.extend({}, contextData, {
          title: L10n.myServices.title,
          isFibeTvVisible: tvService.isVisible(),
          isFibeVoiceVisible: voiceService.isVisible(),
          showInternetCredentialsForm: showInternetCredentialsForm,
          internet: resultList.internet,
          tv: resultList.tv,
          voipService: resultList.voip.voipService,
          voipLine1Enabled: resultList.voip.voipLine1Enabled,
          voipLine2Enabled: resultList.voip.voipLine2Enabled,
          isIPv6Enabled: supportedFeaturesProvider.testFeatures(Features.IPv6Supported)
        }));
      });
      return groupDeferredResults.promise();
    },
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "dashboard"
    }
  };
  controller.registerAppContext(context);
  var servicesHelper = (context.servicesHelper = new MyServicesHelper());
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
    servicesHelper.startListening();
    servicesHelper.refreshServices();
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  context.getVoipDetails = function() {
    return getVoipDetails();
  };
  context.listenToFibeVoiceChange = function(callback) {
    return Q(void 0).then(function() {
      var prototype = _.extend({}, fibeVoiceServiceModel.line1NumberPrototype, fibeVoiceServiceModel.line2NumberPrototype);
      var promises = _.map(prototype, function(e, property) {
        var propPrototype = {};
        propPrototype[property] = null;
        return fibeVoiceServiceModel.listenToSingle(propPrototype, function(v) {
          var propResult = {};
          propResult[property] = v;
          callback(propResult);
        });
      });
      return Q.all(promises);
    });
  };
  context.isVoipLineEnabled = function(state) {
    return serviceStatusModel.isVoipLineEnabled(state);
  };
  context.saveInternetCredential = function(credential) {
    var d = $.Deferred();
    fibeInternetServiceModel.validate(credential).then(function() {
      fibeInternetServiceModel.update(credential).then(function() {
        d.resolve();
      }).fail(function(err) {
        errorConsole.error(err);
        d.reject({code: utilities.errors.SAVE_ERROR});
      });
    }).fail(function(err) {
      errorConsole.error("Error: %o", err);
      d.reject($.extend({}, err, {code: utilities.errors.VALIDATION_ERROR}));
    });
    return d.promise();
  };
  function getVoipDetails() {
    var d = new $.Deferred();
    fibeVoiceServiceModel.getSingle(fibeVoiceServiceModel.advancedPrototype).then(function(data) {
      d.resolve({
        voipService: data,
        voipLine1Enabled: context.isVoipLineEnabled(data.line1Enabled),
        voipLine2Enabled: context.isVoipLineEnabled(data.line2Enabled)
      });
    }).fail(function(err) {
      d.reject(err);
    });
    return d.promise();
  }
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/dashboard/myservices", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/uiHelper", "lib/architecture/services/ServiceManager", "app/lib/services/gui4/TileUpdateHandler", "lib/modemUI/debug", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var uiHelper = require("lib/modemUI/uiHelper");
  var ServiceManager = require("lib/architecture/services/ServiceManager");
  var ServiceTileUpdateHandler = require("app/lib/services/gui4/TileUpdateHandler");
  var debug = require("lib/modemUI/debug");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var view = {
    path: "layout/dashboard/myservices",
    parent: "#myServices",
    loadContextData: function(contextData) {
      var deferred = new $.Deferred();
      var serviceManager = ServiceManager.getInstance();
      var tvService = serviceManager.getTvService();
      var voiceService = serviceManager.getVoiceService();
      deferred.resolve($.extend({}, contextData, {
        isFibeTvVisible: tvService.isVisible(),
        isFibeVoiceVisible: voiceService.isVisible()
      }));
      return deferred.promise();
    }
  };
  controller.registerView(view);
  view.serviceUpdateHandler = new ServiceTileUpdateHandler();
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.serviceUpdateHandler.startListening();
    view.serviceUpdateHandler.refreshAll();
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/advancedtools/wifi/wps", ["lib/wrapper/jquery", "js/bundled/q", "lib/modemUI/controller", "lib/modemUI/localization", "lib/modemUI/gatewayInfo", "lib/modemUI/utilities", "lib/architecture/convert", "app/lib/wifi/wps/WpsPageHelper", "app/desktop/views/layout/popup/popup", "app/desktop/views/layout/popup/advancedtools/wifi/wps", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var controller = require("lib/modemUI/controller");
  var localization = require("lib/modemUI/localization");
  var gatewayInfo = require("lib/modemUI/gatewayInfo");
  var utilities = require("lib/modemUI/utilities");
  var convert = require("lib/architecture/convert");
  var WpsPageHelperLib = require("app/lib/wifi/wps/WpsPageHelper");
  var updateContextData = WpsPageHelperLib.updateContextData;
  require("app/desktop/views/layout/popup/popup");
  require("app/desktop/views/layout/popup/advancedtools/wifi/wps");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var context = {
    path: "advancedtools/wps",
    type: controller.CONTEXT_POPUP,
    scope: "body",
    views: {layout: [{
        path: "layout/popup/popup",
        children: [{path: "layout/popup/advancedtools/wifi/wps"}]
      }]},
    parent: {
      base: "body",
      path: "dashboard",
      backUrl: "advancedtools"
    },
    loadContextData: function(contextData) {
      var L10n = localization.getTranslationsForLanguage();
      var result = updateContextData(contextData, {title: L10n.manageWiFi.wps.title}).fail(function(err) {
        errorConsole.error("Unexpected error:", err, "initializing WPS controller");
        return contextData;
      });
      return convert.toJQueryPromise(result);
    }
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
  };
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/managewifi/load", ["js/bundled/q", "lib/architecture/localization/helper", "app/lib/wifi/settings/fetchBasicNetworkSettings", "app/lib/wifi/settings/haveCommonSettings", "lib/architecture/plume/checkPlumeEnabled", "app/lib/wifi/desktop/managewifi/extractSecurityModes", "lib/architecture/wifi/fetchIsCommonPrimarySsid", "app/lib/wifi/settings/enforcedClone/isManageablePrimaryNetwork", "app/lib/wifi/settings/getMainSettings"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __assign = (this && this.__assign) || Object.assign || function(t) {
    for (var s,
        i = 1,
        n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s)
        if (Object.prototype.hasOwnProperty.call(s, p))
          t[p] = s[p];
    }
    return t;
  };
  exports.__esModule = true;
  var Q = require("js/bundled/q");
  var helper_1 = require("lib/architecture/localization/helper");
  var fetchBasicNetworkSettings_1 = require("app/lib/wifi/settings/fetchBasicNetworkSettings");
  var haveCommonSettings_1 = require("app/lib/wifi/settings/haveCommonSettings");
  var checkPlumeEnabled_1 = require("lib/architecture/plume/checkPlumeEnabled");
  var extractSecurityModes_1 = require("app/lib/wifi/desktop/managewifi/extractSecurityModes");
  var fetchIsCommonPrimarySsid_1 = require("lib/architecture/wifi/fetchIsCommonPrimarySsid");
  var isManageablePrimaryNetwork_1 = require("app/lib/wifi/settings/enforcedClone/isManageablePrimaryNetwork");
  var getMainSettings_1 = require("app/lib/wifi/settings/getMainSettings");
  exports.load = function(baseContextData) {
    return Q.all([fetchBasicNetworkSettings_1.fetchAllBasicNetworkSettings(), checkPlumeEnabled_1.checkPlumeEnabled(), fetchIsCommonPrimarySsid_1.fetchIsCommonPrimarySsid()]).then(function(_a) {
      var networkSettings = _a[0],
          isPlumeEnabled = _a[1],
          isCommonPrimary = _a[2];
      var primaryList = networkSettings.primaryList,
          guestList = networkSettings.guestList;
      var mainPrimary = getMainSettings_1.getMainSettings(primaryList);
      var mainGuest = getMainSettings_1.getMainSettings(guestList);
      var manageablePrimaryList = primaryList.filter(isManageablePrimaryNetwork_1.isManageablePrimaryNetwork);
      return __assign({}, baseContextData, {
        primaryList: isCommonPrimary ? [mainPrimary] : manageablePrimaryList,
        guestList: [mainGuest],
        isPlumeEnabled: isPlumeEnabled,
        isCommonPrimary: isCommonPrimary && haveCommonSettings_1.haveCommonSettings(primaryList),
        title: exports.getTitle(),
        securityModes: extractSecurityModes_1.extractSecurityModes(primaryList.concat(guestList))
      });
    });
  };
  exports.getTitle = function() {
    return helper_1.translate('manageWiFi.title');
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/managewifi/handlePageLoaded", ["app/lib/popup/popupPageHelper", "app/lib/popup/closePopup", "app/lib/popup/confirmNavigation", "app/lib/wifi/common/flexTabs/bindFlexTabs", "app/lib/wifi/common/form/bindFormInputs", "app/lib/wifi/desktop/managewifi/bindCancelButton", "app/lib/wifi/desktop/managewifi/bindGuestToggle", "app/lib/wifi/desktop/managewifi/bindPlumeToggle", "app/lib/wifi/desktop/managewifi/bindSaveButton", "app/lib/wifi/desktop/managewifi/formState", "app/lib/wifi/desktop/managewifi/pageBaseDef", "app/lib/wifi/desktop/managewifi/bindAdvancedSettingsButton"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  exports.__esModule = true;
  var popupPageHelper_1 = require("app/lib/popup/popupPageHelper");
  var closePopup_1 = require("app/lib/popup/closePopup");
  var confirmNavigation_1 = require("app/lib/popup/confirmNavigation");
  var bindFlexTabs_1 = require("app/lib/wifi/common/flexTabs/bindFlexTabs");
  var bindFormInputs_1 = require("app/lib/wifi/common/form/bindFormInputs");
  var bindCancelButton_1 = require("app/lib/wifi/desktop/managewifi/bindCancelButton");
  var bindGuestToggle_1 = require("app/lib/wifi/desktop/managewifi/bindGuestToggle");
  var bindPlumeToggle_1 = require("app/lib/wifi/desktop/managewifi/bindPlumeToggle");
  var bindSaveButton_1 = require("app/lib/wifi/desktop/managewifi/bindSaveButton");
  var formState_1 = require("app/lib/wifi/desktop/managewifi/formState");
  var pageBaseDef_1 = require("app/lib/wifi/desktop/managewifi/pageBaseDef");
  var bindAdvancedSettingsButton_1 = require("app/lib/wifi/desktop/managewifi/bindAdvancedSettingsButton");
  exports.handlePageLoaded = function(data) {
    formState_1.resetFormStateChangeHandlers();
    formState_1.initializeState(bindFormInputs_1.getFormData(), data.contextData);
    bindFlexTabs_1.bindFlexTabs();
    bindAdvancedSettingsButton_1.bindAdvancedSettingsButton();
    popupPageHelper_1.bindCloseButtonHandler(closeHandler);
    bindCancelButton_1.bindCancelButton(closeHandler);
    bindSaveButton_1.bindSaveButton();
    bindPlumeToggle_1.bindPlumeToggle();
    bindGuestToggle_1.bindGuestToggle(formState_1.formState.guestEnabledState.getState());
    bindFormInputs_1.bindFormInputs(formState_1.formState.formInputState);
  };
  var closeHandler = function() {
    return confirmNavigation_1.confirmNavigation(function() {
      return closePopup_1.closePopup(pageBaseDef_1.pageBaseDef.parent.backUrl);
    }, function() {
      return formState_1.isFormStateChanged();
    });
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/advancedsettings/pageDef", ["app/lib/wifi/common/controller/wrapWithJQueryPromise", "app/lib/wifi/desktop/advancedsettings/pageBaseDef", "app/lib/wifi/desktop/advancedsettings/load", "app/lib/wifi/desktop/advancedsettings/handlePageLoaded"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __assign = (this && this.__assign) || Object.assign || function(t) {
    for (var s,
        i = 1,
        n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s)
        if (Object.prototype.hasOwnProperty.call(s, p))
          t[p] = s[p];
    }
    return t;
  };
  exports.__esModule = true;
  var wrapWithJQueryPromise_1 = require("app/lib/wifi/common/controller/wrapWithJQueryPromise");
  var pageBaseDef_1 = require("app/lib/wifi/desktop/advancedsettings/pageBaseDef");
  var load_1 = require("app/lib/wifi/desktop/advancedsettings/load");
  var handlePageLoaded_1 = require("app/lib/wifi/desktop/advancedsettings/handlePageLoaded");
  exports.pageDef = __assign({}, pageBaseDef_1.pageBaseDef, {loadContextData: wrapWithJQueryPromise_1.wrapWithJQueryPromise(load_1.load)});
  exports.pageHandlers = {
    appContextDidLoad: function(_event, data) {
      handlePageLoaded_1.handlePageLoaded(data);
    },
    appContextDidUnload: function() {}
  };
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/dashboard", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/uiHelper", "lib/modemUI/localization", "lib/modemUI/gatewayInfo", "lib/modemUI/modalHelper", "app/lib/currentApplication", "app/lib/virgin/VirginHelper", "lib/modemUI/debug", "lib/modemUI/modem-ui"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var uiHelper = require("lib/modemUI/uiHelper");
  var localization = require("lib/modemUI/localization");
  var gatewayInfo = require("lib/modemUI/gatewayInfo");
  var modalHelper = require("lib/modemUI/modalHelper");
  var currentApplication = require("app/lib/currentApplication");
  var VirginHelper = require("app/lib/virgin/VirginHelper");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var initModemUi = require("lib/modemUI/modem-ui");
  var view = {
    path: "layout/dashboard",
    parent: "#root-view"
  };
  controller.registerView(view);
  var MAIN_PAGE = "dashboard";
  view.getLogoutLink = function() {
    return $("#headerLogout");
  };
  view.handleLogoutLinkClick = function() {
    currentApplication().session.logout();
    $("#headerActions").removeClass("authenticatedUser").addClass("guestUser");
    $("#popup-container").empty();
  };
  view.getLoginLink = function() {
    return $("#headerLogin");
  };
  view.handleLoginLinkClick = function() {
    modalHelper.loginForm({targetPath: MAIN_PAGE});
  };
  view.handleViewDidLoad = function(e, data) {
    var L10n = localization.getTranslationsForLanguage();
    var gatewayTitle = gatewayInfo.isVirgin() ? VirginHelper.introduceModem() : L10n.general_settings[gatewayInfo.getL10nKey()];
    var modelName = gatewayInfo.getInfo().modelName || "unknown model";
    gatewayTitle = gatewayTitle ? gatewayTitle.replace(/^Bell\s+/, "") : modelName;
    $("#BellTitleLogo").html('<h1 id="gatewayTitle">' + gatewayTitle + "</h1>");
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    initModemUi($);
    var body = $("body");
    if (data.contextData.application.language.current == localization.LANGUAGE_FR) {
      body.addClass("lang-fr");
      body.removeClass("lang-en");
    } else {
      body.addClass("lang-en");
      body.removeClass("lang-fr");
    }
    if (gatewayInfo.isConnectionHub()) {
      body.addClass("gateway-type-connectionhub");
    } else if (gatewayInfo.isBIG()) {
      body.addClass("gateway-type-big");
    } else if (gatewayInfo.isSBIG()) {
      body.addClass("gateway-type-sbig");
    } else if (gatewayInfo.isUBIG()) {
      body.addClass("gateway-type-ubig");
    } else if (gatewayInfo.isHH4K()) {
      body.addClass("gateway-type-hh4000");
    } else if (gatewayInfo.isGigaHub()) {
      body.addClass("gateway-type-giga-hub");
    } else if (gatewayInfo.isModel5697()) {
      body.addClass("gateway-type-5697");
    }
    view.getLoginLink().click(view.handleLoginLinkClick);
    view.getLogoutLink().click(view.handleLogoutLinkClick);
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/managewifi/pageDef", ["app/lib/wifi/common/controller/wrapWithJQueryPromise", "app/lib/wifi/desktop/managewifi/pageBaseDef", "app/lib/wifi/desktop/managewifi/load", "app/lib/wifi/desktop/managewifi/handlePageLoaded"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var __assign = (this && this.__assign) || Object.assign || function(t) {
    for (var s,
        i = 1,
        n = arguments.length; i < n; i++) {
      s = arguments[i];
      for (var p in s)
        if (Object.prototype.hasOwnProperty.call(s, p))
          t[p] = s[p];
    }
    return t;
  };
  exports.__esModule = true;
  var wrapWithJQueryPromise_1 = require("app/lib/wifi/common/controller/wrapWithJQueryPromise");
  var pageBaseDef_1 = require("app/lib/wifi/desktop/managewifi/pageBaseDef");
  var load_1 = require("app/lib/wifi/desktop/managewifi/load");
  var handlePageLoaded_1 = require("app/lib/wifi/desktop/managewifi/handlePageLoaded");
  exports.pageDef = __assign({}, pageBaseDef_1.pageBaseDef, {loadContextData: wrapWithJQueryPromise_1.wrapWithJQueryPromise(load_1.load)});
  exports.pageHandlers = {
    appContextDidLoad: function(_event, data) {
      handlePageLoaded_1.handlePageLoaded(data);
    },
    appContextDidUnload: function() {}
  };
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/advancedsettings/index", ["app/lib/wifi/desktop/advancedsettings/pageDef", "app/lib/wifi/desktop/advancedsettings/viewDef", "app/lib/wifi/common/controller/helper", "app/lib/wifi/common/controller/importTemplate", "app/desktop/views/layout/popup/popup"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var pageDef_1 = require("app/lib/wifi/desktop/advancedsettings/pageDef");
  var viewDef_1 = require("app/lib/wifi/desktop/advancedsettings/viewDef");
  var helper_1 = require("app/lib/wifi/common/controller/helper");
  var importTemplate_1 = require("app/lib/wifi/common/controller/importTemplate");
  require("app/desktop/views/layout/popup/popup");
  importTemplate_1.importTemplate("views/managewifi/advancedsettings-panel");
  importTemplate_1.importTemplate("views/components/select");
  var page = helper_1.registerPage(pageDef_1.pageDef, pageDef_1.pageHandlers);
  helper_1.registerView(viewDef_1.viewDef, viewDef_1.viewHandlers);
  module.exports = page;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/dashboard/mynetwork", ["lib/wrapper/jquery", "lib/architecture/services/ServiceConstants", "lib/modemUI/controller", "app/lib/currentApplication", "lib/architecture/modemUI/models/deviceCustom", "lib/modemUI/debug", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var ServiceConstants = require("lib/architecture/services/ServiceConstants");
  var controller = require("lib/modemUI/controller");
  var currentApplication = require("app/lib/currentApplication");
  var deviceModel = require("lib/architecture/modemUI/models/deviceCustom");
  var debug = require("lib/modemUI/debug");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("views");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var reloadCardEventAttached = false;
  var view = {
    path: "layout/dashboard/mynetwork",
    parent: "#myNetwork",
    loadContextData: function(contextData) {
      var d = new $.Deferred();
      deviceModel.getCachedDeviceListing().then(function(data) {
        var devices = data.devices;
        var totalGuestDevices = 0;
        var totalConnectedDevices = 0;
        $.each(devices, function(index, device) {
          if (device.status) {
            totalConnectedDevices++;
            if (device.isGuest) {
              totalGuestDevices++;
            }
          }
        });
        d.resolve($.extend({}, contextData, {
          connectedDevices: totalConnectedDevices,
          guestDevices: totalGuestDevices
        }));
      }).fail(function(err) {
        errorConsole.error("Unable to retrieve devices: &o", err);
        d.resolve($.extend({}, contextData, {
          connectedDevices: 0,
          guestDevices: 0
        }));
      });
      return d.promise();
    }
  };
  controller.registerView(view);
  view.getContainer = function() {
    return $("#myNetworkContainer");
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();
    view.getContainer().click(view.handleContainerClick);
    if (!reloadCardEventAttached) {
      $(document).on(ServiceConstants.RELOAD_CARD, function() {
        controller.loadViewWithApplicationContextData(view.path, data);
      });
      reloadCardEventAttached = true;
    }
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
  };
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/lib/wifi/desktop/managewifi/index", ["app/lib/wifi/desktop/managewifi/pageDef", "app/lib/wifi/desktop/managewifi/viewDef", "app/lib/wifi/common/controller/helper", "app/lib/wifi/common/controller/importTemplate", "app/desktop/views/layout/popup/popup"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var pageDef_1 = require("app/lib/wifi/desktop/managewifi/pageDef");
  var viewDef_1 = require("app/lib/wifi/desktop/managewifi/viewDef");
  var helper_1 = require("app/lib/wifi/common/controller/helper");
  var importTemplate_1 = require("app/lib/wifi/common/controller/importTemplate");
  require("app/desktop/views/layout/popup/popup");
  importTemplate_1.importTemplate("views/managewifi/managewifi-panel");
  var page = helper_1.registerPage(pageDef_1.pageDef, pageDef_1.pageHandlers);
  helper_1.registerView(viewDef_1.viewDef, viewDef_1.viewHandlers);
  module.exports = page;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/views/layout/dashboard/wirelessinternetbackup", ["lib/wrapper/jquery", "js/bundled/q", "lib/modemUI/controller", "lib/architecture/modemUI/models/wirelessInternetBackup", "lib/architecture/modemUI/models/wirelessInternetBackupHotspot", "lib/modemUI/localization", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var Q = require("js/bundled/q");
  var controller = require("lib/modemUI/controller");
  var wibModel = require("lib/architecture/modemUI/models/wirelessInternetBackup");
  var wibHotspotModel = require("lib/architecture/modemUI/models/wirelessInternetBackupHotspot");
  var localization = require("lib/modemUI/localization");
  var L10n = localization.getTranslations();
  var debug = require("lib/modemUI/debug");
  var consoles = debug.getConsoleCollection("views");
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var tileStatusListener = null;
  var tileCurrentHotspots = [];
  var WIB_CONFIGURE_URI = "https://www.bell.ca/";
  var tileIsGreyedOut = false;
  var view = {
    path: "layout/dashboard/wirelessinternetbackup",
    parent: "#wirelessInternetBackup",
    loadContextData: function(contextData) {
      var d = new $.Deferred();
      
      // Use Q.all() since these models return Q promises, not jQuery promises
      Q.all([wibModel.getStatus(), wibHotspotModel.find()]).then(function(results) {
        var wibStatus = results[0];
        var hotspots = results[1];
        var tileData = determineTileStatus(wibStatus, hotspots);
        d.resolve($.extend({}, contextData, tileData));
      }).fail(function(err) {
        errorConsole.error("Unable to retrieve WIB data:", err);
        d.resolve($.extend({}, contextData, {
          wibStatus: "not-configured",
          statusText: "",
          connectedDevice: "",
          hotspots: []
        }));
      });
      return d.promise();
    }
  };
  function determineTileStatus(wibStatus, hotspots) {
    var result = {
      wibStatus: "not-configured",
      statusText: "",
      statusClass: "",
      connectedDevice: "",
      hotspots: hotspots || []
    };
    
    // Get localized strings with fallbacks
    var localizedStrings = {
      off: "OFF",
      on: "ON",
      available: "AVAILABLE"
    };
    
    // Try to get localized strings if they exist
    if (L10n && L10n.common && L10n.common.wirelessInternetBackup) {
      localizedStrings.off = L10n.common.wirelessInternetBackup.off || "OFF";
      localizedStrings.on = L10n.common.wirelessInternetBackup.on || "ON";
      localizedStrings.available = L10n.common.wirelessInternetBackup.available || "AVAILABLE";
    }
    
    var hasConfiguredHotspots = hotspots && hotspots.length > 0;
    
    if (!hasConfiguredHotspots) {
      result.wibStatus = "not-configured";
      result.statusText = "";
      result.statusClass = "";
      return result;
    }
    var isEnabled = wibStatus.Enable === true || wibStatus.Enable === "true";
    var backupWanActive = wibStatus.BackupWanStatus === true || wibStatus.BackupWanStatus === "true";
    var mainWanUp = wibStatus.MainWanStatus === true || wibStatus.MainWanStatus === "true";
    
    // If WIB feature is not enabled, show as disabled (RED/OFF)
    if (!isEnabled) {
      result.wibStatus = "disabled";
      result.statusText = localizedStrings.off;
      result.statusClass = "status-off";
      return result;
    }
    
    // WIB is enabled - check if backup WAN is in use
    if (backupWanActive) {
      result.wibStatus = "in-use";
      result.statusText = localizedStrings.on;
      result.statusClass = "status-on";
      var connectedHotspot = findConnectedHotspot(hotspots, wibStatus.SSID_in_use);
      if (connectedHotspot && connectedHotspot.SSID) {
        result.connectedDevice = connectedHotspot.SSID;
      }
      return result;
    }
    
    // WIB is enabled but not currently in use - showing as Available (YELLOW)
    result.wibStatus = "available";
    result.statusText = localizedStrings.available;
    result.statusClass = "status-available";
    return result;
  }
  function findConnectedHotspot(hotspots, ssidInUse) {
    if (!hotspots || !hotspots.length)
      return null; 
    // Primary method: Match by SSID_in_use from WIB status (most reliable)
    if (ssidInUse) {
      for (var i = 0; i < hotspots.length; i++) {
        var hotspot = hotspots[i];
        if (hotspot.SSID === ssidInUse) {
          infoConsole.log("WIB: Found connected hotspot by Status flag (fallback):", hotspot.SSID);
          return hotspot;
        }
      }
      warningConsole.warn("WIB: SSID_in_use is set but no matching hotspot found. SSID_in_use:", ssidInUse);
    }
    
    // Fallback method: Use Status flag (legacy behavior, less reliable)
    for (var i = 0; i < hotspots.length; i++) {
      var hotspot = hotspots[i];
      if (hotspot.Status === true || hotspot.Status === "true") {
        return hotspot;
      }
    }
    return null;
  }
  controller.registerView(view);
  view.getContainer = function() {
    return $("#wirelessInternetBackupContainer");
  };
  view.handleViewDidLoad = function(e, data) {
    infoConsole.group("View: %s did load", view.path);
    infoConsole.log(data);
    infoConsole.groupEnd();

    // Add click handler for greyed out tile
    var container = view.getContainer();
    var tileLink = container.closest('a[rel="controller"]');
    tileLink.off("click.wibGreyedOut").on("click.wibGreyedOut", function(e) {
      if (tileIsGreyedOut) {
        e.preventDefault();
        e.stopPropagation();
        infoConsole.log("WIB Tile: Clicked while greyed out, opening bell.ca");
        window.open(WIB_CONFIGURE_URI, "_blank");
        return false;
      }
    });
   
    // Check if we have tile data (from loadContextData for popup view)
    if (data && data.wibStatus && data.statusText !== undefined) {
      updateTileAppearance(data);
    } else {
      // Dashboard tile - need to fetch data ourselves
      // Use Q.all() since these models return Q promises, not jQuery promises
      Q.all([wibModel.getStatus(), wibHotspotModel.find()]).then(function(results) {
        var wibStatus = results[0];
        var hotspots = results[1];
        tileCurrentHotspots = hotspots;
        var tileData = determineTileStatus(wibStatus, hotspots);
        updateTileAppearance(tileData);
        startTileStatusListener();
      }).catch(function(err) {
        errorConsole.error("WIB Tile: Failed to load data:", err);
      });
    }
  };
  view.handleViewDidUnload = function() {
    infoConsole.log("View: %s did unload", view.path);
    stopTileStatusListener();
  };
  function updateTileAppearance(data) {
    
    var container = view.getContainer();
	var tileLink = container.closest('a[rel="controller"]');
    // Note: We do NOT add status classes to the container itself
    // The tile background should remain default (not colored)
    // Only the small status box inside should be colored
    
    // Find the status indicator element
    var statusIndicator = container.find(".wib-status-indicator");
    
    if (statusIndicator.length === 0) {
      warningConsole.warn("WIB Tile: Status indicator not found in template");
      return;
    }
    // Check if tile should be greyed out (no device configured)
    var shouldBeGreyedOut = data.wibStatus === "not-configured";
    
    if (shouldBeGreyedOut) {
      // Grey out the tile
      container.addClass("disabled").css({
        "opacity": "0.5",
        "filter": "grayscale(100%)",
        "pointer-events": "auto"  // Keep pointer events for click handling
      });
      tileIsGreyedOut = true;
      infoConsole.log("WIB Tile: Greyed out (not configured)");
    } else {
      // Restore normal appearance
      container.removeClass("disabled").css({
        "opacity": "1",
        "filter": "none",
        "pointer-events": "auto"
      });
      tileIsGreyedOut = false;
      infoConsole.log("WIB Tile: Normal appearance");
    }  
    // Remove all previous status classes from the indicator
    statusIndicator.removeClass("status-off status-available status-on");
    
    // Update the status box
    if (data.statusClass && data.statusText) {
      // Add the appropriate status class (this colors the small box)
      statusIndicator.addClass(data.statusClass);
      
      // Update the text inside the status box
      var statusTextSpan = statusIndicator.find(".status-text");
      if (statusTextSpan.length > 0) {
        statusTextSpan.text(data.statusText);
      } else {
        warningConsole.warn("WIB Tile: status-text span not found");
      }
      
      // Show the status indicator
      statusIndicator.show();
    } else {
      // No status to show - hide the indicator
      statusIndicator.hide();
    }
    
    // Handle connected device display
    var connectedDeviceDiv = container.find(".connected-device");
    if (data.connectedDevice) {
      if (connectedDeviceDiv.length === 0) {
        // Create the div if it doesn't exist
        var tileInfoBlock = container.find(".tileInfoBlock");
        connectedDeviceDiv = $('<div class="tileInfoLabel connected-device"></div>');
        tileInfoBlock.append(connectedDeviceDiv);
      }
      connectedDeviceDiv.text(data.connectedDevice).show();
    } else {
      // Remove or hide it if no connected device
      connectedDeviceDiv.hide();
    }
  }
  var tileHotspotListener = null;
  var tilePollingInterval = null;
  var TILE_POLLING_INTERVAL_MS = 5000; // Poll every 5 seconds as fallback
  
  function refreshTileData() {
    Q.all([wibModel.getStatus(), wibHotspotModel.find()]).then(function(results) {
      var wibStatus = results[0];
      var hotspots = results[1] || [];
      
      // Check if hotspot count changed
      var hotspotsChanged = tileCurrentHotspots.length !== hotspots.length;
      tileCurrentHotspots = hotspots;
      
      var tileData = determineTileStatus(wibStatus, hotspots);
      updateTileAppearance(tileData);
      
      if (hotspotsChanged) {
        infoConsole.log("WIB Tile: Hotspot configuration changed (polling detected)");
      }
    }).catch(function(err) {
      // Silently handle errors - device may not support WIB
      infoConsole.log("WIB Tile: Refresh failed (expected if WIB not supported)", err);
    });
  }
  function startTileStatusListener() {
    // Try to start real-time listeners
    try {
      var statusListenerPromise = wibModel.listenToSingle(null, function(updatedStatus) {
        infoConsole.log("WIB Tile: Status changed via listener");
        var tileData = determineTileStatus(updatedStatus, tileCurrentHotspots);
        updateTileAppearance(tileData);
      });

      
      // Handle promise rejection
      if (statusListenerPromise && statusListenerPromise.then) {
        statusListenerPromise.then(function(listener) {
          tileStatusListener = listener;
          infoConsole.log("WIB Tile: Status listener started successfully");
        }).catch(function(err) {
          infoConsole.log("WIB Tile: Status listener failed, using polling fallback", err);
        });
      }
    } catch (err) {
      infoConsole.log("WIB Tile: Failed to start status listener", err);
    }
    
    // Try to start hotspot listener
    try {
      var hotspotListenerPromise = wibHotspotModel.listenToArray(null, function(updatedHotspots) {
        infoConsole.log("WIB Tile: Hotspot configuration changed via listener", updatedHotspots);
        tileCurrentHotspots = updatedHotspots || [];
        wibModel.getStatus().then(function(wibStatus) {
          var tileData = determineTileStatus(wibStatus, tileCurrentHotspots);
          updateTileAppearance(tileData);
        }).catch(function(err) {
          errorConsole.error("WIB Tile: Failed to get status after hotspot change", err);
        });
      });
      
      // Handle promise rejection
      if (hotspotListenerPromise && hotspotListenerPromise.then) {
        hotspotListenerPromise.then(function(listener) {
          tileHotspotListener = listener;
          infoConsole.log("WIB Tile: Hotspot listener started successfully");
        }).catch(function(err) {
          infoConsole.log("WIB Tile: Hotspot listener failed, using polling fallback", err);
        });
      }
    } catch (err) {
      infoConsole.log("WIB Tile: Failed to start hotspot listener", err);
    }
    
    // Always start polling as a fallback (listeners may fail for various reasons)
    if (!tilePollingInterval) {
      tilePollingInterval = setInterval(refreshTileData, TILE_POLLING_INTERVAL_MS);
      infoConsole.log("WIB Tile: Polling fallback started");
    }
  }
  function stopTileStatusListener() {
    // Stop polling
    if (tilePollingInterval) {
      clearInterval(tilePollingInterval);
      tilePollingInterval = null;
      infoConsole.log("WIB Tile: Polling stopped");
    }
    if (tileStatusListener) {
      try {
        tileStatusListener.close();
        tileStatusListener = null;
      } catch (err) {
        errorConsole.error("WIB Tile: Error stopping status listener", err);
      }
    }
    if (tileHotspotListener) {
      try {
        tileHotspotListener.close();
        tileHotspotListener = null;
      } catch (err) {
        errorConsole.error("WIB Tile: Error stopping hotspot listener", err);
      }
    }
  }
  $(view).on("viewDidLoad", view.handleViewDidLoad);
  $(view).on("viewDidUnload", view.handleViewDidUnload);
  module.exports = view;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers/dashboard", ["lib/wrapper/jquery", "lib/modemUI/controller", "lib/modemUI/modalHelper", "app/lib/services/gui4/g4NotificationUiHelper", "app/lib/currentApplication", "lib/modemUI/backgroundOverlayHelper", "lib/architecture/modemUI/models/wirelessInternetBackup", "app/desktop/views/layout/dashboard", "app/desktop/views/layout/dashboard/myservices", "app/desktop/views/layout/dashboard/mynetwork", "app/desktop/views/layout/dashboard/managewifi", "app/desktop/views/layout/dashboard/myusage", "app/desktop/views/layout/dashboard/speedtest", "app/desktop/views/layout/dashboard/modempreferences", "app/desktop/views/layout/dashboard/advancedtools", "app/desktop/views/layout/dashboard/wirelessinternetbackup", "lib/modemUI/debug"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  var $ = require("lib/wrapper/jquery");
  var controller = require("lib/modemUI/controller");
  var modalHelper = require("lib/modemUI/modalHelper");
  var g4NotificationUiHelper = require("app/lib/services/gui4/g4NotificationUiHelper");
  var currentApplication = require("app/lib/currentApplication");
  var backgroundOverlayHelper = require("lib/modemUI/backgroundOverlayHelper");
  var wibModel = require("lib/architecture/modemUI/models/wirelessInternetBackup");
  require("app/desktop/views/layout/dashboard");
  require("app/desktop/views/layout/dashboard/myservices");
  require("app/desktop/views/layout/dashboard/mynetwork");
  require("app/desktop/views/layout/dashboard/managewifi");
  require("app/desktop/views/layout/dashboard/myusage");
  require("app/desktop/views/layout/dashboard/speedtest");
  require("app/desktop/views/layout/dashboard/modempreferences");
  require("app/desktop/views/layout/dashboard/advancedtools");
  require("app/desktop/views/layout/dashboard/wirelessinternetbackup");
  var consoles = require("lib/modemUI/debug").getConsoleCollection("controllers");
  var console = consoles.info;
  var infoConsole = consoles.info;
  var errorConsole = consoles.error;
  var warningConsole = consoles.warning;
  var wibStatusCheckInterval = null;
  var currentWibBackupWanStatus = false;
  var context = {
    path: "dashboard",
    type: controller.CONTEXT_PAGE,
    views: {layout: [{
        path: "layout/dashboard",
        children: [{path: "layout/dashboard/myservices"}, {path: "layout/dashboard/mynetwork"}, {path: "layout/dashboard/managewifi"}, {path: "layout/dashboard/myusage"}, {path: "layout/dashboard/speedtest"}, {path: "layout/dashboard/modempreferences"}, {path: "layout/dashboard/advancedtools"}, {path: "layout/dashboard/wirelessinternetbackup"}]
      }]}
  };
  controller.registerAppContext(context);
  context.handleAppContextDidLoad = function(e, data) {
    infoConsole.log("App Context: %s did load with data", context.path, data);
    var isRedirectToModemPreferences = $.cookie("modemUI-goToPasswordChangePageAndField");
    $("#popup-container").empty();
    backgroundOverlayHelper.removeOverlay();
    if (Boolean(isRedirectToModemPreferences) === true) {
      $.cookie("modemUI-goToPasswordChangePageAndField", null);
      currentApplication().goToPage("modempreferences");
    }
    if (data.contextData.forceLogin) {
      modalHelper.loginForm({
        sessionExpired: true,
        targetPath: data.contextData.targetPath
      });
    }
    g4NotificationUiHelper.startListening();
    g4NotificationUiHelper.refreshNotifications();
    wibModel.getStatus().then(function(wibStatus) {
      infoConsole.log("=== Dashboard: WIB Status loaded ===", wibStatus);
      currentWibBackupWanStatus = wibStatus.BackupWanStatus === true || wibStatus.BackupWanStatus === "true";
      updateSpeedTestTileState(wibStatus);
      startWibStatusMonitoring();
    }).fail(function(err) {
      errorConsole.error("=== Dashboard: Failed to load WIB status ===", err);
    });
  };
  
  function startWibStatusMonitoring() {
    // Check every 500ms to ensure tiles stay in correct state
    if (!wibStatusCheckInterval) {
      wibStatusCheckInterval = setInterval(function() {
        if (currentWibBackupWanStatus) {
          ensureTilesDisabled();
        }
      }, 500);
    }
  }
  
  function stopWibStatusMonitoring() {
    if (wibStatusCheckInterval) {
      clearInterval(wibStatusCheckInterval);
      wibStatusCheckInterval = null;
    }
  }
  
  function ensureTilesDisabled() {
    var fibeTvTile = $("#fibeTvContainer");
    var fibeVoiceTile = $("#fibeVoiceContainer");
    
    if (fibeTvTile.length && fibeTvTile.attr("status") !== "UNAVAILABLE") {
      fibeTvTile.attr("status", "UNAVAILABLE");
      fibeTvTile.find(".statusLine").text("Unavailable").css("background-color", "#999999");
    }
    
    if (fibeVoiceTile.length && fibeVoiceTile.attr("status") !== "UNAVAILABLE") {
      fibeVoiceTile.attr("status", "UNAVAILABLE");
      fibeVoiceTile.find(".statusLine").text("Unavailable").css("background-color", "#999999");
    }
  }

  function updateSpeedTestTileState(wibStatus) {
    var speedTestTile = $("#speedTestContainer");
    var speedTestLink = $('a[href="speedtest"]');
    var fibeTvTile = $("#fibeTvContainer");
    var fibeTvLink = $('a[href="myservices"]').has("#fibeTvContainer");
    var fibeVoiceTile = $("#fibeVoiceContainer");
    var fibeVoiceLink = $('a[href="myservices"]').has("#fibeVoiceContainer");
    var backupWanActive = wibStatus.BackupWanStatus === true || wibStatus.BackupWanStatus === "true";
    // Update the global status tracker
    currentWibBackupWanStatus = backupWanActive;
    infoConsole.log("=== Dashboard: Updating SpeedTest Tile State ===");
    infoConsole.log("WIB BackupWanStatus:", wibStatus.BackupWanStatus);
    infoConsole.log("BackupWan Active (device connected):", backupWanActive);
    if (backupWanActive) {
      infoConsole.log("Disabling SpeedTest tile (WIB device is connected)");
      speedTestTile.addClass("disabled").css({
        "opacity": "0.5",
        "filter": "grayscale(100%)",
        "pointer-events": "none"
      });
      speedTestLink.css("pointer-events", "none");
      
      // Grey out TV tile and set status to "unavailable"
      infoConsole.log("Disabling Fibe TV tile (WIB device is connected)");
      fibeTvTile.addClass("disabled").css({
        "opacity": "0.5",
        "filter": "grayscale(100%)",
        "pointer-events": "none"
      });
      fibeTvLink.css("pointer-events", "none");
      fibeTvTile.attr("status", "UNAVAILABLE");
      fibeTvTile.find(".statusLine").text("Unavailable").css("background-color", "#999999");
      // Grey out Voice tile and set status to "unavailable"
      infoConsole.log("Disabling Fibe Voice tile (WIB device is connected)");
      fibeVoiceTile.addClass("disabled").css({
        "opacity": "0.5",
        "filter": "grayscale(100%)",
        "pointer-events": "none"
      });
      fibeVoiceLink.css("pointer-events", "none");
      fibeVoiceTile.attr("status", "UNAVAILABLE");
      fibeVoiceTile.find(".statusLine").text("Unavailable").css("background-color", "#999999");

    } else {
      infoConsole.log("Enabling SpeedTest tile (WIB device not connected)");
      speedTestTile.removeClass("disabled").css({
        "opacity": "1",
        "filter": "none",
        "pointer-events": "auto"
      });
      speedTestLink.css("pointer-events", "auto");
      
      // Re-enable TV tile
      infoConsole.log("Enabling Fibe TV tile (WIB device not connected)");
      fibeTvTile.removeClass("disabled").css({
        "opacity": "1",
        "filter": "none",
        "pointer-events": "auto"
      });
      fibeTvLink.css("pointer-events", "auto");
      
      // Re-enable Voice tile
      infoConsole.log("Enabling Fibe Voice tile (WIB device not connected)");
      fibeVoiceTile.removeClass("disabled").css({
        "opacity": "1",
        "filter": "none",
        "pointer-events": "auto"
      });
      fibeVoiceLink.css("pointer-events", "auto");

    }
  }
  context.handleAppContextDidUnload = function() {
    infoConsole.log("App Context: %s did unload", context.path);
    stopWibStatusMonitoring();
  };
  $(context).on("appContextDidLoad", context.handleAppContextDidLoad);
  $(context).on("appContextDidUnload", context.handleAppContextDidUnload);
  module.exports = context;
  global.define = __define;
  return module.exports;
});

System.register("app/desktop/controllers", ["app/desktop/controllers/dashboard", "app/desktop/controllers/sitemap", "app/desktop/controllers/speedtest", "app/desktop/controllers/myusage", "app/desktop/controllers/modempreferences", "app/desktop/controllers/mynetwork/mynetwork", "app/desktop/controllers/mynetwork/managedevice", "app/desktop/controllers/advancedtools/advancedtools", "app/desktop/controllers/advancedtools/wifi/wps", "app/desktop/controllers/advancedtools/wifi/macfiltering", "app/lib/wifi/desktop/managewifi/index", "app/lib/wifi/desktop/advancedsettings/index", "app/desktop/controllers/advancedtools/networking/portforwarding", "app/desktop/controllers/advancedtools/networking/dhcp", "app/desktop/controllers/advancedtools/networking/ddns", "app/desktop/controllers/advancedtools/networking/dmz", "app/desktop/controllers/advancedtools/tools/statistics", "app/desktop/controllers/advancedtools/tools/logs", "app/desktop/controllers/advancedtools/tools/utilities", "app/desktop/controllers/advancedtools/tools/monitoring", "app/desktop/controllers/advancedtools/tools/ethernet", "app/desktop/controllers/advancedtools/tools/diagnostics", "app/desktop/controllers/advancedtools/tools/resets", "app/desktop/controllers/advancedtools/modem/wan", "app/desktop/controllers/advancedtools/modem/about", "app/desktop/controllers/advancedtools/modem/dns", "app/desktop/controllers/myservices", "app/desktop/controllers/wirelessinternetbackup", "app/desktop/controllers/notifications", "app/desktop/controllers/accessdenied", "app/desktop/views/layout/modals/modal-message", "app/desktop/views/layout/modals/login", "app/desktop/views/layout/modals/notification-panel"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  require("app/desktop/controllers/dashboard");
  require("app/desktop/controllers/sitemap");
  require("app/desktop/controllers/speedtest");
  require("app/desktop/controllers/myusage");
  require("app/desktop/controllers/modempreferences");
  require("app/desktop/controllers/mynetwork/mynetwork");
  require("app/desktop/controllers/mynetwork/managedevice");
  require("app/desktop/controllers/advancedtools/advancedtools");
  require("app/desktop/controllers/advancedtools/wifi/wps");
  require("app/desktop/controllers/advancedtools/wifi/macfiltering");
  require("app/lib/wifi/desktop/managewifi/index");
  require("app/lib/wifi/desktop/advancedsettings/index");
  require("app/desktop/controllers/advancedtools/networking/portforwarding");
  require("app/desktop/controllers/advancedtools/networking/dhcp");
  require("app/desktop/controllers/advancedtools/networking/ddns");
  require("app/desktop/controllers/advancedtools/networking/dmz");
  require("app/desktop/controllers/advancedtools/tools/statistics");
  require("app/desktop/controllers/advancedtools/tools/logs");
  require("app/desktop/controllers/advancedtools/tools/utilities");
  require("app/desktop/controllers/advancedtools/tools/monitoring");
  require("app/desktop/controllers/advancedtools/tools/ethernet");
  require("app/desktop/controllers/advancedtools/tools/diagnostics");
  require("app/desktop/controllers/advancedtools/tools/resets");
  require("app/desktop/controllers/advancedtools/modem/wan");
  require("app/desktop/controllers/advancedtools/modem/about");
  require("app/desktop/controllers/advancedtools/modem/dns");
  require("app/desktop/controllers/myservices");
  require("app/desktop/controllers/wirelessinternetbackup");
  require("app/desktop/controllers/notifications");
  require("app/desktop/controllers/accessdenied");
  require("app/desktop/views/layout/modals/modal-message");
  require("app/desktop/views/layout/modals/login");
  require("app/desktop/views/layout/modals/notification-panel");
  global.define = __define;
  return module.exports;
});

System.register("app/main", ["app/bootstrap/index", "lib/modemUI/template", "app/desktop/controllers", "app/l10n", "lib/modemUI/templatePlugins", "app/lib/currentApplication", "app/lib/Application"], true, function(require, exports, module) {
  var global = System.global,
      __define = global.define;
  global.define = undefined;
  "use strict";
  require("app/bootstrap/index");
  var applicationDef = {
    templatePath: "/app/desktop",
    desktopUri: "index.html",
    mobileUri: "mobile.html",
    isMobile: false,
    mainController: "dashboard",
    accessDeniedController: "accessdenied",
    publicPages: ["dashboard", "accessdenied"]
  };
  var Template = require("lib/modemUI/template");
  Template.setBaseUrl(applicationDef.templatePath);
  require("app/desktop/controllers");
  require("app/l10n");
  require("lib/modemUI/templatePlugins");
  var currentApplication = require("app/lib/currentApplication");
  var Application = require("app/lib/Application");
  var application = new Application();
  application.init(applicationDef);
  currentApplication(application);
  global.define = __define;
  return module.exports;
});
