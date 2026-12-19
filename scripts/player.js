/// <reference path="pc.js" />

/**
 * Player movement control.
 * Uses WASD or arrow keys for movement.
 */
pc.script.create("player", {
    // movement speed in units per second
    speed: 5,

    // optionally rotate the entity to face movement direction
    rotate: true,

    init: function() {
        var self = this;

        // listen for key events
        this.app.keyboard.on(pc.KEY_DOWN, function(key, press) {
            self.key = key;
        });
        this.app.keyboard.on(pc.KEY_UP, function(key, press) {
            self.key = null;
        });

        // set up input axes
        this.moveX = 0;
        this.moveY = 0;

        // rotate entity to face movement direction if enabled
        if (this.rotate) {
            this.entity.on("postupdate", this.rotateEntity, this);
        }
    },

    rotateEntity: function() {
        var dir = new pc.Vec2(this.moveX, this.moveY);
        if (dir.lengthSq() > 0) {
            var angle = Math.atan2(dir.y, dir.x);
            this.entity.setEulerAngles(0, angle, 0);
        }
    },

    update: function(dt) {
        // reset movement
        this.moveX = 0;
        this.moveY = 0;

        // check for WASD or arrow key input
        if (this.key) {
            switch (this.key) {
                case pc.KEY_A:
                case pc.KEY_LEFT:
                    this.moveX -= 1;
                    break;
                case pc.KEY_D:
                case pc.KEY_RIGHT:
                    this.moveX += 1;
                    break;
                case pc.KEY_W:
                case pc.KEY_UP:
                    this.moveY -= 1;
                    break;
                case pc.KEY_S:
                case pc.KEY_DOWN:
                    this.moveY += 1;
                    break;
            }
        }

        // normalize diagonal movement
        if (this.moveX !== 0 && this.moveY !== 0) {
            this.moveX *= 0.707;
            this.moveY *= 0.707;
        }

        // apply movement
        var pos = this.entity.getLocalPosition();
        pos.x += this.moveX * this.speed * dt;
        pos.z += this.moveY * this.speed * dt;
        this.entity.setLocalPosition(pos);
    }
});
