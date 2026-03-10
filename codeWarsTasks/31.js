class File {
    constructor(fullName, contents) {
        this._fullName = fullName;
        this._contents = contents;
        const lastDotIndex = fullName.lastIndexOf('.');
        this._filename = fullName.substring(0, lastDotIndex);
        this._extension = fullName.substring(lastDotIndex + 1);
        this.lineIndex = 0;
        this.charIndex = 0;
    }

    get fullName() {
        return this._fullName;
    }
    
    get filename() {
        return this._filename;
    }

    get extension() {
        return this._extension;
    }

    getContents() {
        return this._contents;
    }

    write(str) {
        this._contents = this._contents ? `${this._contents}\n${str}` : str;
    }

    gets() {
        const lines = this._contents.split('\n');
        return lines[this.lineIndex++];
    }

    getc() {
        return this._contents[this.charIndex++];
    }
}