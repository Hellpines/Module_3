const whosOnline = (friends) => {
    const resultObj = {};

    for (const friend of friends) {
        let actualStatus = friend.status;

        if (actualStatus === 'online' && friend.lastActivity > 10) {
            actualStatus = 'away';
        }

        if (!resultObj[actualStatus]) {
            resultObj[actualStatus] = [];
        }

        resultObj[actualStatus].push(friend.username);
    }
    return resultObj;
}