module.exports = async ({ app }) => {
    const { vault, workspace } = app;
    const file = vault.getFileByPath("Homepage.md");
    if (!file) return;

    let homepage;
    workspace.iterateRootLeaves((leaf) => {
        if (leaf.getViewState().state?.file === file.path) {
            if (!homepage || leaf.pinned) homepage = leaf;
        }
    });

    if (!homepage) {
        homepage = workspace.getLeaf("tab");
        await homepage.openFile(file, { state: { mode: "preview" } });
    }

    homepage.setPinned(true);
    await workspace.revealLeaf(homepage);
    workspace.setActiveLeaf(homepage, { focus: true });
};
