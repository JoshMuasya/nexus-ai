import Header from './Header'
import SettingsTabs from './SettingsTabs'

const Settings = () => {
    return (
        <div className="p-6 md:p-8 space-y-8 max-w-5xl max-w-[1600px] mx-auto">
            <Header />
            <SettingsTabs />
        </div>
    )
}

export default Settings