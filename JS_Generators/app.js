function* events(n) {
    while(true) {
        yield n;
        n += 2;
    }
}

function* myCat() {
    yield 'Blue';
    yield 'Sofee';
    yield 'Maggi';
    yield 'Motu';
}
