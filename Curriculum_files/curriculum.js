// Page breaks are handled by CSS (break-inside: avoid on rows, repeating thead).
function split() {
    $("#print").hide();
    window.print();
    location.reload();
}

$(function () {
    $("#print").click(function () { split(); });
});
