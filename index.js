var currentlySelectedList = "projectsList";
function selectTab(tablist) {
    document.getElementById(currentlySelectedList).setAttribute("unselected", "unselected");
    document.getElementById(tablist).removeAttribute("unselected");
    currentlySelectedList = tablist;
}
