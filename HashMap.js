class HashMap{
    loadFactor = 0.75;
    capacity = 16;
    hashMap = [];

    hash(key) {
        let hashCode = 0;
        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }
        return hashCode;
    }

    set(key, value){
        let map = this.hashMap;
        const hashCode = this.hash(key);
        if(map.length === 0){
            map[hashCode] = {key: value};
            return;
        }
        for(const item of map){
            if(item.hasOwnProperty(key)){
                item[key] = value;
                return
            }
            map[hashCode] = {key: value};
            return;
        }
    }
}