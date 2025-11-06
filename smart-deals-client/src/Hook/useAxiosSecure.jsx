import axios from "axios";
import useAuth from "./useAuth";
import { useEffect } from "react";
import { useNavigate } from "react-router";

const instance = axios.create({
    baseURL: 'https://smart-deals-api-server-psi.vercel.app',
})

const useAxiosSecure = () => {

    const { user, signOutUser } = useAuth()

    const navigate = useNavigate()

    useEffect(() => {
        const requestInceptor = instance.interceptors.request.use(config => {
            config.headers.authorization = `Bearer ${user.accessToken}`
            return config;
        });

        instance.interceptors.request.use(res => {
            return res
        }, er => {
            const status = er.status
            if (status === 401 || status === 403) {
                signOutUser()
                    .then(
                        navigate('/register')
                    )
            }
        })

        return () => {
            instance.interceptors.request.eject(requestInceptor)
        }

    }, [user, signOutUser, navigate])

    return instance
}

export default useAxiosSecure