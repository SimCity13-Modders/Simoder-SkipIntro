--[[ @summary Automates Simoder-Base's intro.skip UI action so the SimCity startup intro is skipped without agent or user interaction. ]]
local ACTION_ID = "intro.skip"
local exports = {}

function exports.onEnable(api)
    if api and api.uiActions and type(api.uiActions.set) == "function" then
        api.uiActions.set(ACTION_ID, true)
        return
    end
    -- Compatibility with pre-Alpha 0.4 builds that still expose the legacy game facade.
    if api and api.game and type(api.game.setSkipIntro) == "function" then
        api.game.setSkipIntro(true)
    end
end

return exports
