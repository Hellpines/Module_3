function findAllJavascriptFiles(root, callback) {
    const results = [];

    function processFolder(folder) {
        return new Promise((resolve) => {
            folder.size((size) => {
                if (size === 0) {
                    resolve();
                    return;
                }

                let completed = 0;

                for (let i = 0; i < size; i++) {
                    folder.read(i, (item) => {
                        if (typeof item === 'string') {
                            if (item.endsWith('.js')) {
                                results.push(item);
                            }
                            checkDone();
                        } else {
                            processFolder(item).then(checkDone);
                        }
                    });
                }

                function checkDone() {
                    completed++;
                    if (completed === size) {
                        resolve();
                    }
                }
            });
        });
    }

    processFolder(root).then(() => {
        callback(results);
    });
}