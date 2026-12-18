var battleInterface;

function battle(){
    battleInterface = new BattleInterface();
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    createjs.Sound.stop();

    var beatCount = 1;
    var timer1 = setInterval(function(){
        ventureManager.human.beep();
        if (beatCount < 3) beatCount++;
        else clearInterval(timer1);
    }, 150);
    setTimeout(function(){ ventureManager.human.movesSoul() }, 600);
    setTimeout(function(){ ventureManager.human.soul.heartBeat() }, 2 * k);
    setTimeout(function(){ ventureManager.human.soul.draw() }, 5 * k);

    // flowey, box, interface fades in
    setTimeout(function(){
        var op = 0;
        var timer2 = setInterval(function(){
            ctx.save();
            ctx.globalAlpha = op;
            battleInterface.flowey.floweyPortrait.draw("smile");
            ctx.restore();
            battleInterface.box.draw(op);
            battleInterface.soul.draw();

            if (op < 1) op += 0.1;
            else clearInterval(timer2);
        }, 150);
    }, 5 * k);

    setTimeout(function(){ floweyScriptBattle() }, 7 * k);

    /*
    //for test
    battleInterface.box.draw();
    battleInterface.soul.draw();
    curStage = "battle";
    scriptBattleCtr = 102;
    floweyScriptBattle();
    */
}

var scriptBattleCtr = 0;
var struggleCtr = 0;

function floweyScriptBattle(){
    ableUserInput = false;
    scriptBattleCtr++;
    switch (scriptBattleCtr){
        case 1:
            curStage = "battle";
            var instance = createjs.Sound.play("yourBestFriend", {loop:-1});
            battleInterface.flowey.talk({s1: "See that heart shape?"});
            break;
        case 2: battleInterface.flowey.talk({s1: "That's your SOUL."}); break;
        case 3:
            var op = 0;
            var timer = setInterval(function() {
                battleInterface.statusBar.draw(op);
                if (op < 1) op += 0.1;
                else clearInterval(timer);
            }, 100);
            setTimeout(function() {
                battleInterface.flowey.talk({emote: "calm",
                    s1:"Your SOUL is very weak right now.", s2:"If a monster were to hurt you,", s3:"you might not survive."})}, 2 * k); break;
        case 4:
            battleInterface.flowey.talk({emote: "smile", s1:"But if you raise your LV,", s2:"you can become stronger!"}); break;
        case 5: battleInterface.flowey.talk({pauseInterval: 1.5 * k, s1:"You know what LV means, right?", s2:"It's short for LOVE."}); break;
        case 6: battleInterface.flowey.talk({s1:"If you want to get stronger,", s2:"collect lots of LOVE."}); break;
        case 7:
            battleInterface.flowey.talk({ableInput:false, pauseInterval: 100, s1:"I'll share some LOVE", s2:"with you."});
            setTimeout(function() {
                battleInterface.flowey.speechBubble.clear();
                battleInterface.drawPellets();
            }, 3 * k);
            setTimeout(function(){
                battleInterface.flowey.talk({pauseInterval: 100, s1:"These white pellets are", s2:"LOVE."})}, 6 * k); break;
        case 8:
            battleInterface.flowey.talk({ableInput:false, pauseInterval: 100, s1:"Move your SOUL and collect", s2:"as many as you can!"});
            setTimeout(function(){
                battleInterface.flowey.talk({ableInput: false, s1:"Come on, move!"});
                battleInterface.drawArrows();}, 4 * k);
            setTimeout(function(){
                battleInterface.flowey.talk({s1: "What are you doing?", s2:"I said, move!"});
                curStage = "struggling"; }, 8 * k); break;
        case 9:
            createjs.Sound.stop();
            curStage = "battle";
            battleInterface.flowey.talk({emote:"doubtful", pauseInterval:900, s1:"...??", s2:"Wait a second.", s3:"Something's not right."}); break;
        case 10:
            battleInterface.flowey.talk({ableInput:false, emote:"unpleasant", talkSpeed:400, s1:"You..."});
            setTimeout(function(){battleInterface.flowey.talk({appending: true, s2:"You can't move, can you?"})}, 3.5 * k); break;
        case 11:
            createjs.Sound.play("dangerMystery");
            battleInterface.flowey.talk({ableInput:false, pauseInterval:120, lingering:true, s1:"That means..."});
            setTimeout(function(){
                battleInterface.flowey.talk({ableInput:false, pauseInterval:120, lingering:true, emote:"lookLeft", appending: true, s2:"This place..."})}, 2 * k);
            setTimeout(function(){battleInterface.flowey.talk({ableInput:false, pauseInterval:120, lingering:true, emote:"lookFront", appending: true,
                s3:"This..."})}, 4 * k);
            setTimeout(function(){battleInterface.flowey.speechBubble.clear();
                battleInterface.dropPellets()}, 6 * k);
            setTimeout(function(){battleInterface.turnPage();}, 9 * k);
            setTimeout(function(){createjs.Sound.play("dramatic");
                battleInterface.flowey.talk({emote:"unpleasant", talkSpeed: 40, delay:5*k, s1:"THIS ISN'T A GAME!!"})}, 11 * k); break;
        case 12: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"vain", s1:"......"}) },1.5*k); break;
        case 13: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({pauseInterval:1, s1: "You look like you have no idea", s2:"what's going on."}) },1.5*k); break;
        case 14: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"calm", s1:"Let me make this clear."}) },1.5*k); break;
        case 15: battleInterface.turnPage();
            setTimeout(function(){
                var instance = createjs.Sound.play("dogsong", {loop:-1});
                battleInterface.flowey.talk({emote:"vain", pauseInterval: 600,
                s1:"You've been fooled.", s2:"What you're doing right now", s3:"isn't a game."}) },1.5*k); break;
        case 16: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({pauseInterval:1, s1:"It's just a collection of pictures", s2:"that move on when you click,", s3:"like a slideshow."}) },2*k);
            break;
        case 17: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({s1:"That's why you can't move around."}) },1.5*k); break;
        case 18: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"calm", pauseInterval: 800,
                s1:"Want me to make it simpler?", s2:"You're just watching a comic."}) },1.5*k); break;
        case 19: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"twisted", s1:"You expected a game. Too bad."}) },1.5*k); break;
        case 20: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({s1:"Still...", s2:"Didn't you think something felt strange?"}) },1.5*k); break;
        case 21: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"mock", delay:1*k,
                s1:"Does it make sense to play a paid game for free online?"}) },1.5*k); break;
        case 22: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"smile", s1:"Now, turn off this comic."}) },1.5*k); break;
        case 23: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"twisted",
                s1:"Here, the story only moves in one direction,", s2: "so what's fun about that?"}) },1.5*k); break;
        case 24: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"smile", s1:"Go play the real Undertale.", s2:"Got it?"}) },1.5*k); break;
        case 25: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({s1:"See you!"}) },1.5*k); break;
        case 26: battleInterface.turnPage(); ableUserInput = true; break;
        case 27: case 28: case 29: setTimeout(function(){ableUserInput = true;}, 500); break;
        case 30: battleInterface.flowey.talk({delay: 2*k, s1:"..."}); break;
        case 31: battleInterface.flowey.talk({delay: 2*k, appending:true, emote:"calm", s2:"......"}); break;
        case 32: battleInterface.flowey.talk({delay: 2*k, appending:true, emote:"doubtful", s3:"......?"}); break;
        case 33: battleInterface.turnPage();
            createjs.Sound.stop();
            setTimeout(function(){
                battleInterface.flowey.talk({emote:"lookFront", s1:"Why haven't you turned it off?"}) },1.5*k); break;
        case 34: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({s1:"Weren't you listening?", s2:"I told you, this isn't a real game!"}) },1.5*k); break;
        case 35: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"unpleasant", lingering:true, pauseInterval:150,
                s1:"...You don't mean..."})},1.5*k); break;
        case 36:battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"unpleasant", pauseInterval: 900,
                s1:"Are you watching Undertale as a comic?", s2:"Instead of playing it yourself?"})},1.5*k); break;
        case 37: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"sad", talkSpeed:100, delay: 1*k,
                s1:"...I...", s2:"I wish you wouldn't do that."})}, 1.5*k); break;
        case 38: battleInterface.turnPage();
            createjs.Sound.play("respite");
            setTimeout(function(){ battleInterface.flowey.talk({emote:"serious",
                s1:"In the real Undertale,", s2:"the story changes based on your choices."})}, 1.5*k); break; break;
        case 39: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({
                s1:"You can change the entire Underground."})}, 1.5*k); break;
        case 40: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"calm", pauseInterval: 1, s1:"You become the one", s2:"who shapes the story."})}, 1.5*k); break;
        case 41: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({ableInput:false, emote:"serious", lingering:true, pauseInterval:120,
                s1: "But here..."})}, 1.5*k);
            setTimeout(function(){ battleInterface.flowey.talk({appending:true,
                s2 :"you have no say in what happens."})}, 4*k); break;
        case 42: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({
                s1:"This comic will go its own way, no matter what you want."})}, 1.5*k); break;
        case 43:battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({
                s1:"Your experience with Undertale", s2:"will be completely one-sided."})}, 1.5*k); break;
        case 44: battleInterface.turnPage();
                setTimeout(function(){ battleInterface.flowey.talk({emote:"sad", s1:"Are you okay with that?"})}, 1.5*k); break;
        case 45: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({
                s1:"If the ending is the same, is playing really different from watching?" })}, 1.5*k); break;
        case 46: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"serious", delay:2 * k,
                s1:"The weight of responsibility won't feel the same."})}, 1.5*k); break;
        case 47: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"calm",
                s1:"Or maybe...", s2:"you want to know Undertale before deciding to play?"})}, 1.5*k); break;
        case 48: battleInterface.turnPage();
            setTimeout(function () { battleInterface.flowey.talk({ableInput:false, s1:"Well, fair enough."})}, 1.5*k);
            setTimeout(function(){
                battleInterface.flowey.talk({appending:true, lingering:true, pauseInterval:120,
                s2:"Maybe you wonder why Undertale is so famous..." })}, 4*k); break;
        case 49: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({s1:"Maybe you want to see whether it's worth your time."})}, 1.5*k); break;
        case 50: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({s1:"Maybe you want tips for the tricky parts."})}, 1.5*k); break;
        case 51: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({ableInput:false, s1:"But here's the thing."})}, 1.5*k);
            setTimeout(function(){ battleInterface.flowey.talk({appending:true, lingering:true, pauseInterval:120,
                s2:"If you might play this game yourself someday..."})}, 3*k); break;
        case 52: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"sad", s1:"I'd like you to turn off this comic now." })}, 1.5*k); break;
        case 53: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({
                s1:"I understand not wanting to start a game knowing nothing about it."})}, 1.5*k); break;
        case 54: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({s1:"You might dislike it, and you might make mistakes as you play." })}, 1.5*k); break;
        case 55: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({lingering:true, pauseInterval:120,
                s1:"You might make a wrong choice and get an ending you didn't want..."})}, 1.5*k); break;
        case 56: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({s1:"You might feel you wasted time by not looking it up first."})}, 1.5*k); break;
        case 57: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"calm", s1:"But do you know the best thing about games?" })}, 1.5*k); break;
        case 58: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({s1:"You can always start again." })}, 1.5*k); break;
        case 59: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({lingering:true, pauseInterval:200,
                s1:"As long as you don't give up,", s2:"and choose to try again..."})}, 1.5*k); break;
        case 60: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({lingering:true, pauseInterval:120,
                s1:"and resolve to find", s2:"a better way..."})}, 1.5*k); break;
        case 61: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({s1:"you can", s2:"get a better result than last time."})}, 1.5*k); break;
        case 62: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({s1:"That's one of Undertale's most important messages,"})}, 1.5*k); break;
        case 63: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({s1:"but you can't learn it without making your own mistakes."})}, 1.5*k); break;
        case 64: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({lingering:true, pauseInterval:150,
                s1:"It might take a while to find a better way..."})}, 1.5*k); break;
        case 65: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({ableInput:false, s1:"but if you don't lose your determination,", s2:"your effort will pay off."})}, 1.5*k);
            setTimeout(function(){ battleInterface.flowey.talk({appending:true, s3:"I promise."})}, 5*k); break;
        case 66: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({ableInput: false, emote:"sad", pauseInterval:1,
                s1:"So don't be afraid", s2:"of making mistakes."})}, 1.5*k);
            setTimeout(function() {battleInterface.flowey.talk({appending:true, pauseInterval:1, s3:"Don't be scared", s4:"of making the wrong choice."})}, 3.6*k); break;
        case 67: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({emote:"calm", delay:2*k, pauseInterval: 1, s1:"See what your determination", s2:"can accomplish."})}, 1.5*k); break;
        case 68: battleInterface.turnPage();
            setTimeout(function(){ battleInterface.flowey.talk({
                s1:"If you understand what I'm saying,", s2:"turn off this comic and play the game yourself."})}, 1.5*k); break;
        case 69: battleInterface.turnPage(); ableUserInput = true; break;
        case 70: case 71: case 72: case 73: case 74: setTimeout(function(){ableUserInput = true;}, 500); break;
        case 75: battleInterface.flowey.talk({delay: 2*k, pauseInterval: 50, s1:"..."}); break;
        case 76: battleInterface.flowey.talk({delay: 2*k, pauseInterval: 50, appending:true, emote:"calm", s2:"......"}); break;
        case 77: battleInterface.flowey.talk({delay: 2*k, pauseInterval: 50, appending:true, emote:"serious", s3:"........."}); break;
        case 78:
            createjs.Sound.stop();
            var ins = createjs.Sound.play("raining", {loop:-1});
            battleInterface.flowey.talk({pauseInterval:120, delay: 1.5 * k, lingering:true, s1:"...You're still watching."}); break;
        case 79: battleInterface.flowey.talk({emote:"vain", delay: 1.5 * k, s1:"You want to feel like you've played without any effort?"}); break;
        case 80: battleInterface.flowey.talk({emote:"doubtful", delay: 1.5 * k, s1:"You don't care about", s2:"determination, do you?"}); break;
        case 81: battleInterface.flowey.talk({emote:"twisted", s1:"Why give up something so convenient?"}); break;
        case 82: battleInterface.flowey.talk({s1:"You can just sit back and watch it play."}); break;
        case 83: battleInterface.flowey.talk({s1:"You don't have to worry about losing, even if you're bad at games.", s2:"And it doesn't cost anything."}); break;
        case 84: battleInterface.flowey.talk({emote:"serious",
            s1:"Or do you already know the game and wonder what happens here?"}); break;
        case 85: battleInterface.flowey.talk({
                s1:"Want me to tell you?", s2:"What happens to you here?"}); break;
        case 86: battleInterface.flowey.talk({emote:"sad", lingering:true, pauseInterval:150, s1:"...You, here..."}); break;
        case 87: battleInterface.flowey.talk({lingering:true, pauseInterval:150, s1:"You, who gave up your own determination..."}); break;
        case 88: battleInterface.flowey.talk({ableInput:false, talkSpeed: 70,
                s1:"You can't fight back when attacked,",s2:"you can't run away,"});
            setTimeout(function(){ battleInterface.flowey.talk({appending:true, talkSpeed: 70, lingering:true, pauseInterval: 200,
                s3:"and you can't ask a friend for help..."})}, 4*k); break;
        case 89: battleInterface.flowey.talk({lingering:true, pauseInterval:200, s1:"The moment you step into the monsters' territory..."}); break;
        case 90: battleInterface.flowey.talk({ableInput:false, lingering:true, pauseInterval:200, s1:"You..."});
            setTimeout(function(){ battleInterface.flowey.talk({ableInput:false, appending:true, lingering:true, pauseInterval:200,
                s2:"you won't be able to do anything..."})},2*k);
            setTimeout(function(){ battleInterface.flowey.talk({appending:true, lingering:true, pauseInterval:200,
                s3:"you'll die..."})},5*k); break;
        case 91: battleInterface.flowey.talk({ableInput:false, lingering:true, pauseInterval:200, s1:"And..."});
            setTimeout(function(){ battleInterface.flowey.talk(({emote:"sorrowful", appending: true, lingering:true, talkSpeed:80, pauseInterval:250, delay: 3*k,
            s2:"you'll never come back..."}))}, 3.5*k); break;
        case 92: battleInterface.flowey.talk({lingering:true, talkSpeed:80, pauseInterval:150, s1:"........."}); break;
        case 93: battleInterface.flowey.talk({lingering:true, talkSpeed:80, pauseInterval:200, s1:"I..."}); break;
        case 94: battleInterface.flowey.talk({lingering:true, talkSpeed:80, pauseInterval:250, s1:"I don't want that to happen to you..."}); break;
        case 95: battleInterface.flowey.talk({lingering:true, talkSpeed:80, pauseInterval:250, s1:"So please..."}); break;
        case 96: battleInterface.flowey.talk({lingering:true, talkSpeed:80, pauseInterval:250, s1:"please go back...", s2:"while you still can..."}); break;
        case 97: battleInterface.flowey.talk({lingering:true, talkSpeed:80, pauseInterval:250, s1:"If you don't..."}); break;
        case 98: battleInterface.flowey.talk({lingering:true, talkSpeed:80, pauseInterval:250, s1:"then maybe...", s2:"maybe I should..."}); break;
        case 99: createjs.Sound.stop();
            battleInterface.flowey.talk({emote:"painful", lingering:true, talkSpeed:100, pauseInterval:250, s1:"stop you right here..."}); break;
        case 100: battleInterface.flowey.talk({delay: 2*k, lingering:true, pauseInterval: 100, s1:"......"}); break;
        case 101: battleInterface.flowey.talk({delay: 2*k, lingering:true, pauseInterval: 100, appending:true, s2:"......"}); break;
        case 102: battleInterface.flowey.talk({delay: 4*k, lingering:true, pauseInterval: 200, appending:true, s3:"........."}); break;
        case 103:
            ableUserInput = false;
            battleInterface.flowey.speechBubble.clear();
            setTimeout(function(){ battleInterface.flowey.floweyPortrait.cry()}, 2*k);
            setTimeout(function(){ battleInterface.killed() }, 10*k);
            setTimeout(function(){ ending() }, 23 * k); break;
        default: break;
    }
}

function BattleInterface() {
    var self = this;
    self.stopRotatePellets = false;

    self.flowey = new FloweyBattle();
    self.box = new BattleBox();
    self.statusBar = new StatusBar();
    self.soul = new Soul();
    self.pellets = new Array();

    self.initPellets = function(){
        var p1 = new Pellet(self.soul.x - 70, self.soul.y - 10);
        var p2 = new Pellet(self.soul.x - 40, self.soul.y - 35);
        var p3 = new Pellet(self.soul.x + 10, self.soul.y - 50);
        var p4 = new Pellet(self.soul.x + 55, self.soul.y - 35);
        var p5 = new Pellet(self.soul.x + 80, self.soul.y - 10);
        self.pellets.push(p1,p2,p3,p4,p5);
    };

    self.drawPellets = function(){
        try {
            if (!images.pellet || !images.pellet.complete || !images.pellet.naturalWidth) {
                throw new Error("The pellet sprite image is not loaded.");
            }
            self.initPellets();

            var counter = 0;
            var timer = setInterval(function(){
                try {
                    if (counter < 25){
                        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
                        self.flowey.floweyPortrait.draw();
                        self.box.draw();
                        self.soul.draw();
                        self.statusBar.draw();
                        for (var p in self.pellets) {
                            self.pellets[p].spreadOut();
                            self.pellets[p].draw();
                        }
                        counter++;
                    }
                    else {
                        for (var p in self.pellets) self.pellets[p].rotating();
                    }
                    // Keep the SOUL visible above the rotating pellets while the player moves it.
                    if (curStage === "struggling") self.soul.draw();
                    if (self.stopRotatePellets) clearInterval(timer);
                } catch (error) {
                    clearInterval(timer);
                    if (window.undertaleReport) {
                        window.undertaleReport("Bullet animation error: " +
                            (error && error.stack ? error.stack : String(error)), true);
                    } else {
                        throw error;
                    }
                }
            }, 50);
        } catch (error) {
            if (window.undertaleReport) {
                window.undertaleReport("Bullet setup error: " +
                    (error && error.stack ? error.stack : String(error)), true);
            } else {
                throw error;
            }
        }
    };

    self.dropPellets = function(){
        self.stopRotatePellets = true;
        var counter = 0;
        for (var p in self.pellets) self.pellets[p].accel = 2;

        var timer = setInterval(function () {
            ctx.clearRect(0, 0, canvasWidth, canvasHeight);
            self.flowey.floweyPortrait.draw();
            self.box.draw();
            self.soul.draw();
            self.statusBar.draw();
            for (var p in self.pellets) self.pellets[p].fallDown();
            counter++;
            if (counter > 30) clearInterval(timer);
        }, 50);
    };

    self.drawArrows = function(){ ctx.drawImage(images.arrows, self.soul.x-3, self.soul.y+40) };

    self.turnPage = function(){
        var counter = 0;
        createjs.Sound.play("pageTurning");
        var timer = setInterval(function(){
            ctx.clearRect(0, 0, canvasWidth, canvasHeight);
            self.flowey.floweyPortrait.draw();
            self.box.draw();
            self.soul.draw();
            self.statusBar.draw();
            ctx.drawImage(images.pageTurn,
                0, counter * canvasHeight, canvasWidth, canvasHeight,
                0, 0, canvasWidth, canvasHeight);
            counter++;
            if (counter > 5) clearInterval(timer);
        }, 30);
        self.flowey.speechBubble.clear();
    };

    self.swipe = function(){
        var counter = 0;
        createjs.Sound.play("swipe");
        var timer = setInterval(function(){
            self.box.draw();
            self.soul.draw();
            ctx.drawImage(images.swiping,
                counter * 40, 0, 40, 120,
                self.soul.x, self.soul.y-50, 40, 120);
            if (counter < 5) counter++;
            else{
                self.box.draw();
                self.soul.draw();
                clearInterval(timer);
            }
        }, 180);
    };

    self.attacked = function(){
        var shakeCtr = 0;
        var moveDis = 30;
        var elasticity = 10;

        createjs.Sound.play("hit");
        self.statusBar.damaged(20);
        var timer = setInterval(function(){
            ctx.clearRect(0, 0, canvasWidth, canvasHeight);

            if (shakeCtr % 2 == 0){
                self.flowey.floweyPortrait.draw("crying", moveDis);
                self.box.draw(1, moveDis);
                self.statusBar.draw(1, moveDis);
                self.soul.hit(moveDis);
            }
            else {
                self.flowey.floweyPortrait.draw();
                self.box.draw();
                self.statusBar.draw();
                self.soul.hit();
            }
            if (shakeCtr < 15){
                shakeCtr++;
                elasticity = Math.pow(elasticity, 0.8);
                moveDis -= elasticity;
            }
            else clearInterval(timer);
        }, 100);
    };

    self.killed = function(){
        self.swipe();
        setTimeout(function(){self.attacked()}, 1.7*k);
        setTimeout(function(){self.soul.splited()}, 4*k);
        setTimeout(function(){self.soul.shatter()}, 6*k);
    }
}

