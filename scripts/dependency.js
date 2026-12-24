const Dependency = function (name, license) {
    if (new.target) {
        this.name = name
        this.license = license
        return
    }

    return new Dependency(name, license)
}

export default Dependency
