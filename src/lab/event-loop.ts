//Whatrunswhen?Aclickhandleronthemenupage,writtentoshow
//theorderofsynchronouscode, microtasksandtasks.
export function addToBasketClicked(log: (line: string) => void): Promise<void> {
    log("handler: start");
    setTimeout(() => log("task: send analytics ping"), 0);
    Promise.resolve().then(() => log("microtask: basket saved"));
    queueMicrotask(() => log("microtask: badge updated"));
    log("handler: end");
    //Resolve oncethetimerabovehasrun,soatestcanawaiteverything.
    return new Promise((resolve) => setTimeout(resolve, 0));
}