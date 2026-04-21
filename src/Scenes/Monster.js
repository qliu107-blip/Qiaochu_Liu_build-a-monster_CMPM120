class Monster extends Phaser.Scene {
    constructor() {
        super("monsterScene");
        this.my = {sprite: {}};

        this.bodyX = 300;
        this.bodyY = 350;
        this.moveSpeed = 2;
    }

    preload() {
        this.load.setPath("./assets/");
        this.load.atlasXML("monsterParts", "spritesheet_default.png", "spritesheet_default.xml");
        document.getElementById('description').innerHTML = '<h2>Monster.js<br>S - smile // F - show fangs<br>A - move left // D - move right</h2>';
    }

create() {
    let my = this.my;

    my.sprite.body = this.add.sprite(this.bodyX, this.bodyY, "monsterParts", "body_greenD.png");

    my.sprite.leftLeg = this.add.sprite(this.bodyX - 30, this.bodyY + 110, "monsterParts", "leg_greenA.png");
    my.sprite.rightLeg = this.add.sprite(this.bodyX + 30, this.bodyY + 110, "monsterParts", "leg_greenA.png");
    my.sprite.rightLeg.flipX = true;

    my.sprite.leftArm = this.add.sprite(this.bodyX - 90, this.bodyY + 10, "monsterParts", "arm_greenA.png");
    my.sprite.rightArm = this.add.sprite(this.bodyX + 90, this.bodyY + 10, "monsterParts", "arm_greenA.png");
    my.sprite.rightArm.flipX = true;

    my.sprite.eye1 = this.add.sprite(this.bodyX - 20, this.bodyY - 30, "monsterParts", "eye_blue.png");
    my.sprite.eye2 = this.add.sprite(this.bodyX + 20, this.bodyY - 30, "monsterParts", "eye_blue.png");

    my.sprite.smile = this.add.sprite(this.bodyX, this.bodyY + 20, "monsterParts", "mouth_closed_happy.png");
    my.sprite.fangs = this.add.sprite(this.bodyX, this.bodyY + 20, "monsterParts", "mouth_closed_fangs.png");
    my.sprite.fangs.visible = false;

    my.sprite.leftAntenna = this.add.sprite(this.bodyX - 40, this.bodyY - 100, "monsterParts", "detail_green_antenna_large.png");
    my.sprite.rightAntenna = this.add.sprite(this.bodyX + 40, this.bodyY - 100, "monsterParts", "detail_green_antenna_large.png");
    my.sprite.rightAntenna.flipX = true;

    this.aKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
    this.dKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);
    this.sKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
    this.fKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.F);
}

    update() {
        let my = this.my;

        if (Phaser.Input.Keyboard.JustDown(this.sKey)) {
            my.sprite.smile.visible = true;
            my.sprite.fangs.visible = false;
        }

        if (Phaser.Input.Keyboard.JustDown(this.fKey)) {
            my.sprite.smile.visible = false;
            my.sprite.fangs.visible = true;
        }

        if (this.aKey.isDown && !this.dKey.isDown) {
            for (let part in my.sprite) {
                my.sprite[part].x -= this.moveSpeed;
            }
        }

        if (this.dKey.isDown && !this.aKey.isDown) {
            for (let part in my.sprite) {
                my.sprite[part].x += this.moveSpeed;
            }
        }
    }
}