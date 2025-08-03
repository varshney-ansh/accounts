import styles from './signup.module.css'
import Image from 'next/image';

export const metadata = {
    title: "Create your Slew Account",
    description: "Manage your info, privacy and security to make Slew work better for you.",
};

export default async function Home({params}) {
    const step = (await params).step;

    if (step == "name") {
        return (
            <div className={styles.__container}>
                <div className={styles.__main}>
                    <div className={styles.__left_container}>
                        <Image alt="slew_logo" src="/slew_purple_log.png" width={113.65} height={48} loading='lazy' />
                        <div className={styles.__content}>
                            <h1><span>Create a Slew Account</span></h1>
                            <span>Enter your name</span>
                        </div>
                    </div>
                    <div className={styles.__right_container}>
                        <form action="" method="post">
                            <div className={styles.__input_text}>
                                <input type="text" className={styles.__input} placeholder='First Name' aria-disabled="false" autoCapitalize="sentences" name="firstName" required />
                                <label className={styles.__label} htmlFor="firstname">First name</label>
                            </div>
                            <div className={styles.__input_text}>
                                <input type="text" aria-disabled="false" placeholder='Surname' autoCapitalize="sentences" name="surName" />
                                <label htmlFor="surname">Surname (optional)</label>
                            </div>
                            <div className={styles.__input_btn}>
                                <button>Next</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        )
    } else if (step == "email") {
        return(
            <div className={styles.__container}>
            <div className={styles.__main} >
                <div className={styles.__left_container}>
                    <Image alt="slew_logo" src="/slew_purple_log.png" width={113.65} height={48} loading='lazy' />
                    <div className={styles.__content}>
                        <h1><span>How you’ll sign in</span></h1>
                        <span>Provide credentials for signing in to your Slew Account</span>
                    </div>
                </div>
                <div className={styles.__right_container}>
                    <form action="" method="post">
                        <div className={styles.__input_text}>
                            <input type="email" className={styles.__input} placeholder='Email Address' aria-disabled="false" autoCapitalize="sentences" name="firstName" required />
                            <label className={styles.__label} htmlFor="firstname">Email Address</label>
                        </div>
                        <div className={styles.__input_text}>
                            <input type="password" aria-disabled="false" placeholder='Password' autoCapitalize="sentences" name="Password" required />
                            <label htmlFor="Password">Password</label>
                        </div>
                        <div className={styles.__input_btn}>
                            <button>Next</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        )
    }
}
