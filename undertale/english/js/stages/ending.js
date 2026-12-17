
var endingManager;
var scriptEndingCtr = 0;

function scriptEnding(){
    ableUserInput = false;
    scriptEndingCtr++;
    switch (scriptEndingCtr){
        case 1: endingManager.talk("...", "Without your determination, the story cannot continue."); break;
        case 2: endingManager.talk("We cannot exist without you."); break;
        case 3: endingManager.talk("What my words mean..."); break;
        case 4: endingManager.talk("What Undertale is trying to tell you..."); break;
        case 5: endingManager.talk("...I hope you'll think about it."); break;
        case 6: endingManager.talk("But if you don't care...", "I suppose it can't be helped."); break;
        case 7: endingManager.talk("Then go back to scrolling YouTube or Twitter."); break;
        case 8: endingManager.talk("This really is the end.","Goodbye."); break;
        case 9: endingManager.talk("I hope we meet somewhere else."); break;
        case 10: ctx.clearRect(0, 0, canvasWidth, canvasHeight); ableUserInput = true; break;
        case 11: setTimeout(function(){ ableUserInput = true; nothing();  }, 5*k);break;
        default: console.log("Error: inappropriate scriptEndingCtr value.");  break;
    }
}

var none = new NothingHappened();

function nothing(){
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    curStage = "nothing";
    ableUserInput = true;
    var instance = createjs.Sound.play("wind", {loop:-1});
}

function NothingHappened(){
    var self = this;
    self.x = 30;
    self.y = 300;
    self.clickCounter = 1;
    self.on = false;

    self.box = new TalkBox(self.x, self.y);

    self.message = function(){
        if (self.box.on) self.box.clear();
        else{ self.nothingHappened(); }
    };

    self.nothingHappened = function(){
        ableUserInput = false;
        var _x = self.x + 40;
        var _y = self.y + 50;
        var scriptString;
        var scriptStringSplit;

        if (self.clickCounter % 5 == 0) scriptString = "* Your stubbornness will not be rewarded here.";
        else scriptString = "* ...But nothing happened.";

        scriptStringSplit = scriptString.split("");

        var scriptArea = 540;
        var nlFlag = false;
        var closeBox = false;
        var closeBoxInterval = 50;
        var closeBoxCounter = 0;
        var delay = false;
        var delayInterval = 50;
        var delayCounter = 0;
        var stringIdxChange = true;
        self.box.draw();
        var timer = setInterval(function(){
            if (closeBox){
                if (closeBoxCounter > closeBoxInterval){
                    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
                    closeBox = false;
                    delay = true;
                }
                else closeBoxCounter++;
            }
            else if (delay) {
                if (delayCounter > delayInterval) {
                    clearInterval(timer);
                    delay = false;
                    ableUserInput = true;
                }
                else delayCounter++;
            }
            else {
                var char = scriptStringSplit.shift();
                if (char == ".") _x += 3;
                ctx.save();
                ctx.fillStyle = "#fff";
                ctx.font = "25px tbyt";
                var glyphWidth = ctx.measureText(char).width;
                if (_x + glyphWidth > (self.x + scriptArea)){
                    _y += 35;
                    _x = self.x + 75;
                    nlFlag = true;
                }

                ctx.fillText(char, _x, _y);
                ctx.restore();
                if (char == ",") { _x += glyphWidth + 2; pause = true; }
                else if (char == "."){ _x += glyphWidth + 2;
                    createjs.Sound.play("text"); }
                else if (char == " " && !nlFlag) _x += glyphWidth + 2;
                else if (char !== " ") {
                    createjs.Sound.play("text");
                    _x += glyphWidth + 2;
                }
                if (nlFlag) nlFlag = false;
                if (scriptStringSplit <= 0) {
                    closeBox = true;
                    _y += 35;
                    _x = self.x + 40;
                }
            }
        }, 50);
        self.clickCounter++;
    };
}

function ending(){
    setCookie();
    console.log("ending");
    curStage = "ending";
    endingManager = new Ending();
    createjs.Sound.play("ending");
    scriptEnding();
}

function Ending(){
    var self = this;
    self.x = 30;
    self.y = 300;
    self.box = new TalkBox(self.x, self.y);

    self.talk = function(){
        ableUserInput = false;
        var _x = self.x + 40;
        var _y = self.y + 50;
        var scriptString = {};
        var stringNum = 0;
        var scriptArea = 545;
        var curStringIdx = 0;
        var _talkSpeed = 70;

        for (var i = 0; i < arguments.length; i++){
            stringNum++; scriptString[i] = arguments[i];
        }

        var scriptStringSplit;
        var nlFlag = false;
        var pause = true;
        var pauseInterval = 10;
        var lingering = true;
        var lingeringInterval = 4;
        var lingeringCounter = 0;
        var pauseCounter = pauseInterval;
        var delay = false;
        var delayInterval = 10;
        var delayCounter = 0;
        var stringIdxChange = true;
        self.box.draw();
        var timer = setInterval(function(){
            // pauses for about (talkspeed times 8) secs when there's comma or line changes
            if (lingering){
                if (lingeringCounter > lingeringInterval){
                    lingering = false; lingeringCounter = 0;
                }
                else lingeringCounter++;
            }
            else if (delay){
                if (delayCounter > delayInterval){
                    clearInterval(timer);
                    delay = false;
                    ableUserInput = true;
                }
                else delayCounter++;
            }
            else if (pause){
                if (curStringIdx >= stringNum) delay = true;
                else if (pauseCounter > pauseInterval){
                    if (stringIdxChange){
                        scriptStringSplit = scriptString[curStringIdx].split(""); // prepare for the next line
                        stringIdxChange = false;
                        ctx.save();
                        ctx.fillStyle = "#fff";
                        ctx.font = "25px tbyt";
                        ctx.fillText("* ", _x, _y);
                        ctx.restore();
                        _x += 25;
                    }
                    pause = false;
                    pauseCounter = 0;
                } else pauseCounter++;
            }
            else {
                var char = scriptStringSplit.shift();
                if (char == "."){
                    _x += 3; lingering = true;
                }
                ctx.save();
                ctx.fillStyle = "#fff";
                if (_x > ( self.x + scriptArea)){
                    _y += 35;
                    _x = self.x + 65;
                    nlFlag = true;
                }

                ctx.font = "25px tbyt";
                ctx.fillText(char, _x, _y);
                ctx.restore();

                if (char == ",") { _x += 10; pause = true; }
                else if (char == "."){ _x += 10;
                    createjs.Sound.play("hisVoice"); }
                else if (char == " " && !nlFlag) _x += 10;
                else if (char !== " ") {
                    createjs.Sound.play("hisVoice");
                    _x += 23;
                }
                if (nlFlag) nlFlag = false;
                if (scriptStringSplit <= 0) {
                    curStringIdx++;
                    stringIdxChange = true;
                    pause = true;
                    _y += 35;
                    _x = self.x + 40;
                }
            }
        }, _talkSpeed);
    };
}

function setCookie(){
    var expires = "Fri, 31 Dec 9999 23:59:59 GMT";
    document.cookie = "killed=true;path=/;expires="+expires+";";
}