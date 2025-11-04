import axios from 'axios'

/**
 * 接口请求封装
 * 使用方法：this.$https.post(_url, _data).then().catch()
 */
class HTTP {
    constructor() {
        this.instance = (Method, Qurl, Qdata, headers) => {
            return new Promise((resolve, reject) => {
                axios[Method](Qurl, Qdata, headers ? { headers } : {})
                    .then((res) => {
                        const { code, msg, data } = res.data

                        switch (code) {
                            case -99:
                                reject(msg)
                                return

                            case 201:
                                reject(msg) // 只抛出错误，不直接操作 UI
                                return

                            case -1:
                                if (Qurl.includes('verificationTicket1')) {
                                    reject(msg)
                                    return
                                }
                                if (Qurl.includes('authorizationposter/Login')) {
                                    resolve(false)
                                    return
                                }
                                reject(msg)
                                return

                            case -2:
                                reject(msg)
                                return

                            default:
                                if (Qurl.includes('authorizationposter/Login')) {
                                    resolve(true)
                                    return
                                }
                                resolve(data)
                                return
                        }
                    })
                    .catch((err) => {
                        reject(err)
                    })
            })
        }
    }

    // get 方法 请求 json
    getJSON (url) {
        return new Promise((resolve, reject) => {
            axios
                .get(url)
                .then((res) => {
                    if (res.status === 200) {
                        resolve(res.data)
                    } else {
                        reject(res.statusText)
                    }
                })
                .catch((err) => {
                    reject(err)
                })
        })
    }

    // get 方法
    get (url, params) {
        return this.instance('get', url, params)
    }

    // post 方法
    post (url, data, headers) {
        return this.instance('post', url, data, headers)
    }
}

export default new HTTP()
