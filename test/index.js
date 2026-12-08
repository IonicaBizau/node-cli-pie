var CliPie = require("../lib")
  , Assert = require("assert")
  ;

it("should create and stringify the pie", function (cb) {
    var p = new CliPie(5, [
        { label: "Water", value: 70, color: [ 0, 0, 255] }
      , { label: "Land", value: 30, color: [255, 240, 0] }
    ], {
        legend: true
    });

    p.toString();
    p.options.no_ansi = true;
    p.toString();
    cb();
});

it("should not draw items with a value of 0", function () {
    var opts = { no_ansi: true, legend: true };
    var withZero = new CliPie(5, [
        { label: "Water", value: 70 }
      , { label: "Land", value: 30 }
      , { label: "Air", value: 0 }
    ], opts).toString();
    var withoutZero = new CliPie(5, [
        { label: "Water", value: 70 }
      , { label: "Land", value: 30 }
    ], { no_ansi: true }).toString();
    var pieLines = withZero.split("\n").map(function (l) {
        return l.slice(0, withoutZero.split("\n")[0].length);
    }).join("\n");
    Assert.equal(pieLines.indexOf("c"), -1);
    Assert.notEqual(withZero.indexOf("Air (0.00%)"), -1);
});
